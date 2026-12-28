// main.js

function main(params) {
    const sdkResult = example_sdk(params);
    const coreResult = example_core(sdkResult);
    console.log('Game started with:', coreResult);
    return coreResult;
}

window.addEventListener('DOMContentLoaded', () => {
    console.log('Game started:', main({level: 1}));
});