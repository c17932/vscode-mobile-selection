# VS Code Mobile Selection

Touch-friendly nano-style text selection for VS Code.

## Usage

1. Place the cursor where selection should begin.
2. Run **Selection: Toggle Mark** from the Command Palette, or tap **MARK** in the status bar. The icon changes to a check while the mark is active.
3. Move the cursor or drag the caret; the selection extends from the marked position.
4. Run **Selection: Toggle Mark** again or tap **MARK** to finish the selection. Run **Selection: Cancel** to clear it.

To hide the status bar button, set **Mobile Selection: Show Status Bar Item** to `false` in Settings. The mark command remains available from the Command Palette and can be bound to a keyboard shortcut.

## Install locally

To build and install the extension on your own VS Code installation:

1. Open the repository folder in a terminal.
2. Package the extension:

   ```sh
   npm run package
   ```

   This creates a `.vsix` file in the repository folder.

3. Install it using the VS Code command line (replace the filename with the generated version if needed):

   ```sh
   code --install-extension vscode-mobile-selection-0.0.3.vsix
   ```

   Alternatively, open VS Code's **Extensions** view, select **...** (Views and More Actions), choose **Install from VSIX...**, and select the generated `.vsix` file.

Restart VS Code if the extension is not immediately available.

## Development and testing

- Open this folder in VS Code.
- Press **F5** to launch an Extension Development Host window.
- Test the extension in the new window without permanently installing it.

## Package

To create an installable VSIX package:

```sh
npm run package
```

## Donate

If you'd like to support my work:

[![Donate with PayPal](assets/donate.png)](https://www.paypal.com/donate/?hosted_button_id=BB96VLSYYN6Z8)