let columSize, rowSize, colum1, colum2, colum3, colum4,
 colum5, colum6,colum7, row1, row2, row3, row4, row5,
 row6, row7;

let angle1, angle2, angle3, angle4;

function setup() {

createCanvas(600,600);
angleMode(DEGREES);
angle1 = 45;
angle2 = 5;
angle3 = 8;
angle4 = 8;

columSize = width/8;
rowSize = height/8;

colum1 = columSize;
colum2 = columSize*2;
colum3 = columSize*3;
colum4 = columSize*4;
colum5 = columSize*5;
colum6 = columSize*6;
colum7 = columSize*7;

row1 = rowSize;
row2 = rowSize*2;
row3 = rowSize*3;
row4 = rowSize*4;
row5 = rowSize*5;
row6 = rowSize*6;
row7 = rowSize*7;
}


function draw() {
background(90,35,45,8);
//gridDraw
stroke(255,0,0,100); strokeWeight (0.8);
line (colum1,0, colum1, height);
line (colum2,0, colum2, height);
line (colum3,0, colum3, height);
line (colum4,0, colum4, height);
line (colum5,150, colum5, height);
line (colum6,225, colum6, height);

line (0, row1, width,row1);
line (0, row2, width,row2);
line (0, row3, width,row3);
line (0, row4, width,row4);
line (0, row5, width,row5);

fill (205,20,20);
circle(150,150,50);

push()
translate(colum5,row5+rowSize/2);
rectMode(CENTER);
fill (200,130,95,10);
rotate(angle2);
rect(20,20,230,20);
pop()

push()
rectMode(CENTER);fill(200,100,150);
triangle(20,130,140,130,200,30);
pop();

push();
translate(colum4,row3+rowSize/2);
rectMode(CENTER);
fill(10,90,130,180);
rotate(angle1);
rect(0,0,200);

pop();

//speed
angle1 += 0.1;
angle2 += 0.8;
}