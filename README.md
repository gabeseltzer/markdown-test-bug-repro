# Markdown in Test Results Bug Reproduction

This is a minimal VS Code extension to demonstrate markdown rendering issues in the Test Results view.

## Problem

When using `MarkdownString` in `TestMessage` for test failures, the markdown is not rendered correctly in the Test Results peek view. Instead of seeing formatted markdown, users see raw markdown syntax or distorted rendering.

## Expected vs Actual Behavior

**Expected:**
- **Bold text** should render as bold
- Code blocks should render with syntax highlighting
- Lists should render as formatted lists

**Actual:**
Markdown appears as raw text or with rendering artifacts in the Test Results peek view.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Compile the extension:**
   ```bash
   npm run compile
   ```

3. **Run the extension:**
   - Press `F5` to launch in a new VS Code window
   - The extension activates automatically

4. **View and run tests:**
   - Open the Testing view (beaker icon in sidebar, or `Ctrl+Shift+T`)
   - You should see "Markdown Bug Repro Tests" with 4 tests
   - Click "Run All Tests" button (play icon)

5. **Observe the bug:**
   - Click on each failing test to see the test message in the peek view
   - Compare plain string vs MarkdownString rendering

## Test Cases

The extension includes 4 test cases:

1. **Passing Test** - Baseline passing test
2. **Failing Test (Plain String)** - Uses plain string message (renders correctly but unformatted)
3. **Failing Test (MarkdownString)** - Uses MarkdownString with **bold**, lists (should show formatted)
4. **Failing Test (Markdown with Code Block)** - Uses MarkdownString with Python code block (should show syntax highlighting)

## Alternative: Run via Command Palette

You can also run tests using:
- Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
- Type "Run Markdown Bug Repro Tests"
- Or use "Test: Run All Tests"

## Files

- `src/extension.ts` - Test controller implementation
- `package.json` - Extension manifest with activation events
- `tsconfig.json` - TypeScript configuration

## Notes

This is a minimal reproduction of markdown rendering issues in VS Code test results. The actual use case is displaying Python/JavaScript stack traces with syntax highlighting in test failure messages for better readability.
