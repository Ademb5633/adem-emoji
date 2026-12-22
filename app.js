const imageUrl = new URL("./assets/adem-emoji.png", window.location.href);

async function shareImage() {
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const file = new File([blob], "adem-emoji.png", { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Adem Emoji" });
    } else if (navigator.share) {
      await navigator.share({ title: "Adem Emoji", url: imageUrl.href });
    } else {
      alert("Bu tarayıcı paylaşım menüsünü desteklemiyor. Görseli kaydet düğmesini kullanabilirsin.");
    }
  } catch (error) {
    if (error.name !== "AbortError") alert("Paylaşım açılamadı. Görseli kaydetmeyi deneyebilirsin.");
  }
}

function saveImage() {
  const link = document.createElement("a");
  link.href = imageUrl.href;
  link.download = "adem-emoji.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

document.getElementById("shareBtn").addEventListener("click", shareImage);
document.getElementById("saveBtn").addEventListener("click", saveImage);
