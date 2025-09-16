function setup() {
  createCanvas(400, 400);

  background("black");

 // Style the next points.
  stroke('#EFC2F7');
  strokeWeight(20);
  
  // Top-left.
  point(230, 120);

  // Top-right.
  point(170, 320);

  // Style the next points.
  stroke('#3F51B5');
  strokeWeight(10);

  // Bottom-right.
  point(170, 380);

  // Bottom-left.
  point(237, 160);

   // Style the next points.
  stroke('#E91E63');
  strokeWeight(30);

  // Bottom-right.
  point(73, 80);

  // Bottom-left.
  point(337, 260);
  
  // Style the next points.
  stroke('#F49EBB');
  strokeWeight(40);

  // Bottom-right.
  point(373, 180);

  // Bottom-left.
  point(37, 360);

   // Style the next points.
  stroke('#673AB7');
  strokeWeight(50);

  // Bottom-right.
  point(73, 280);

  // Bottom-left.
  point(371, 60);

    // Style the next points.
  stroke('#D34012');
  strokeWeight(50);

  // Bottom-right.
  point(73, 280);

  // Bottom-left.
  point(271, 360);

  // Style the next points.
  stroke('#AB150A');
  strokeWeight(50);

  // Bottom-right.
  point(273, 80);

  // Bottom-left.
  point(371, 360);

  describe(
    'Four points drawn on a gray canvas. Two are black and two are purple. The points form the corners of a square.'
  );
}