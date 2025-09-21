const canvas = document.getElementById("webgpu-canvas")

if(!navigator.gpu){
    alert("WebGPUがサポートされていません");
    throw new Error("WebGPU not supported")
}

const adapter = await navigator.gpu.requestAdapter();
const device = await adapter.requestDevice();

const context =canvas.getContext("webgpu");

const format = navigator.gpu.getPreferredCanvasFormat();
context.configure({
    device: device,
    format: format,
});

const encoder = device.createCommandEncoder();
const textureView = context.getCurrentTextture().createView();
const renderPass = encoder.beginRenderPass({
    colorAttachments: [{
        view: textureView,
        clearValue: { r: 1, g: 0, b: 0, a: 1 },
        loadOp: "clear",
        storeOp: "store",
    }],
});