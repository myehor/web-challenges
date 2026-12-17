console.clear();

function handleLikeButtonClick(event) {
  const buttonElement = event.target;
  buttonElement.classList.toggle("post__button--liked");
}

const likeButton = document.querySelector('[data-js="like-button"]');
likeButton.addEventListener("click", handleLikeButtonClick);

// Exercise:
// Use document.createElement() and append another social media post to the body.
const post = document.createElement('article');
post.classList.add('post');

const postContent = document.createElement('p');
postContent.classList.add('post__content');
postContent.textContent = 'Hello hello hello hello hello hello';

const postFooter = document.createElement('footer');
postFooter.classList.add('post__footer');

const postUsername = document.createElement('span');
postUsername.classList.add('post__username');
postUsername.textContent = '@username';

const postButton = document.createElement('button');
postButton.classList.add('post__button');
postButton.setAttribute("type", "button");
postButton.setAttribute("data-js", "like-button");
postButton.textContent = '♥ Like';

postButton.addEventListener('click', (event) => {
  handleLikeButtonClick(event);
})

post.append(postContent);
post.append(postFooter);
postFooter.append(postUsername);
postFooter.append(postButton);
document.body.append(post);
