let worldSpecName = document.currentScript.dataset.world;

fetch(worldSpecName).then( res => {
  console.log(res.body.read());
});