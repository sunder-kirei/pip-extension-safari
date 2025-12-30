const listener = async (event) => {
  if (event.metaKey && event.key === ".") {
    event.preventDefault();
    event.stopPropagation();

    try {
      const videos = document.querySelectorAll("video");
      const pipElement = document.pictureInPictureElement;
      if (pipElement) {
        await document.exitPictureInPicture();
      } else {
        if (videos.length > 0) {
          await videos[0].requestPictureInPicture();
        }
      }
    } catch (err) {
      console.log(err);
    }
  }
};

document.addEventListener("keydown", async (event) => {
  await listener(event);
});
