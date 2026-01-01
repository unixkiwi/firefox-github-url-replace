browser.omnibox.setDefaultSuggestion({
    description: `Open a github profile by typing it's username or a repo by typing username/repo`
});

browser.omnibox.onInputEntered.addListener((text, disposition) => {
  const githubPattern = /^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+$/;
  let url = "";

  if (githubPattern.test(text)) {
    const [username, repo] = text.split('/');
    url = `https://github.com/${username}/${repo}`;
  } else {
    url = `https://github.com/${text}`;
  }

  switch (disposition) {
    case "currentTab":
      browser.tabs.update({url});
      break;
    case "newForegroundTab":
      browser.tabs.create({url});
       break;
    case "newBackgroundTab":
      browser.tabs.create({url, active: false});
      break;
  }
});
