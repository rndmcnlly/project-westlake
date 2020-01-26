let worldSpecName = document.currentScript.dataset.world;

fetch(worldSpecName).then( response => {
  return response.text();
}).then( text => {
  setupInteraction(text);
});

let currentScene;

function setupInteraction(text) {
  let {title, initialScene} = startStory(text);
  
  console.log('title:', title);
  console.log('initialScene:', initialScene);
  
  /* global titleHeader */
  titleHeader.innerText = title;
  
  currentScene = initialScene;
  updateDisplay();
}

function updateDisplay() {
  let {imageUrl, caption, choices} = startScene(currentScene);
  
  
  /* global imageContainer */
  imageContainer.innerHTML = "";
  
  
  
  console.log('caption: ')
  
  for(let item of choices) {
    console.log('choice item:', item);
  }
}

let story;

function startStory(text) {
  /* global jsyaml */
  story = jsyaml.load(text);
  
  return {
    title: story.Title,
    initialScene: story.Start,
  };
}

function startScene(sceneName) {
  let scene = story.Scenes[sceneName];
  
  return {
    imageUrl: scene.ImageUrl,
    caption: scene.Caption,
    choices: scene.Choices.map(item => ({
      text: item.Text,
      target: item.Target,
    }))
  };
}