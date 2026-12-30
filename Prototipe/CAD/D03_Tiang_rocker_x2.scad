// SamawatLab Newton P1. mm. Poros Ø10,5 berjarak 44 mm dari atas. Pasang dengan siku logam dan penguat segitiga pada D04.
difference(){
translate([0,-158,0]) cube([210,404,12],center=true);
translate([0,0,0]) cylinder(r=5.25,h=20,$fn=64,center=true);
}