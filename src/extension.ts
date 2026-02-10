import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('Markdown Test Bug Repro extension activated');

    const controller = vscode.tests.createTestController(
        'markdownBugRepro',
        'Markdown Bug Repro Tests'
    );
    context.subscriptions.push(controller);

    // Create test items immediately
    const passingTest = controller.createTestItem(
        'passing-test',
        'Passing Test',
        undefined
    );
    controller.items.add(passingTest);

    const failingTestPlain = controller.createTestItem(
        'failing-plain',
        'Failing Test (Plain String)',
        undefined
    );
    controller.items.add(failingTestPlain);

    const failingTestMarkdown = controller.createTestItem(
        'failing-markdown',
        'Failing Test (MarkdownString)',
        undefined
    );
    controller.items.add(failingTestMarkdown);

    const failingTestMarkdownCode = controller.createTestItem(
        'failing-markdown-code',
        'Failing Test (Markdown with Code Block)',
        undefined
    );
    controller.items.add(failingTestMarkdownCode);

    // Run handler
    controller.createRunProfile(
        'Run',
        vscode.TestRunProfileKind.Run,
        (request, token) => {
            const run = controller.createTestRun(request);

            const itemsToRun = request.include || Array.from(controller.items).map(([_, item]) => item);
            
            for (const test of itemsToRun) {
                if (token.isCancellationRequested) {
                    break;
                }

                run.started(test);

                if (test.id === 'passing-test') {
                    run.passed(test, 100);
                } else if (test.id === 'failing-plain') {
                    const message = new vscode.TestMessage('This is a plain string error message');
                    run.failed(test, message, 100);
                } else if (test.id === 'failing-markdown') {
                    const markdown = new vscode.MarkdownString();
                    markdown.appendMarkdown('**Error:** This is markdown text\n\n');
                    markdown.appendMarkdown('- Point 1\n');
                    markdown.appendMarkdown('- Point 2\n');
                    const message = new vscode.TestMessage(markdown);
                    run.failed(test, message, 100);
                } else if (test.id === 'failing-markdown-code') {
                    const markdown = new vscode.MarkdownString();
                    markdown.appendMarkdown('**AssertionError:**\n\n');
                    markdown.appendCodeblock('def test_example():\n    assert False, "This should fail"\nAssertionError: This should fail', 'python');
                    const message = new vscode.TestMessage(markdown);
                    run.failed(test, message, 100);
                }
            }

            run.end();
        },
        true // isDefault
    );

    // Register command to run tests
    const runTestsCommand = vscode.commands.registerCommand('markdownBugRepro.runTests', () => {
        vscode.commands.executeCommand('testing.runAll');
    });
    context.subscriptions.push(runTestsCommand);

    console.log('Markdown Test Bug Repro: 4 tests loaded and ready');
}

export function deactivate() {}
