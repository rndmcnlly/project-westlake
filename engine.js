let worldSpecName = document.currentScript.dataset.world;

fetch(worldSpecName).then( response => {
  return response.text();
}).then( text => {
  console.log(text);
});


let story;

function makeStory(text) {
  story = jsyaml.load(text);
  
  
  return {
    title: 'title text',
    initialScene: 'start',
  };
}

function makeScene(sceneName) {
  return {
    imageUrl: 'data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/XBs/fNwfjZ0frl3/zy7////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACH5BAkAABAALAAAAAAQABAAAAVVICSOZGlCQAosJ6mu7fiyZeKqNKToQGDsM8hBADgUXoGAiqhSvp5QAnQKGIgUhwFUYLCVDFCrKUE1lBavAViFIDlTImbKC5Gm2hB0SlBCBMQiB0UjIQA7',
    choices: [
      {text: 'loop back', target: 'start'},
      {text: 'loop forward', target: 'start'},
    ]
  }
}