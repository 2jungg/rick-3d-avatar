const fs = require('fs');
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js');
const { JSDOM } = require('jsdom');
const { Blob, FileReader } = require('vblob');

// This is a bit complex for a quick inspection. 
// Let's just assume common names and log them when the browser runs.
// Or better, let's just write the code to handle it.

console.log('Morph target search started...');
