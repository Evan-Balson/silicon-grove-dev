
const pairFrames=["assets/characters/companion-01.png", "assets/characters/companion-02.png", "assets/characters/companion-03.png", "assets/characters/companion-04.png", "assets/characters/companion-05.png", "assets/characters/companion-06.png", "assets/characters/companion-07.png", "assets/characters/companion-08.png", "assets/characters/companion-09.png", "assets/characters/companion-10.png", "assets/characters/companion-11.png", "assets/characters/companion-12.png"]
const workerAtlas=new Image()
workerAtlas.src="assets/characters/worker-atlas.webp"
// 10 columns of 336 × 288 sprites, with 48 transparent guard pixels on each side of the original cell.
function drawWorker(ctx,n){
 ctx.clearRect(0,0,336,288)
 ctx.drawImage(workerAtlas,(n%10)*336,Math.floor(n/10)*288,336,288,0,0,336,288)
}
// Warm the walking sequence without blocking the greeting.
const companionCache = pairFrames.map(src => {
 const frame = new Image()
 frame.fetchPriority = 'low'
 frame.src = src
 return frame
})
