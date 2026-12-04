const vscode = require('vscode');

let mark = null;
let markedEditor = null;
let markDecoration;
let markStatus;
let applyingSelection = false;

function activate(context) {
  markDecoration = vscode.window.createTextEditorDecorationType({
    backgroundColor: new vscode.ThemeColor('editor.selectionBackground'),
    border: '1px solid',
    borderColor: new vscode.ThemeColor('editor.selectionForeground')
  });
  context.subscriptions.push(markDecoration);

  markStatus = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  markStatus.command = 'mobileSelection.toggleMark';
  updateMarkStatus();
  updateStatusBarItem();
  context.subscriptions.push(markStatus);

  context.subscriptions.push(
    vscode.commands.registerCommand('mobileSelection.toggleMark', toggleMark),
    vscode.commands.registerCommand('mobileSelection.cancelSelection', cancelSelection),
    vscode.commands.registerCommand('mobileSelection.moveLeft', () => moveCursor('left')),
    vscode.commands.registerCommand('mobileSelection.moveRight', () => moveCursor('right')),
    vscode.commands.registerCommand('mobileSelection.moveUp', () => moveCursor('up')),
    vscode.commands.registerCommand('mobileSelection.moveDown', () => moveCursor('down')),
    vscode.window.onDidChangeTextEditorSelection(onSelectionChanged),
    vscode.window.onDidChangeActiveTextEditor(clearMark),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration('mobileSelection.showStatusBarItem')) {
        updateStatusBarItem();
      }
    })
  );
}

function updateStatusBarItem() {
  if (vscode.workspace.getConfiguration('mobileSelection').get('showStatusBarItem', true)) {
    markStatus.show();
  } else {
    markStatus.hide();
  }
}

function updateMarkStatus() {
  markStatus.text = mark ? '$(check) MARK' : '$(pin) MARK';
  markStatus.tooltip = mark ? 'Mark is active. Tap to finish the selection.' : 'Set a selection mark';
}

function toggleMark() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  if (markedEditor === editor && mark) {
    // Releasing the mark keeps the current text selection intact.
    clearMark();
    return;
  }

  mark = editor.selection.active;
  markedEditor = editor;
  updateMarkStatus();
}

function cancelSelection() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  clearMark();
  const position = editor.selection.active;
  editor.selection = new vscode.Selection(position, position);
}

async function moveCursor(direction) {
  if (!vscode.window.activeTextEditor) return;
  await vscode.commands.executeCommand(`cursor${direction[0].toUpperCase()}${direction.slice(1)}`);
}

function onSelectionChanged(event) {
  if (applyingSelection || !mark || event.textEditor !== markedEditor) return;

  const active = event.selections[0]?.active;
  if (!active) return;

  applyingSelection = true;
  try {
    const range = new vscode.Range(mark, active);
    event.textEditor.selection = new vscode.Selection(mark, active);
    event.textEditor.setDecorations(markDecoration, [range]);
  } finally {
    applyingSelection = false;
  }
}

function clearMark() {
  if (markedEditor) markedEditor.setDecorations(markDecoration, []);
  mark = null;
  markedEditor = null;
  updateMarkStatus();
}

module.exports = { activate };
