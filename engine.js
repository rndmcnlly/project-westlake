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
  
  /* global titleContainer */
  titleContainer.innerText = title;
  
  currentScene = initialScene;
  updateDisplay();
}

function updateDisplay() {
  console.log('Updating display for scene:', currentScene);
  
  let {imageUrl, caption, choices} = startScene(currentScene);
  
  
  console.log('imageUrl:', imageUrl);
  console.log('caption:', caption);
  console.log('choices:', choices);
  
  /* global imageContainer */
  imageContainer.innerHTML = "";
  let img = document.createElement("img");
  img.src = imageUrl;
  imageContainer.appendChild(img);
  
  /* global captionContainer */
  captionContainer.innerHTML = caption;
  
  /* global choicesContainer */
  choicesContainer.innerHTML = "";
  let ul = document.createElement("ul");
  
  for(let item of choices) {
    let li = document.createElement("li");
    let a = document.createElement("a");
    a.href = "javascript:void(0);";
    a.innerHTML = item.text;
    a.onclick = () => {
      console.log('Heading from ', currentScene, 'to', item.target);
      currentScene = item.target;
      updateDisplay();
    }
    li.appendChild(a);
    ul.appendChild(li);
  }
  
  choicesContainer.appendChild(ul);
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
  
  if(scene.Choices == undefined) {
    scene.Choices = [];
  }
  
  return {
    imageUrl: scene.ImageUrl,
    caption: scene.Caption,
    choices: scene.Choices.map(item => ({
      text: item.Text,
      target: item.Target,
    }))
  };
}