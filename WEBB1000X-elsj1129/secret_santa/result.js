const giverP = document.getElementById("giver")
const receiverP = document.getElementById("receiver")

function fromBase64(base64Text) {
  const binary = atob(base64Text);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function getSecretSantaPair() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get("encodedURL");

  const jsonText = fromBase64(encoded);
  const data = JSON.parse(jsonText);

  return {
    giver: data.giver,
    receiver: data.receiver,
  };
}

const pair = getSecretSantaPair();

giverP.innerHTML = pair["giver"]
receiverP.innerHTML = pair["receiver"]