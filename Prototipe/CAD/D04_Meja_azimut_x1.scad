// SamawatLab Newton P1. mm. Pusat M10 dan tiga bantalan PTFE di atas D05. Cek sapuan ujung primer sebelum dipakai.
difference(){
translate([0,0,0]) cube([332,332,12],center=true);
translate([0,0,0]) cylinder(r=5.25,h=18,$fn=64,center=true);
}