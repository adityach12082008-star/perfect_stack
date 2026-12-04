const r = require("raylib");
const { chop } = require("./chop");

const createBox = (x, y, width, color) => {
  return { x, y, width, height: 25, color, isMoving: true, direction: 1 };
};

const setup = () => {
  const SCREEN_SIZE = 600;
  const INITIAL_WIDTH = 180;
  const INITIAL_POS = SCREEN_SIZE / 2 - INITIAL_WIDTH / 2;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN_SIZE, SCREEN_SIZE, "PERFECT STACK");
  r.SetTargetFPS(60);

  const baseBox = createBox(INITIAL_POS, 600 - 25, INITIAL_WIDTH, r.BLUE);
  const movingBox = createBox(INITIAL_POS, 600 - 50, INITIAL_WIDTH, r.RED);

  const boxes = [baseBox];

  return { boxes, movingBox };
};

const moveBox = (box) => {
  const { isMoving } = box;
  const speed = 3;
  const maxWidth = r.GetScreenWidth();

  if (!isMoving) {
    return;
  }

  box.x += speed * box.direction;

  if (box.x + box.width >= maxWidth || box.x <= 0) {
    box.direction *= -1;
  }
};

const update = (world) => {
  const { movingBox, boxes } = world;

  moveBox(movingBox);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    movingBox.isMoving = false;
    const choppedBox = chop(movingBox, boxes.at(-1));
    boxes.push(choppedBox);
    world.movingBox = { ...choppedBox, y: choppedBox.y - 25, isMoving: true };
  }
};

const drawBox = (box) => {
  r.DrawRectangleRec(box, box.color);
  r.DrawRectangleLinesEx(box, 1, r.WHITE);
};

const drawBoxes = (boxes) => {
  boxes.forEach((box) => drawBox(box));
};

const draw = (world) => {
  const { boxes, movingBox } = world;
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBox(movingBox);
  drawBoxes(boxes);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  r.CloseWindow();
};

main();
