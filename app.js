/* global Pear */

const win = new Pear.gui.Window({
  width: 1280,
  height: 800,
  show: true
});

const isDev = Pear.config.dev;
win.load(isDev ? 'http://localhost:5174/' : './dist/index.html');
