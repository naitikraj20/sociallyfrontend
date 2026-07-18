const BASE_URL = "http://localhost:5000";

export async function fetchVideos() {
  const res = await fetch(`${BASE_URL}/api/videos`);
  return res.json();
}

export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}/api/products`);
  return res.json();
}

export async function getCart() {
  const res = await fetch(`${BASE_URL}/api/cart`);
  return res.json();
}

export async function addToCart() {
  const res = await fetch(`${BASE_URL}/api/cart/add`, {
    method: "POST",
  });
  return res.json();
}

/* ADD THESE TWO FUNCTIONS  */
export async function likeVideo(videoId) {
  const res = await fetch(`${BASE_URL}/api/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId }),
  });
  return res.json();
}

export async function shareVideo(videoId) {
  const res = await fetch(`${BASE_URL}/api/share`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId }),
  });
  return res.json();
}
