/* Catalogo esteso dei modelli reali. Misure e prezzi sono indicativi, non verificati uno per uno:
   punta e coda si ricavano da lunghezza, centro e raggio con la formula FIS. */
Object.assign(BRAND,{
 scottski:{n:'Scott Ski',c:'Svizzera',y:1958,h:'Givisiez',race:0,r:'ch'},bdski:{n:'Black Diamond Ski',c:'Stati Uniti',y:1989,h:'Salt Lake City',race:0,r:'us'},
 hagan:{n:'Hagan',c:'Austria',y:1924,h:'Antiesenhofen',race:0,r:'at'},zag:{n:'Zag',c:'Francia',y:2002,h:'Chamonix',race:0,r:'fr'},ogasaka:{n:'Ogasaka',c:'Giappone',y:1912,h:'Nagano',race:0,r:'jp'},
 icelantic:{n:'Icelantic',c:'Stati Uniti',y:2005,h:'Colorado',race:0,r:'us'},rmu:{n:'RMU',c:'Stati Uniti',y:2008,h:'Breckenridge',race:0,r:'us'},jskis:{n:'J Skis',c:'Stati Uniti',y:2013,h:'Burlington',race:0,r:'us'},frnt:{n:'4FRNT',c:'Stati Uniti',y:2002,h:'Salt Lake City',race:0,r:'us'},
 liberty:{n:'Liberty',c:'Stati Uniti',y:2003,h:'Avon',race:0,r:'us'},majesty:{n:'Majesty',c:'Polonia',y:2004,h:'Polonia',race:0,r:'pl'},wedze:{n:'Wedze',c:'Francia',y:2007,h:'Passy',race:0,r:'fr'},bomber:{n:'Bomber',c:'Stati Uniti',y:2008,h:'New York',race:0,r:'us'},
 plum:{n:'Pierre Gignoux',c:'Francia',y:2000,h:'Isère',race:0,r:'fr'},fulltilt:{n:'Full Tilt',c:'Stati Uniti',y:2006,h:'Seattle',race:0,r:'us'},crispi:{n:'Crispi',c:'Italia',y:1975,h:'Maser',race:0,r:'it'},
 oneway:{n:'One Way',c:'Finlandia',y:2004,h:'Vantaa',race:0,r:'fi'},ferrino:{n:'Camp',c:'Italia',y:1889,h:'Premana',race:0,r:'it'},joystick:{n:'Joystick',c:'Canada',y:2007,h:'Canada',race:0,r:'ca'},grivel:{n:'Grivel',c:'Italia',y:1818,h:'Courmayeur',race:0,r:'it'}
});
Object.assign(POW.ski,{scottski:.12,bdski:.1,hagan:.08,zag:.07,ogasaka:.12,icelantic:.07,rmu:.05,jskis:.06,frnt:.05,liberty:.06,majesty:.05,wedze:.5,bomber:.03,sportiva:.05});
Object.assign(POW.boot,{plum:.03,fulltilt:.1,crispi:.05,wedze:.4,elan:.1});Object.assign(POW.pole,{oneway:.1,ferrino:.1,joystick:.05,grivel:.05,wedze:.6,majesty:.03,dynastar:.2,stockli:.08,kastle:.03,nordica:.3,line:.15});
/* Quanti modelli c'erano per categoria prima del catalogo: serve a non gonfiare la concorrenza */
const N0={};for(const s in SEG)N0[s]=COMP.filter(c=>c[2]===s).length+BC.filter(c=>c[2]===s).length+PC.filter(c=>c[2]===s).length;
/* marchio / categoria: nome,lunghezza,centro,raggio,prezzo */
const CAT_S=`atomic/sl:Redster S9i Revoshock S,165,68,12.8,1100;Redster S9 Revoshock S,165,68,12.7,1000;Redster S8 Revoshock C,165,68,12.7,800
atomic/gs:Redster G9 Revoshock S,182,68,18.6,1050;Redster G9 RS,177,68,19,1000;Redster G8 Revoshock C,177,68,17.9,800
atomic/pi:Redster Q9i Revoshock S,173,77,14.8,1100;Redster Q8 Revoshock C,173,78,14.5,800;Redster Q7 Revoshock C,173,78,14.7,700;Redster X9S Revoshock S,176,66,17,1050;Redster X9 WB,175,75,14.4,950;Redster Q5,168,75,13.8,550;Cloud Q14 Revoshock S,161,75,12.7,900;Cloud Q12 Revoshock C,161,76,12.8,750
atomic/ea:Cloud Q9,157,73,12.2,500;Cloud Q8,157,73,12.3,430;Redster Q6,168,75,13.9,600;Maverick 83,173,83,15.4,450
atomic/am:Maverick 88 Ti,177,88,17.2,650;Maverick 86 C,176,86,17,550;Maven 93 C,172,93,16.2,600;Maven 86 C,169,86,15.4,550;Maverick 105 CTI,179,105,17.6,800
atomic/fr:Bent Chetler 120,184,120,19,800;Maverick 115 CTI,184,115,18.5,850
atomic/fs:Bent 85,175,85,17.7,400;Punx 7,176,85,18.5,400
atomic/to:Backland 109,181,109,18.5,750;Backland 102,180,102,18,700;Backland 88,176,88,17.5,650;Backland 85 UL,172,85,17,750;Backland 80,170,80,17,550;Backland UL 65,162,65,20,900
atomic/jr:Redster S9 FIS J-RP2,145,65,10.5,450;Redster G9 FIS J-RP2,166,65,18,480;Bent Jr,140,85,12,220;Maven Girl,130,69,10,200
head/sl:Worldcup Rebels e-SL,165,68,12.6,1050;Worldcup Rebels e-SL Pro,165,67,12.2,1150
head/gs:Worldcup Rebels e-GSR,180,68,17.8,1050;Worldcup Rebels e-GS RD Pro,193,65,30,1300;Worldcup Rebels e-Race Pro,180,67,18.5,1100
head/pi:Worldcup Rebels e-Speed,175,68,15.8,1050;Worldcup Rebels e-Speed Pro,180,68,17.5,1150;Worldcup Rebels e-XSR,170,72,13.7,750;Supershape e-Speed,170,69,13.4,950;Supershape e-Original,170,70,13.1,900;Shape e-V10,170,85,14.4,800;Shape e-V8,170,75,13.6,650;Shape e-V5,170,72,13.5,500;Power Joy,163,68,11.9,750;Super Joy,163,75,12.1,750
head/ea:Pure Joy,158,71,12.1,430;Easy Joy,158,72,12.2,380;Real Joy,158,79,12.3,480;Absolut Joy,158,76,12.2,550;Shape e-V4,170,72,13.6,430
head/am:Kore 87,177,87,16.2,650;Kore 99,180,99,17,750;Kore 85 W,163,85,13.7,650;Kore 91 W,163,91,13.9,700;Kore 97 W,170,97,14.7,750;Kore X 85,177,85,16,550;Kore X 90,177,90,16.2,600;Total Joy,163,85,13.2,650
head/fr:Kore 105,184,105,17.6,800;Kore 111,184,111,17.8,850;Kore 117,189,117,19.3,850;Kore 103 W,170,103,15,800;Oblivion 116,184,116,19,750
head/fs:Oblivion 94,181,94,20.5,550;Oblivion 84,180,84,19.5,450;Oblivion 102,181,102,20,600
head/to:Kore Tour 87,177,87,17,700;Kore Tour 93,177,93,17.3,750;Crux 87,170,87,17,750;Kore Tour 99,180,99,18,780
head/jr:Worldcup Rebels e-SL Team,144,65,10.4,430;Worldcup Rebels e-GS Team,166,65,17.5,470;Kore Team,143,85,12.4,230;Joy Team,127,66,8.8,180;Monster Team,127,67,9,180;Oblivion Jr,141,82,12.5,220
rossignol/sl:Hero Elite ST Ti,167,68,13,1000;Hero Master ST,167,68,13.2,1050;Hero Elite ST Ca,162,68,12.5,750
rossignol/gs:Hero Elite LT Ti,180,71,17,1000;Hero Master LT R22,182,67,22,1150;Hero Athlete FIS GS R22,188,65,30,1200
rossignol/pi:Hero Elite MT Ti,172,74,15,950;Hero Elite MT Ca,172,74,15,700;Hero Elite Plus Ti,174,78,14.8,900;Forza 60° V-Ti,173,70,14,850;Forza 50° V-Ca,173,70,14,700;Forza 40° V-Ca,173,70,13.9,550;Forza 30° V,168,70,13.4,450;Nova 14 Ti,162,75,12.9,800;Nova 10 Ti,163,72,13,650;Nova 8 Ca,163,75,12.8,500;Arcade 80,176,80,15.2,600;Arcade 78 W,167,78,13.9,550
rossignol/ea:React 6,170,72,13.6,480;React 2,170,70,13.7,330;Nova 6,163,75,12.6,430;Nova 4,163,75,12.6,380;Nova 2S,160,74,12.3,330;Experience 76,168,76,14,380;Experience 78 Carbon,170,78,14.4,450;Experience W 76,160,76,13,380
rossignol/am:Arcade 84,176,84,15.8,650;Arcade 94,180,94,17.8,750;Experience 82 Basalt,176,82,15.7,550;Experience 86 Basalt,176,86,16,650;Experience W 82,167,82,14.6,550;Sender 94 Ti,178,94,17.5,650;Rallybird 92,170,92,16,600;Sender 90 Pro,176,90,17,500;Super Black Ops 98,182,98,18.5,650
rossignol/fr:Sender 104 Ti,186,104,18.8,750;Sender 106 Ti+,187,106,20,850;Sender Free 100,184,100,18.5,650;Sender Soul 102,180,102,16.8,650;Rallybird 104 Ti,177,104,17,750;Rallybird Soul 102,172,102,16,650;Sender Free 118,186,118,21,850
rossignol/fs:Black Ops 92,178,92,18,450;Sprayer,168,81,16,300;Trixie,158,79,14.7,300;Black Ops 98,182,98,18.5,550
rossignol/to:Escaper 87,176,87,17.8,650;Escaper 97,180,97,18.5,700;Escaper W 80,168,80,16.4,600
rossignol/jr:Hero Athlete SL Pro,149,65,10.7,430;Hero Athlete GS Pro,170,65,18.5,470;Hero Elite MT Junior,140,68,10,250;Experience W Pro Junior,128,68,9.2,180;Sender Junior,140,88,12.5,220
volkl/sl:Racetiger SL Master,165,67,12.7,1100;Racetiger SL,165,68,12.8,950;Racetiger SC Black,170,70,14,850
volkl/gs:Racetiger GS Master,180,68,19,1150;Racetiger GS R 30 FIS,193,65,30,1350
volkl/sp:Racetiger SG,210,65,45,1500
volkl/pi:Deacon 72,173,72,14.2,1000;Deacon 72 Master,178,72,15.8,1200;Deacon 79,172,79,15,850;Deacon 80,177,80,16,900;Deacon XT,168,76,14,600;Deacon XTD,172,79,15,650;Peregrine 72,173,72,14.4,950;Peregrine 80,177,80,16,900;Peregrine 82,177,82,16.4,850;Flair SC,163,70,12.7,850;Flair 76,163,76,13.6,600;Flair 72,163,72,13.2,650
volkl/ea:Flair 73,158,73,12.4,430;Deacon 74,168,74,13.8,480;Deacon 7.4,168,74,13.8,430
volkl/am:Kendo 88 W Kenja,170,88,15.6,750;Secret 96,170,96,16,800;Secret 88,170,88,15.5,750;Blaze 86,179,86,16.5,600;Blaze 82,173,82,15.8,550;Blaze 86 W,166,86,15,600;Blaze 94 W,172,94,16,700;Mantra 102,184,102,19.7,900;Mantra 84,177,84,16.5,650;Secret 84,163,84,14.6,600
volkl/fr:Blaze 104,186,104,18.8,750;Blaze 114,184,114,19.5,800;Katana 108,184,108,21,900;Blaze 104 W,179,104,18,750;Revolt 104,180,104,19.4,650;Revolt 121,184,121,19.2,850
volkl/fs:Revolt 90,177,90,18.5,500;Revolt 81,168,81,17,350;Revolt 86,175,86,18,400
volkl/to:Rise Above 88,177,88,18,700;Rise 80,170,80,17.3,600;Rise 84,170,84,17.5,620;Rise High 73,163,73,19,900
volkl/jr:Racetiger SL R Junior,144,65,10.6,430;Racetiger GS R Junior,167,65,18,470;Mantra Junior,148,79,13,260;Revolt Junior,138,82,12.4,220
dynastar/sl:Speed Omeglass Master SL,166,68,12.8,1050;Speed Omeglass WC FIS SL,157,67,11.8,1050
dynastar/gs:Speed Master GS,180,68,19,1050;Speed Course Master GS R22,185,67,22,1150
dynastar/pi:Speed 963,173,72,14.4,850;Speed 763,174,72,14.6,750;Speed 563,173,72,14.4,600;Speed 4x4 563,174,78,15,650;Speed 4x4 363,174,75,14.6,450;E 4x4 7,164,74,13.4,650;E 4x4 5,164,74,13.2,500
dynastar/ea:Speed 363,168,72,13.8,430;Speed 263,168,72,13.7,350;E 4x4 3,160,74,12.8,380;E Lite 3,158,73,12.4,330;M-Cross 75,168,75,14,350
dynastar/am:M-Cross 82,176,82,15.8,550;M-Cross 78,174,78,15.2,450;E-Cross 82,166,82,14.6,550;E-Cross 88,170,88,15.5,650;M-Pro 85,178,85,17,500;M-Pro 94 Ti,178,94,17.5,650;M-Pro 90,178,90,17,550;E-Pro 90,170,90,16,550
dynastar/fr:M-Pro 100 Ti,186,100,18.8,750;M-Pro 108 Ti,182,108,18.5,800;M-Free 100,185,100,18.5,650;M-Free 118,189,118,21,850;M-Free 112,182,112,18.5,700;E-Pro 100,178,100,17.5,700
dynastar/fs:M-Free 90,178,90,18,450;M-Free 95,178,95,18,500
dynastar/to:M-Tour 90,178,90,18,650;M-Tour 99 F-Team,178,99,18.5,750;E-Tour 86,170,86,17,600;M-Vertical 82,170,82,17.5,700
dynastar/jr:Speed Team SL,149,65,10.8,430;Speed Team GS,166,65,17.8,470;M-Free 85 Junior,145,85,12.8,220;Team Speed Junior,130,68,9.2,170
fischer/sl:RC4 WC SC Pro,165,67,12.5,1100;RC4 Race SC,165,68,13,650;RC4 WC Noize FIS SL,165,66,12.5,1200
fischer/gs:RC4 WC RC Pro,185,68,18.5,1050;RC4 Race RC,175,70,16.5,650;RC4 WC GS Masters,183,67,21,1150
fischer/pi:RC4 WC CT,170,70,14.8,1000;The Curv DTX,171,71,15,1050;The Curv GT 80,173,80,15.5,950;The Curv GT 85,175,85,16,950;RC4 The Curv,171,71,15,1100;RC One 86 GT,175,86,16,850;RC One 82 GT,173,82,15.6,750;RC One 78 GT,172,78,15,650;RC One 74,172,74,14.6,550;RC Trend,170,74,14.3,450
fischer/ea:RC Fire,170,72,14,350;RC One Lite 72,165,72,13.4,380;RC One Lite 68,160,68,12.8,350;RC One 73,165,73,13.5,430
fischer/am:Ranger 90,177,90,17,600;Ranger 84,176,84,16.4,500;Ranger 90 W,170,90,16,600;Nightstick 90,178,90,18,450;Ranger 94 FR,177,94,17.5,600
fischer/fr:Ranger 102,183,102,18.5,750;Ranger 108,185,108,19,800;Ranger 116,187,116,20,850;Ranger 102 W,176,102,17.6,750
fischer/fs:Nightstick 97,184,97,20,500
fischer/to:Hannibal 96 Carbon,176,96,18.5,850;Transalp 98 CTI,176,98,18,800;Transalp 92 CTI,176,92,17.6,750;Transalp 86 CTI,176,86,17.3,700;Transalp 84 C,170,84,17,650;Transalp 82,170,82,17,550;Transalp RC Carbon,162,65,20,900
fischer/jr:RC4 WC SL Jr,145,65,10.5,430;RC4 WC GS Jr,165,65,17.8,470;RC4 Race Jr,130,68,9.5,180;Ranger 85 Jr,140,85,12.5,220
nordica/sl:Dobermann SL WC,165,68,12.8,1050;Dobermann SLR DC,165,71,13,950
nordica/gs:Dobermann GS WC,188,65,30,1250;Dobermann GSR DC,182,70,18,950;Dobermann GSM,183,67,21,1150
nordica/pi:Dobermann Multigara DC,176,70,16,950;Spitfire DC 74 Pro,174,74,14.8,1000;Spitfire DC 72 Pro,170,72,13.8,950;Spitfire DC 68,170,68,13.3,900;Spitfire DC 74,174,74,14.6,850;Steadfast 80 CA,174,80,15.5,650;Steadfast 85 DC,174,85,16,800;Steadfast 75 CA,170,75,14.4,500;Belle DC 84,165,84,14.2,700;Belle DC 72,162,72,12.9,750
nordica/ea:Belle DC 78 CA,162,78,13.4,480;Wild Belle 74,158,74,12.8,430;Wild Belle 78 CA,158,78,13,480;Belle 73,156,73,12.4,430;Steadfast 75,168,75,14.2,430
nordica/am:Enforcer 89,179,89,17,750;Santa Ana 92,173,92,16,750;Santa Ana 97,172,97,16.2,800;Santa Ana 87,167,87,15,700;Unleashed 98 Ice,180,98,18,700;Steadfast 90 DC,179,90,17,800;Unleashed 90,180,90,17.6,600
nordica/fr:Enforcer 115 Free,186,115,20,850;Enforcer 110 Free,185,110,18.5,850;Santa Ana 102,172,102,16.5,800;Unleashed 114,186,114,20,850;Unleashed 108 W,174,108,17.5,800;Santa Ana 104 Free,172,104,16.4,800
nordica/fs:Unleashed 90 CA,180,90,18,500
nordica/to:Enforcer 94 Unlimited,179,94,17.6,700;Enforcer 88 Unlimited,179,88,17.3,650;Santa Ana 93 Unlimited,172,93,16.6,700;Enforcer 104 Unlimited,185,104,18.5,750
nordica/jr:Dobermann SL Jr,144,65,10.6,430;Dobermann GS Jr,165,65,17.6,470;Team J,130,68,9.5,170;Unleashed J,140,85,12.4,220;Little Belle,120,66,8.4,160
stockli/sl:Laser WRT ST,166,66,12.8,1500;Laser SL FIS,165,66,12.4,1600
stockli/gs:Laser GS FIS,193,65,30,1700;Laser WRT Pro,180,67,18.5,1500;Laser WRT,172,66,15,1450
stockli/pi:Laser CX,170,71,14.6,1250;Laser MX,161,69,12.8,1200;Laser AR,175,83,16,1250;Laser WRT CX,175,71,15.5,1400;Montero AR,175,84,16,1300;Montero AS,173,76,15,1250;Montero AW,164,75,13.8,1200;Laser KX,170,73,14.5,850
stockli/am:Stormrider 95,184,95,18.5,1100;Nela 88,168,88,15.8,1000;Nela 80,164,80,14.6,950;Nela 96,176,96,17,1000;Stormrider 102,184,102,19,1150
stockli/fr:Stormrider 105,186,105,20,1100
stockli/fs:Stormrider Edge 100,180,100,19,900
stockli/to:Edge 88,176,88,17.6,950;Edge 100,180,100,18.6,1000;Edge W 88,168,88,17,950
stockli/jr:Laser SL Jr FIS,143,65,10.5,550;Laser Team,140,67,11,350;Laser Junior GS FIS,166,65,17.8,650
salomon/sl:S/Race SL Pro,165,67,12.6,1050;S/Race Rush SL,165,68,13,750;S/Race SL 10,165,68,12.8,850
salomon/gs:S/Race GS Pro,182,67,18.8,1100;S/Race Rush GS,180,69,17.5,750;S/Race GS 12,180,68,18,950;S/Race FIS GS,193,65,30,1300
salomon/sp:S/Race FIS SG,210,65,45,1500
salomon/pi:S/Max 12,170,72,14,850;S/Max 8,170,74,14,600;S/Max Endurance 10,170,68,13.4,850;S/Force Bold,177,84,16,800;S/Force Ti 80,177,80,15.7,650;S/Force 76,170,76,14.6,500;Addikt Pro,170,66,13.9,1050;Addikt,170,68,14,900;S/Max W Vitesse 9,165,72,13,650;S/Max W 10,165,72,12.9,750;S/Force Fever,163,81,14,650
salomon/ea:S/Force 5,170,75,14.4,400;S/Max 6,170,74,14,480;S/Force W 5,162,76,13,400;S/Max W 6,160,73,12.6,480;S/Max W 4,155,73,12,380;Distance 72,165,72,13.6,330;S/Force Vibes,161,76,13,380
salomon/am:Stance 96,182,96,18,650;Stance 90,176,90,17,600;Stance 84,177,84,16.4,550;Stance 80,175,80,16,480;Stance W 94,174,94,16.8,650;Stance W 88,168,88,15.6,600;Stance W 84,167,84,15,550;QST 94,177,94,17,600;QST 92,177,92,16.8,550;QST Lumen 98,174,98,16.5,650;QST Lumen 99,174,99,16.6,650
salomon/fr:QST 106,181,106,18.5,750;QST Stella 106,174,106,17.5,750;QST X,178,112,17.6,750;Rocker2 122,184,122,19,800
salomon/fs:QST Spark,171,85,17,350;Stance 85 Park,176,85,18,350;Depart 1.0,177,85,18.5,500
salomon/to:MTN 96 Carbon,182,96,18.5,800;MTN 91 Carbon,177,91,18,750;MTN 84 Pure,170,84,17.3,650;MTN 80 Carbon,171,80,17.5,750;MTN Summit 79,164,79,17.6,900;Minim,162,65,20,950
salomon/jr:S/Race SL Rush Jr,145,65,10.6,430;S/Race GS Rush Jr,165,65,17.6,470;QST Jr M,140,79,12,200;QST Lux Jr S,120,72,9.8,170
kastle/gs:RX12 GS,182,68,18.6,1300;RX GS FIS,193,65,30,1500
kastle/pi:PX81,173,81,15.6,1300;PX71 Premium,170,71,14.4,1500;MX84,176,84,17,1200;MX74,172,74,15.5,1150;DX85,173,85,16,850;DX73,170,73,14.4,750;DX73 W,160,73,13,750;PX69,168,69,13.8,1300
kastle/am:ZX100,181,100,18,900;MX88,178,88,18,1200;MX98,184,98,20,1250;FX96 Ti,180,96,18,950;FX86 Ti,176,86,16.7,900;ZX92 W,168,92,16,800;Paragon 93,180,93,17.4,950;Paragon 101,180,101,18,1000
kastle/fr:ZX108,183,108,19,950;ZX115,185,115,20,1000;FX106 Ti,184,106,19,1000;Paragon 107,187,107,19.4,1000
kastle/fs:TX93 Park,178,93,18.5,800
kastle/to:TX93,177,93,18,900;TX87,177,87,18,850;TX98,178,98,18.6,900;TX82 Up,169,82,18,850;TX103,181,103,19,950
vandeer/pi:Mountain 75,172,75,15,1300;SL,165,68,12.8,1250;GS Medium Radius,178,70,17,1250
vandeer/am:Mountain H-Power 82,177,82,16.5,1200
blizzard/sl:Firebird SRC,165,68,12.8,1000;Firebird SL FIS,165,67,12.4,1200
blizzard/gs:Firebird GS FIS,193,65,30,1300;Firebird Competition 76,177,76,16,850
blizzard/pi:Firebird HRC,177,70,15.6,1050;Thunderbird R15 WB,177,76,15.8,900;Thunderbird R13,170,74,13.8,800;Thunderbird Sport Ti,172,76,15,650;Phoenix R14 Pro,164,72,13.4,850;Phoenix R13 Ti,162,74,13.2,700;Black Pearl 78,166,78,14.5,500
blizzard/ea:Quattro 7.4,168,74,14,430;Pearl 74,158,74,12.9,400;Quattro 7.7 Ti,170,77,14.6,550;Pearl 78,160,78,13.4,430
blizzard/am:Anomaly 84,177,84,16.4,650;Anomaly 94,182,94,18,800;Anomaly 102,182,102,18.8,850;Black Pearl 84,171,84,15.4,650;Black Pearl 88,171,88,15.8,700;Black Pearl 94,171,94,16.4,750;Brahma 88,177,88,17,700;Brahma 82,173,82,16,600;Bonafide 97,183,97,18,800;Sheeva 9,170,96,16.4,700
blizzard/fr:Sheeva 10,174,104,17,750;Sheeva 11,180,114,18.6,800;Hustle 10,180,102,18,750;Hustle 11,188,114,20.5,800;Canvas 118,184,118,20.5,850
blizzard/to:Zero G 85,171,85,18,750;Zero G 105,180,105,20,850;Hustle 9,180,94,18,700;Zero G LT 80,171,80,18,750;Zero G 88,177,88,18,780
blizzard/jr:Firebird SL FIS Jr,144,65,10.6,430;Firebird GS FIS Jr,165,65,17.6,470;Rustler Team,138,88,12.4,230;Sheeva Twin Jr,128,82,11,220
elan/sl:Ace SL FIS,165,67,12.5,1150;Ace SLX Team,165,68,12.8,750
elan/gs:Ace GSX Fusion X,181,70,18.4,950;Ace GS FIS,193,65,30,1250
elan/pi:Ace SCX Fusion X,175,68,16,950;Wingman 86 CTi,178,86,16.4,850;Wingman 82 CTi,178,82,16,750;Wingman 82 Ti,178,82,16,650;Wingman 78 C,176,78,15.6,500;Primetime 77,172,77,15,1000;Primetime 55+,172,74,15,850;Primetime 44+,172,74,15,700;Primetime 55+ W,165,69,13.4,850;Voyager,174,78,15.4,1600;Insomnia 16 Ti,164,68,13,800;Insomnia 14 Ti,164,68,13,700;Wildcat 86 CX,170,86,15.6,700;Wildcat 82 C,166,82,15,550
elan/ea:Explore 8,168,76,14.4,350;Explore 6,168,72,14,300;Insomnia 10,158,72,12.4,430;Element W,158,76,12.8,330;White Magic,158,73,12.4,430;Delight,158,68,12.3,430;Wildcat 76,160,76,13.2,400
elan/am:Ripstick 96,180,96,18,650;Ripstick 94 W,170,94,16.4,600;Ripstick 88 W,170,88,15.8,550;Ripstick 96 Black Edition,180,96,18,850;Ripstick 88 Black Edition,180,88,17.4,800;Playmaker 101,180,101,18.6,650
elan/fr:Ripstick 106,180,106,18.4,700;Ripstick 102 W,170,102,17,650;Ripstick 116,185,116,20.5,750;Ripstick 108 W,177,108,18,700;Playmaker 111,182,111,19.4,700
elan/fs:Playmaker 101 Park,180,101,19,600;Prodigy Team,155,80,15,250
elan/to:Ripstick Tour 88,180,88,18,650;Ripstick Tour 94,178,94,18,700;Ibex 78,170,78,17.4,600;Ibex Tactix,163,78,17,900;Ripstick Tour 104,180,104,19,750;Ripstick Tour 88 W,170,88,17,650
elan/jr:SL Team,144,65,10.6,400;GS Team,164,65,17.4,440;RC Race,130,68,9.5,170;Ripstick 86 T,138,86,12.5,220;Twist Pro,135,80,12,190;Starr,120,68,8.4,150;Formula,130,68,9.4,170
k2/pi:Disruption MTi,175,74,15.6,850;Disruption STi,170,70,13.8,850;Disruption 82Ti,177,82,16.5,750;Disruption 78C,170,78,15,550;Disruption 81C W,163,81,14.4,600;Disruption SC W,160,72,12.6,650;Crossfire 80,170,80,15,650
k2/ea:Disruption 75 W,156,75,12.4,400;Disruption 76C,170,76,14.6,450;Disruption 76X,170,76,14.4,380;Anthem 76X W,156,76,12.6,380
k2/am:Mindbender 89Ti,176,89,16.6,650;Mindbender 99Ti,184,99,18.5,800;Mindbender 85,177,85,16.4,500;Mindbender 90C,177,90,16.6,550;Mindbender 90C W,170,90,15.6,550;Mindbender 96C W,169,96,15.8,600;Mindbender 88Ti W,170,88,15.6,650;Reckoner 102,184,102,19,600;Dispatch 101,179,101,18.4,750
k2/fr:Mindbender 116C,186,116,20,850;Reckoner 112,184,112,19.4,700;Reckoner 122,184,122,21,750;Mindbender 106C W,175,106,17.6,750;Dispatch 110,186,110,19.4,800;Crescendo 102,184,102,19,650;Mindbender 98Ti W,172,98,16.4,750;Omen 108,184,108,20,700
k2/fs:Poacher,177,94,18.6,500;Midnight,179,86,18,400;Reckoner 92 W,169,92,16.6,450;Marksman,184,106,20,650;Omen 90,177,90,18.4,450;Sight,179,88,18.6,400;Missconduct,169,88,16.4,400
k2/to:Wayback 98,179,98,18.4,700;Wayback 92,174,92,17.4,650;Wayback 88,174,88,17.2,600;Wayback 84,174,84,17,550;Talkback 88,167,88,16.6,600;Talkback 96,170,96,17,680;Talkback 84,167,84,16.4,550
k2/jr:Mindbender Jr,139,85,12.4,220;Indy,124,76,10.4,180;Poacher Jr,139,82,12.4,230;Luv Bug,124,72,9.6,160;Dreamweaver,129,78,11,220;Juvy,139,78,12.4,200
blackcrows/pi:Mirus Cor,178,87,13,850;Vertis,176,82,15.6,600;Vertis Birdie,166,82,14.4,600
blackcrows/am:Orb,179,91,18,750;Justis,183,100,19.6,900;Serpo,180,93,17.6,850;Divus,178,82,16,750;Camox Birdie,170,97,17,800;Octo,173,88,16.6,650;Captis,178,90,18,550
blackcrows/fr:Anima,189,115,21,900;Nocta,185,122,21.5,900;Atris Birdie,178,105,18.6,850;Draco Freebird,184,111,20,950;Corvus Birdie,176,107,18.6,850
blackcrows/fs:Magnis,177,95,18.6,650;Captis Birdie,172,90,17,550
blackcrows/to:Navis Freebird,179,102,19,900;Ova Freebird,170,85,18,850;Orb Freebird,179,91,18.4,850;Corvus Freebird,183,107,21,900;Solis,180,100,20,1000;Orb Freebird Birdie,171,91,17.6,850
blackcrows/jr:Junius,150,86,13.8,300;Magnis Junior,140,86,12.8,250
faction/pi:Dancer 1,176,79,16,700
faction/am:Dancer 2,178,96,18.2,750;Dancer 1X W,170,86,16,700;Prodigy 2,178,98,18.4,600;Prodigy 2X,172,98,17.4,600;Dancer 2X,171,96,17,750;Dancer 79,172,79,15.6,600
faction/fr:Prodigy 3,183,106,19,700;Prodigy 4,185,116,20,750;Dancer 3,183,106,19,800;Studio 3,184,108,19.6,750;Prodigy 3X,178,106,18.4,700;Mana 3,184,112,20,850;Mana 4,189,120,21,900;Dancer 4,188,118,21,850
faction/fs:Studio 1,177,90,18.4,600;Prodigy 0,171,90,17.4,450;Studio 0,171,86,18,450;Mana 2,178,102,19,700;Prodigy 1X,164,88,16,480
faction/to:Agent 1,178,86,17.4,700;Agent 3,180,106,19,850;Agent 2X,171,96,17,750;Agent 4,185,116,21,900;La Machine Mini,177,91,18,900;La Machine Mega,184,109,20,1100
armada/am:Declivity 82 Ti,176,82,16,600;Reliance 82 Ti,168,82,14.8,600;Reliance 92 Ti,172,92,16,700;Reliance 88 C,170,88,15.6,550;Declivity 88 C,177,88,16.6,550;Declivity X,184,102,18.6,850;ARV 100,179,100,18.4,650
armada/fr:Declivity 102 Ti,180,102,18,800;Declivity 108 Ti,180,108,18.4,850;ARV 112,185,112,19.4,700;ARV 116 JJ,185,116,17.6,800;ARV 106,180,106,18.8,700;Reliance 102 Ti,172,102,16.6,800;ARW 112,175,112,17.6,700;Whitewalker 121,185,121,21,900
armada/fs:ARV 84,171,84,17.4,450;ARV 88,177,88,18,500;ARW 94,170,94,16.8,550;ARV 96,177,96,18.4,550;BDOG,177,94,18.8,650;Edollo,178,98,19,650;ARW 84,163,84,16,430;EDollo Mini,164,98,16,500
armada/to:Locator 88,178,88,17.6,750;Locator 96,178,96,18.2,800;Locator 104,178,104,18.8,850;Locator 112,184,112,20,900
armada/jr:Bantam,140,84,12.6,230;Bubba,130,80,11.4,200;Kirti,130,74,11,190;Tantrum,140,82,12.4,230
line/am:Blade Optic 92,177,92,16.4,650;Blade Optic 96,178,96,17,700;Blade Optic 104,185,104,18.4,750;Blade,176,95,15,750;Blade W,169,92,13.6,700;Pandora 94,172,94,16.4,600;Pandora 84,172,84,15.8,500
line/fr:Pandora 104,172,104,17,700;Pandora 110,176,110,17.6,750;Outline,186,117,20,850;Blade Optic 114,186,114,19.6,850;Optic 114,186,114,19.6,850;Vision 118,183,118,20,850;Bacon 115,184,115,19.6,750;Bacon 108,184,108,19,700;Sakana,181,105,15.6,750;Pescado,180,125,19,900
line/fs:Chronic 101,178,101,19,600;Tom Wallisch Pro,178,90,18.6,550;Blend,178,100,18.4,550;Tom Wallisch Shorty,155,84,15,300;Honey Badger,177,92,18.4,400;Honey Bee,162,92,16,400;Bacon Shorty,155,90,15,300
line/to:Vision 96,179,96,18.4,750;Vision 98,179,98,18.6,700;Pandora 94 Tour,172,94,16.8,650
line/jr:Wallisch Shorty 135,135,84,12,240;Pandora Shorty,136,82,12,220
dynafit/to:Blacklight 95,178,95,18.8,850;Blacklight 80,170,80,17.8,750;Blacklight 74,164,74,18.6,850;Radical 88,174,88,17.4,650;Radical 88 W,166,88,16.6,650;Ridge 84,170,84,17.4,700;Seven Summits,170,82,17,450;Free 107,181,107,19.6,800;Free 97,178,97,18,750;DNA,161,65,20,1000;Tigard 104,182,104,19,850;Youngstar,140,78,13,350
dynafit/fr:Tigard 114,184,114,20,950
movement/am:Fast Track 85,177,85,16.6,900;Go Active 86,176,86,16.6,700
movement/fr:Go 106 Ti,185,106,19.4,800;Go 98 Ti,184,98,18.6,750;Super Turn 104,184,104,19,1000
movement/to:Alp Tracks 98,178,98,18.6,1050;Alp Tracks 85,177,85,17.8,950;Race Pro 77,168,77,18,1100;Race Pro 71,169,71,19.6,1100;Session 90,177,90,17.8,700;Session 98,178,98,18.6,750;Alp Tracks 106,185,106,20,1100;Session 85,170,85,17.4,650
trab/to:Maestro.2,171,81,18,800;Ortles 90,178,90,18.6,850;Magico.2,171,82,18,900;Neve,171,87,17.8,700;Gara Aero World Cup,162,64,20,1100;Mistico.2,171,79,18.4,850;Gavia 85,171,85,18,800
augment/pi:All Mountain 77,176,77,16,1200;SC WC,170,68,14.4,1300;AM 88,178,88,17.4,1200
augment/gs:GS WC Masters,185,67,23,1400
blossom/gs:Numero Uno GS,182,68,19,1200;White Out,176,77,16.8,950
blossom/am:AM 85,177,85,16.8,900;Wind Shear,180,95,18,900
dps/am:Pisteworks 94,179,94,17.4,1200;Kaizen 100,179,100,18,1000;Carve 90,177,90,16.4,900
dps/fr:Kaizen 105,184,105,18.6,1050;Kaizen 112,184,112,19,1050;Koala 111,184,111,18.6,1050;Koala 118,184,118,19.6,1100;Yvette 112,168,112,16,1050;Powderworks Lotus 124,185,124,20,1300
dps/to:Pagoda Tour 94,178,94,18,1300;Pagoda Tour 87,178,87,18,1250;Pagoda Tour 106,184,106,19,1300;Pagoda Tour 112,184,112,18.6,1350
moment/am:Deathwish 104,184,104,24,800;Commander 92,178,92,18.4,800;Commander 98,178,98,19,850;Commander 102,180,102,20,850;Sierra,172,95,17,750
moment/fr:Deathwish 112,184,112,25,850;Wildcat 116,184,116,25,850;Wildcat 101,184,101,23,780;Chipotle Banana,186,125,28,900;Commander 108,186,108,21,850;Bella,172,106,19,780;Countach 110,184,110,22,850
moment/to:Wildcat Tour 108,184,108,24,900;Deathwish Tour 112,184,112,25,900;Wildcat Tour 118,184,118,25,950
on3p/am:Woodsman 96,182,96,19,850;Woodsman 102,182,102,20,850;Magnus 90,176,90,18,780
on3p/fr:Woodsman 110,187,110,21,900;Woodsman 116,187,116,22,900;Billy Goat 118,184,118,24,950;Jeffrey 110,186,110,21,880;Jeffrey 118,186,118,22,900;Mango 105,181,105,18,880
on3p/fs:Magnus 102,181,102,20,850;Magnus 96,181,96,19.6,820
scottski/am:Superguide Freetour,180,96,18,700;Pure Free 90 Ti,178,90,17,650
scottski/fr:Scrapper 105,183,105,19,650;Scrapper 115,184,115,20,700;Sea 108,184,108,19.6,800;Pure Mission 98 Ti,184,98,18.6,750;Pure Pow 115 Ti,182,115,19.4,850
scottski/to:Superguide 88,178,88,18,650;Superguide 95,178,95,18.4,700;Superguide LT 80,168,80,17.6,650;Speedguide 80,168,80,17.4,600
scottski/fs:Scrapper 90 Ti,175,90,18,550;Scrapper 95,178,95,18.4,550
bdski/fr:Impulse 104,179,104,18.4,700;Impulse Ti 112,183,112,19.6,850
bdski/am:Impulse 98,179,98,18,650;Impulse Ti 98,179,98,18,800
bdski/to:Helio Carbon 88,176,88,18,850;Helio Carbon 95,178,95,18.6,900;Helio Carbon 104,180,104,19.4,900;Helio Recon 88,176,88,18,650;Helio Recon 95,178,95,18.4,680;Helio Recon 105,185,105,19.8,700;Helio Carbon 115,185,115,21,950
hagan/to:Core 84,170,84,17.4,650;Core 89,177,89,17.8,680;Core Lite 84,170,84,17.4,750;Boost 94,178,94,18,750;Boost 99,178,99,18.4,780;Ultra 82,170,82,17.8,800;Ultra 77,164,77,17.8,800;Pure 83,170,83,17,550
zag/am:Harfang 97,180,97,18.4,800;Harfang 87,176,87,17,700
zag/fr:Slap 104,182,104,19,800;Slap 112,188,112,21,850
zag/to:Ubac 95,180,95,19,850;Ubac 89,176,89,18,800;Adret 81,172,81,17.6,800;Adret 85,172,85,17.4,800;Ubac 102,183,102,20,880
ogasaka/sl:Keo's SL,165,68,12.6,1200;Triun SL,165,68,12.8,1100
ogasaka/gs:Triun GS,182,67,20,1150;Triun G27,176,67,24,1150
ogasaka/pi:Keo's KS-RT,170,70,15,1300;Keo's KS-TA,165,70,14,1100;TC-MB,170,68,14.4,1300;Unity U-VS1,165,72,14,800;TC-SG,170,69,14.8,1350
ogasaka/ea:Unity U-OS4,160,73,13,550
ogasaka/am:ET-10.6,173,84,17,850
icelantic/am:Shaman 99,180,99,14,750;Pioneer 86,174,86,16.6,600;Pioneer 96,182,96,18,650;Riveter 95,171,95,16,650;Nia 95,170,95,16.4,680;Riveter 85,162,85,14.6,600
icelantic/fr:Nomad 106,181,106,17.6,750;Nomad 112,186,112,19,780;Saba Pro 107,181,107,18,850;Saba 117,186,117,18.6,850;Pioneer 109,182,109,18.6,700;Maiden 101,170,101,16.4,700;Shaman 110,181,110,15.6,800;Maiden 111,176,111,17,750
icelantic/to:Natural 101,181,101,18.4,800;Natural 111,186,111,19.6,820;Mystic 97,171,97,16.8,780
rmu/fr:Apostle 106,184,106,19,850;North Shore 108,184,108,19.6,850;Butter Knife,180,102,18,800
rmu/am:Apostle 96,178,96,17.8,800;Valhalla 97,168,97,16,780
rmu/to:Apostle Tour 98,182,98,18.6,950
jskis/am:The Masterblaster,181,99,18.6,750;The Fastforward,180,104,18.4,850
jskis/fr:The Hotshot,183,106,19,800;The Friend,183,117,19.6,850;The Escalator,182,107,19,900;The Vacation,180,106,18.6,750
jskis/fs:The Allplay,178,98,18.8,700;The Joyride,175,90,18,600
frnt/am:MSP 91,181,91,17.4,700;MSP 99,181,99,18,750;MSP CC,170,99,17,750
frnt/fr:MSP 107,187,107,20,800;Hoji,187,112,25,850;Renegade,191,122,30,850;Inthayne,188,115,23,850;Devastator,184,108,21,800
frnt/to:Raven,184,104,26,850;Switch,180,108,20,800
liberty/pi:Evolv 84,176,84,16,700;V76,172,76,14.8,750;V82 W,165,82,14.4,700
liberty/am:Evolv 90,179,90,17,750;V92,179,92,17.4,850;Evolv 100,182,100,18.4,850;Radian CTR,179,100,18.4,900
liberty/fr:Origin 106,182,106,18.8,780;Origin 112,184,112,19.4,800;Genesis 106,171,106,17,780;Origin 116,187,116,20,850;Genesis 101,171,101,16.6,750
liberty/fs:Helix 98,181,98,19,650;Origin 96,181,96,18.4,650
majesty/am:Adventure GT 88,176,88,17,650;Havoc 90 Ti,176,90,17,700
majesty/fr:Vanguard,183,106,19,750;Vadera,175,106,18,750;Havoc 110 Ti,186,110,20,850;Havoc 100 Ti,183,100,18.8,800
majesty/fs:Dirty Bear,172,95,18,450
majesty/to:Superwolf,178,91,18.4,750;Superior,176,95,18,650;Superscout Carbon,172,84,17.6,850;Ultralite 60,162,65,20,900
wedze/pi:Boost 580,170,74,14.4,280;Boost 900 R,170,68,14.6,450;Cross 550,170,78,15,250;Cross 950+,175,78,15.4,380;Boost 980,170,70,14.2,480
wedze/ea:Boost 500,165,72,13.6,230;Boost 100,160,70,13,150;Cross 150+,160,75,13.2,180;Boost 500 W,155,72,12.4,230
wedze/am:Patrol 85,176,85,16.4,300;Cross 900,176,85,16.4,350
wedze/fr:Patrol 95,180,95,17.8,350;Slash 100,181,100,18.4,400;Pow Chaser 115,185,115,20,450
wedze/fs:Slash 90,176,90,18,250;Park 500,171,84,17,200
wedze/to:MT 85 Tour,170,85,17.4,400;Patrol Touring 98,178,98,18.6,500
wedze/jr:Boost 500 Junior,130,68,9.4,90;Boost 900 Junior,140,67,10.8,160;Team 500,120,67,8.6,90
bomber/pi:Black Diamond,172,72,15,2300;Pro Race Carver,175,70,15.6,2100
bomber/am:All Mountain 85,176,85,16.4,2000
sportiva/to:Vapor Nano,178,90,18.6,1000;Vapor Float,178,97,19,900;Maestro LS,171,84,18,650;Gara 70,161,65,20,950`;
/* marchio / categoria: nome,flex in gamma,pianta,prezzo,varianti di chiusura */
const CAT_B=`tecnica/bra:Firebird R 140,140/130/120,93,750;Firebird TD2,130/120/110,98,600
tecnica/bpi:Mach1 LV W,115/105/95,98,600;Mach1 MV W,115/105/95/85,100,580;Mach1 HV W,105/95/85,103,550;Mach BOA HV,130/120/110/100,103,700,boa;Mach BOA MV W,115/105/95,100,680,boa;Mach BOA HV W,105/95/85,103,650,boa;Mach BOA LV,130/120,98,750,boa
tecnica/bea:Mach Sport MV,120/110/100/90,100,400;Mach Sport HV W,85/75/65,103,320;Mach Sport MV W,95/85/75,100,370;Ten.2 HVL,120/100/90/70,106,350;Ten.2 HVL W,65/55,106,330;Mach Sport HV RT,90/80,103,250
tecnica/bam:Cochise W,105/95/85,99,550
tecnica/bto:Zero G Tour,110,99,600,k4;Zero G Tour Scout,120,99,680,k4;Zero G Tour W,105,99,600,k4;Zero G Peak Carbon,120,99,950
tecnica/bjr:Firebird 65 e 60,65/60,98,250;Firebird WC 110 e 90 SC,110/90,93,550
nordica/bra:Dobermann WC EDT,150/130,93,1000;Dobermann 5 RD,140/130,96,800
nordica/bpi:Speedmachine 3 W BOA,115/105/95/85,100,650,boc;Speedmachine 3,130/120/110/100,100,520;Speedmachine 3 W,105/95/85/75,100,480;Promachine W,115/105/95,98,580;Dobermann 5 S,130/120/110,98,620;Sportmachine 3 W BOA,95/85,102,450,boa
nordica/bea:Sportmachine 3 W,95/85/75/65,102,310;Cruise W,95/85/75/65,104,280;HF Pro,120,102,520,k2;HF Pro W,95/85,102,480,k2;Cruise S,100/80,104,250
nordica/bam:Unlimited W,105/95/85,100,520;Unlimited LT,130/115,99,700;Strider 3,130/120/115,100,600
nordica/bjr:Dobermann GP 60,60,98,220;Speedmachine J 3,70/60,100,170
nordica/bfr:Strider Pro 130 DYN,130,100,720;Strider W 115 DYN,115,100,650
nordica/bto:Unlimited LT 115 W,115,99,650,k4
lange/bra:World Cup RS Z,140/130/110,92,900;RS 130 Wide,130/120,99,650
lange/bpi:Shadow HV,130/120/110/100,102,680;Shadow W LV,115/105/95,97,650;Shadow W MV,115/105/95/85,100,620;RX LV,130/120/110,97,550;RX MV,130/120/100,100,500;RX W LV,110/90/80,97,480;LX LV,120/100,98,400;Concept,75/65,100,300
lange/bea:LX HV W,95/85/75/70,102,330;SX RTL,90/80,102,230;SX W RTL,70,102,220
lange/bam:XT3 Free LV,130/120/110,97,650;XT3 Free W MV,115/95/85,100,580;XT3 Free W LV,115/95,97,600
lange/bfr:XT3 Tour Hybrid,130/120,99,800;XT3 Tour W Pro,115,99,750
lange/bjr:RSJ 60 e 50,60/50,99,200;RS 110 SC,110,93,520
lange/bkd:RSJ 50 Kid,50,101,150
salomon/bra:S/Race2 130 e 110,130/110,93,750;S/Race Lab,150,92,950
salomon/bpi:S/Pro Alpha W,110/100/90/80,98,570;S/Pro Supra BOA W,105/95/85,100,620,boa;S/Pro Alpha BOA,130/120/110,98,700,boa;S/Pro MV,120/110/100/90,100,480;S/Pro MV W,100/90/80,100,450;S/Pro HV BOA,120/100,102,600,boa;Select HV Cruise,100/90/80,102,330;Select LV Vision,130/120/100,98,500;S/Pro Supra Dual BOA W,115/105,100,720,bo2
salomon/bea:Select HV Cruise W,80/70/60,102,300;S/Pro HV W,90/80,102,450;QST Access W,80/70/60,104,280;X Access Wide,90/80/70,104,220;S/Pro Sport W,90/80,102,320
salomon/bam:QST Access X,100/90,104,350;Select Wide Cruise,120/100,102,420;S/Pro Alpha Hike W,105/95,98,550
salomon/bfr:QST Pro,130/120/110,100,550;Shift Pro,130/120/110,100,600;Shift Supra BOA,130/120/110,100,780,boa;Shift Pro W,110/90,100,560;Shift Alpha BOA W,115,98,750,boa
salomon/bto:MTN Summit Pro,130,98,850,boa;MTN Summit Sport,110,98,600;MTN Summit Sport W,95,98,580;S/Lab X-Alp,120,98,800;S/Lab MTN Summit,120,98,1000,boa
salomon/bjr:S/Race 60 T e 50,60/50,98,200;S/Race 110 SC,110,93,500
atomic/bpi:Hawx Ultra W,115/105/95/85,98,580;Hawx Ultra BOA W,115/105/95,98,660,boa;Hawx Prime W,115/105/95/85,100,560;Hawx Prime BOA W,115/105/95/85,100,640,boa;Hawx Magna BOA W,105/95/85,102,580,boa;Hawx Ultra Professional,140/130,98,750;Redster CS MV,130/120/110,98,600;Hawx Prime Professional,130,100,720
atomic/bea:Hawx Magna W,95/85/75,102,360;Savor,120/100/90,100,450,k2;Savor W,95/85/75,100,430,k2;Savor Wide,110/90,104,420,k2;Live Fit,100/90,102,300;B-Tech Magna,80/70,102,250
atomic/bam:Hawx Prime XTD,130/120/110/100,100,680;Hawx Prime XTD BOA W,115/105/95,100,740,boa;Hawx Magna XTD W,105/95/85,102,560;Hawx Ultra XTD W,115/105,98,680
atomic/bfr:Hawx Ultra XTD,130/120/110,98,750;Hawx Ultra XTD BOA W,115/105/95,98,800,boa;Hawx Magna XTD BOA,130/120,102,780,boa
atomic/bto:Backland UL,120,98,900,boa;Backland Carbon,120,98,800,boa;Backland Sport,100,98,550;Backland Pro W,100/90,98,700,boa;Backland XTD Carbon W,115,100,900,k3;Backland WC,110,98,1500
atomic/bjr:Redster STI 90 LC,90,93,500;Redster JR 60,60,98,200;Redster CLUB SPORT 80 LC,80,98,360
atomic/bkd:Hawx Kids 4,40,101,120;Hawx Girl 3,50/40,101,130
head/bra:Raptor WCR 3 e 2,150/140,93,900;Raptor WCR 120 LV,120,96,650
head/bpi:Formula RS W,115/105/95/85,98,540;Formula LV BOA,130/120/110,98,650,boa;Formula MV BOA W,115/105/95,100,600,boa;Edge LYT MV,130/120/110/95,100,480;Edge LYT MV W,95/85/75,100,430;Edge BOA MV W,105/95/85,100,560,boa;Vector RS,130/120/110,98,500;Raptor 140 S RS,140,98,650
head/bea:Edge LYT HV W,85/75/65,102,310;Next Edge XP,90/80/70,104,250;FX GT,100/90/80,104,280;Cube3,100/90/80/70,104,240;Edge HV BOA W,95/85,102,500,boa
head/bam:Kore W,105/95/85,100,540;Edge LYT RX HV,110/100,102,430;Edge TLT,120/100,100,520
head/bfr:Kore RS BOA,130/120,98,750,boa;Kore 2 W,115/105,100,600
head/bto:Crux 110,110,99,650;Crux 115 W,115,99,650;Kore Tour 1,120,99,680
head/bjr:Raptor 60,60,98,220;Raptor 50 e 80 RS,80/50,98,280;Raptor WCR 110 SC,110,93,550
head/bkd:Z3 e Z2,50/40,101,110;Joy J3,50,101,120
rossignol/bra:Hero World Cup Z,140/110,92,850;Hero World Cup 130 Medium,130/110,97,700
rossignol/bpi:Vizion 3B,110/100/90,100,520,k3;Vizion Pro BOA,130/120,98,720,boa;Vizion W 4B,115/100/90,98,600;Pure Elite,120/90/70,98,500;Pure Pro W,100/90/80,98,430;Hi-Speed Pro MV,130/120/110/100,100,500;Hi-Speed Elite LV,130/120,98,560;Allspeed Pro,120/110/100,100,430;Speed W,90/80,100,400
rossignol/bea:Evo HV+ W,70/60,104,230;Track,130/110/90/80,104,300;Track RTL,80/70,104,200;Kelia,50/40,104,220;Hi-Speed HV+,120/100/80,104,350;Vizion 3B HV+,80/70,104,350,k2;Kiara,60,104,200
rossignol/bam:Alltrack Pro LT MV,130/120/100,100,600;Alltrack Pro W MV,110/100/80,100,520;Alltrack Elite,130/120/90,98,600;Alltrack W HV,80/70,102,330
rossignol/bfr:Alltrack Elite LT W,110/90,98,650;Track Free Pro,130,98,700
rossignol/bjr:Hero World Cup 110 SC,110,93,520;Hero JR 65 e 50,65/50,98,200
rossignol/bkd:Comp J4 e J3,50/40,102,110;Fun Girl J4,50,102,110
fischer/bra:RC4 Podium RD,150/140,92,950;RC4 Podium LT,130/110,95,700;RC4 The Curv 130 Vacuum,130/120,97,700
fischer/bpi:RC4 Pro MV BOA W,115/105,99,750,boa;RC4 HV BOA,130/120/110,102,700,boa;RC One X MV,120/110/100,100,450;The Curv GT Vacuum,120/110,97,650;RC4 MV BOA W,105/95/85,99,650,boa;RC4 LV,130/120/110,97,600
fischer/bea:RC One 90 e 80,90/80,102,250;Cruzar X HV,90/80/70,102,240;My RC One X HV W,85/75,102,300;Hybrid 10,110/100/90,102,400;Cruzar XTR,80/60,102,180
fischer/bam:Ranger Free Walk DYN,130/120/110/100,99,620;Ranger W,115/105/95,99,560;Ranger One Vacuum,120/110,100,550;RC4 Free BOA,120/110,99,720,boa
fischer/bto:Transalp Carbon Pro,130,99,850,k3;Transalp Pro,120,99,700,k3;Transalp W,110/90,100,600,k3;Travers Carbon,100,99,700,boa;Travers GR,90,99,550,boa
fischer/bjr:RC4 Podium 110 e 90,110/90,95,500;RC4 70 JR,70,98,300
fischer/bkd:RC4 50 e 40 JR,50/40,101,130
dalbello/bra:DRS WC M,150/130/110,93,800;DRS WC S,130/120,95,700
dalbello/bpi:Veloce LV,130/120/110,97,560;Veloce W MV,95/85/75,100,430;DS AX LTD,130/120/100,100,480;Cabrio LV W,105/95,98,580,k3;Cabrio HV,120/110/100,102,560,k3;Krypton AX,130/120/110,98,600,k3;Veloce HV,110/100/90,102,430
dalbello/bea:Veloce Max W,85/75/65,102,310;DS MX,90/80/65,102,280;Green Boa,90,102,350,boa;Panterra HV,100/90,102,450,k3;Avanti,85/75,102,300;Jakk,90/80,102,330
dalbello/bam:Panterra W,105/95/85/75,101,530,k3;Lupo AX,120/100,100,650,k3;Cabrio MV Free,130/120/110,100,680,k3
dalbello/bfr:Lupo W,115/105,98,750,k3;Lupo Pro HD,130,98,850,k3;Lupo Factory,130,98,900,k3
dalbello/bfs:Il Moro JR,60,99,280;Chakra AX,105/95/85,98,500
dalbello/bto:Quantum Evo Sport,115/105,100,550,k2;Quantum EVO W,105,100,550,k2;Quantum Free Asolo Factory,130,100,800,k3
dalbello/bjr:DRS 75 e 50 JR,75/50,98,230;DRS WC 70 SS,70,92,420
dalbello/bkd:Green Menace,40/30,101,130;Gaia,40/30,101,130
k2/bpi:Recon MV,120/110/100/90,100,520;Recon HV,100/90/80,102,430;Anthem W MV,105/95/85/75,99,500;Recon Team,140/130,98,650;Recon LV,130/120,97,580;Recon 120 HV BOA,120/100,102,600,boa;Anthem Team BOA,120,97,680,boa;Anthem LV BOA,115/105,97,620,boa
k2/bea:BFC W,105/85/75,103,360;BFC BOA,120/110/100/90,103,520,boa;BFC W BOA,95/85,103,500,boa;BFC RX RTL,90/80,103,220
k2/bam:Mindbender MV,130/120/100/90,100,580;Mindbender W MV,115/95/85,100,540;Mindbender W BOA,115/105/95,99,660,boa
k2/bfr:Mindbender LV,130/120,97,650;Diverge LT,120,98,850;Diverge W,115/95,98,750
k2/bto:Dispatch LT,130,99,850,k3;Dispatch W,110/95,99,680,k4;Dispatch W Pro,120,99,780,k4
k2/bfs:Revolver Pro,140/120,99,600;FL3X Evolution,120/100,99,550,k3;FL3X Method,90,99,400,k3;Method Jr,60,99,220;FL3X Revolver Team,130,99,600,k3
k2/bkd:Indy 4,50,101,140;Luvbug,50/40,101,140;Outpost Jr,50,101,150
k2/bjr:Recon 85 JR,85,98,300
fulltilt/bfs:First Chair,130/120/100,99,500,k3;Tom Wallisch Pro,120,99,480,k3;Descendant,100/90/80,102,380,k3;Drop Kick,120/100/80,99,430,k3;Growth Spurt,60,101,220,k3;Classic Pro,110,99,430,k3;Kicker,110/90,99,400,k3;Mary Jane,90,99,400,k3
roxa/bpi:RFIT W,105/95/85/75,100,430;R/FIT Hike,120/110/100,101,500;R3 LV,130/110,98,600,k3
roxa/bea:RFIT 80 e 70 RTL,80/70,102,230;RFIT W 65,65,102,250;R/FIT 105 W BOA,105/95,102,450,boa
roxa/bam:R3W TI,105/95/85,100,580,k3;RX Tour,100/90,101,550;R3 130 J,130/120,99,650,k3
roxa/bfr:R3 130 TI IR,130,98,800,k3;Element 130 TI,130,99,650,k3
roxa/bfs:Element Teen,60,99,200;Trinity,110/90,99,430,k3;Element W,100/85,99,400,k3
roxa/bjr:RFIT J,75/60,99,170;RX Race SC,110/90,96,400
roxa/bkd:Lazer 4 e 3,50/40,101,100;Yeti,40/30,101,100
scarpa/bto:Maestrale XT,130,101,750,k4;Gea RS,120,101,750,k4;F1 XT,120,101,850;F1 LT,100,101,800,boa;F1 GT,100,101,550;F1 GT W,90,101,550;Alien,90,99,650;Alien RS,100,99,900;Alien 1.0,110,99,1600;Alien 4.0,95,99,700;F1 W,90,101,650;Quattro XT W,115,100,780,k4
scarpa/bfr:4-Quattro SL,120,100,700;4-Quattro GT,100,100,600;4-Quattro GT W,85,100,580;4-Quattro SL W,105,100,680
dynafit/bto:Hoji Free,110/130,99,750;Hoji Pro Tour,110,103,700;Radical,110/100,101,600;Radical W,90,101,600;Radical Pro W,110,101,780;TLT8,95,103,550;TLT X W,90,101,600;Seven Summits,90,103,430;DNA by Pierre Gignoux,120,99,1500;Blacklight W,100,99,880;Speed,95,103,480;Ridge Pro W,100,100,830
dynafit/bfr:Tigard W,110,101,800;Hoji Free 130,130,99,800
dynafit/bjr:Youngstar 2.0,60,100,280
sportiva/bto:Skorpius CR II,115,102,700;Stellar II,105,102,650;Solar II,120,102,600,k3;Kilo,110,102,1000;Kilo Lite,95,102,750;Raceborg,110,101,1000;Lynx,105,102,500;Racetron,100,101,750;Vanguard,130,102,750,k4
sportiva/bfr:Vanguard Freeride,130,102,780;Sender W,115,102,750
phaenom/bfr:FR 01,130/120/110,98,620
phaenom/bfs:FS 01 LV,120/100,98,560;FS 02 W,95/80,100,430
movement/bto:Explorer Carbon,120/110,101,900;Free Tour,130/110,100,750;Alp Tracks Boot,120,100,850;Performance,100,101,650
trab/bto:TR2 Adapt,115,101,700;Maestro Boot,105,101,650
plum/bto:Mountain,110,100,1700;Black,120,100,2000;Race 400,120,99,2400
crispi/bto:Rapid,100,101,550;Shiver,95,101,550
daleboot/bpi:ST Tour,120/110,99,1000;VFF Pro World Cup,140/130,97,1200;Freeride 98,120/110,98,1000
strolz/bpi:Evolution S Lady,100/90,99,1150;Evolution G,120/110,100,1200;Evolution R,140/130,97,1300
wedze/bea:Fit 500,80,102,150;Fit 900,90,102,200;Fit 100,70,103,80;Fit 500 W,70/60,102,150
wedze/bpi:Fit 900 Flex 100,100,100,230;Fit 900 W,80,100,220
wedze/bam:FR 500,100/90,102,250;FR 900,120/110,100,330
wedze/bto:Pacer,100,101,350;MT 500 Touring,90,102,330
wedze/bjr:Fit 900 JR,70/60,99,120
wedze/bkd:Fit 500 JR,50/40,101,60`;
/* marchio / categoria: nome,prezzo,materiale (a5 a7 fg hy cf ti) */
const CAT_P=`leki/psl:WCR TBS SL 3D,170,a7;Venom SL TBS,180,cf;Racing Kids SL,55,a7;WCR Team SL,120,a7
leki/pgs:WCR TBS GS 3D,170,a7;Venom GS TBS,190,cf;WCR SG-DH 3D,180,a7;WCR Lite GS 3D,85,a7
leki/ppi:Spitfire Vario 3D,140,hy;Bold S,75,a7;Venom Vario,160,cf;Detect S Lady,80,a7;Artena,55,a7;Stella S,85,a7;Hot Shot S,95,a7;Checker,50,a7;Polar Bear,130,cf;Alpino S,75,a7;Balance S,60,a7;Elite Lady,75,a7;Neolite Airfoil,100,hy;Neolite Carbon,120,cf
leki/pam:Bold S Freeride,85,a7;Spitfire Vario S,130,hy;Sitka,90,a7;Pitch Black,75,a7;Pitch Back 2,65,a7;Helicon Lite,120,hy
leki/pto:Aergon 3,140,a7;Tour Stick Vario Carbon,170,cf;Tour Stick Vario,130,a7;Haute Route FX Carbon,170,cf;Skysolo FX Carbon,190,cf;Bernina Lite 2,110,a7;Patrol 2,120,a7;Guide Pro 3,130,a7;Tourstick Peak,100,a7
leki/pfs:Rider Pipe,45,a7;Checker X,45,a7
leki/pjr:Racing Kids,38,a7;Detect XT,35,a7;Checker Junior,28,a7
komperdell/psl:Nationalteam SL Junior,70,a7;Nationalteam Titanal SL,150,ti;Punch Slalom Cover,130,a7
komperdell/pgs:Nationalteam Carbon GS,190,cf;Nationalteam Super-G,140,ti;Nationalteam DH,150,ti;Nationalteam GS Junior,70,a7
komperdell/ppi:Virtuoso Ti,75,ti;Booster Speed Carbon,150,cf;Alpine Universal,45,a7;Champion Carbon,120,cf;Titanal Reflex,70,ti;Speed Carbon Foldable,140,cf;Carbon 9.8,130,cf;Clearance Lady,45,a7;Rebelution,55,a7;Offence Carbon,95,cf;Blackcomb,45,a7;Descent Ti,65,ti
komperdell/pam:Stiletto,70,ti;Nightmare,60,a7;Fatso Carbon,110,cf;Big Mountain,75,ti
komperdell/pto:Carbon C7 Ascent,170,cf;Contour Titanal,110,ti;Stiletto Tour,120,ti;Ascent Peak,130,ti;Carbon Expedition Tour,170,cf;Expedition Vario 4,120,ti;Thermo Ascent TI,120,ti
komperdell/pjr:Rebelution Junior,30,a7;Champ Junior,22,a5;Nationalteam Junior,45,a7
scott/psl:Race SL Junior,50,a7
scott/pgs:Race GS,115,a7;Race SG-DH,130,a7;Race GS Junior,55,a7
scott/ppi:Team Issue,70,a7;720,40,a5;Koko,45,a7;Proguide Pista,80,a7;Series 3,60,a7;Team Issue Carbon,120,cf;Kira,45,a7;Decree,45,a7;Zeo,45,a7
scott/pam:540 P-Lite,60,a7;Pure,65,a7;Strapless S,60,a7;Riot 16,55,a7;Scrapper SRS,75,a7
scott/pto:Proguide,110,a7;Cascade Tour,90,a7;Guide,85,a7;Explorair Carbon,150,cf;Aluguide,80,a7
scott/pjr:Team Issue Junior,35,a7;540 Junior,28,a7
swix/psl:Blackline SL,140,a7;Techline Team SL,90,a7
swix/pgs:WC Pro GS Carbon,180,cf;WC Pro SG,130,a7;Techline Team GS,90,a7
swix/ppi:Techline Phantom,60,a7;Blueline Wolverine,50,a7;Blackline Falcon,110,cf;Excalibur,60,a7;Techlite Performance,70,a7;Techlite Composite,55,fg;Excalibur Pro,80,a7;Nevada,45,a7
swix/pam:Sonic Backcountry,90,a7;Sonic R1,60,a7;Blueline Free,55,a7
swix/pto:Sonic Tour TBS,110,a7;Triac Tour,150,cf;Mountain Carbon Vario,150,cf
swix/pjr:JR Techline,25,a7;Phantom Jr,25,a7
rossignol/psl:Hero SL Junior,50,a7;Hero SL Carbon,150,cf
rossignol/pgs:Hero GS Junior,50,a7;Hero DH,130,a7;Hero GS Carbon,160,cf
rossignol/ppi:Tactic Pro,55,a7;Tactic Pro Safety,65,a7;Strato 70 Pole,90,cf;Electra,38,a5;Electra Premium,60,cf;Experience Pole,35,a5;Tactic Alu Safety,60,a7;Stratos,45,a7
rossignol/pam:Freeride Pro,65,a7;Freeride Pro Safety,75,a7;Black Ops Safety,65,a7
rossignol/pto:Escaper Touring,110,a7;Escaper Carbon,150,cf
rossignol/pjr:Electra Junior,20,a5;Experience Junior,20,a5;Tactic Junior,20,a5;Hero Junior Safety,30,a7
atomic/psl:Redster SL,100,a7;Redster X SL Carbon,160,cf;Redster SL Jr,50,a7
atomic/pgs:Redster GS,100,a7;Redster X SG,120,a7;Redster GS Jr,50,a7
atomic/ppi:Cloud,40,a5;Cloud Q,50,a7;Redster Q,60,a7;Redster X,70,a7;AMT SQS,60,a7;AMT Carbon,90,cf;AMT SQS W,60,a7;Savor,45,a7
atomic/pam:BCT Mountain,65,a7;BCT Freestyle,50,a7;BCT Touring,90,a7;BCT Freeride SQS,85,a7
atomic/pto:Backland FR,110,a7;Backland Tour,100,a7;Backland Superlight,150,cf;Backland Carbon Foldable,170,cf;Backland Tour W,100,a7
atomic/pjr:Redster Jr,25,a7;AMT Jr Girl,20,a5;Hawx Jr,20,a5
salomon/psl:S/Race SL Junior,45,a7;S/Race Carbon,130,cf
salomon/pgs:S/Race SG,110,a7;S/Race GS Junior,45,a7
salomon/ppi:X North,45,a7;Polar,60,a7;Hacker,40,a7;Hacker S3,60,a7;Arctic Lady,40,a5;Shiva,35,a5;Northern,35,a5;S/Max,50,a7;Arctic S3,60,a7;Polar S3,75,a7
salomon/pam:Street,40,a7;MTN Alu S3,85,a7;QST,55,a7;Extend,60,a7
salomon/pto:MTN Alu,90,a7;MTN Outdoor,90,a7;MTN Carbon,130,cf;S/Lab X-Alp Pole,170,cf
salomon/pjr:Arctic Junior,18,a5;Shiva Junior,18,a5;Hacker Junior,22,a5;S/Race Junior,30,a7
head/psl:Worldcup SL Carbon,150,cf;Worldcup SL Junior,50,a7
head/pgs:Worldcup SG,115,a7;Worldcup GS Junior,50,a7
head/ppi:Supershape Pole,60,a7;Joy,45,a7;Multi S,50,a7;Airfoil,70,a7;Classic Joy,40,a5;Worldcup Team,60,a7;Carbon Joy,80,cf;Multi Allride,45,a7
head/pam:Kore,65,a7;Freeride Pole,55,a7;Oblivion Pole,45,a7
head/pto:Kore Tour,100,a7;Tour Carbon,140,cf;Tour Vario,90,a7
head/pjr:Multi Junior,18,a5;Monster,18,a5;Kore Junior,22,a5
fischer/psl:RC4 SL Carbon,150,cf;RC4 SL Jr,45,a7
fischer/pgs:RC4 SG,110,a7;RC4 GS Jr,45,a7
fischer/ppi:RC4 Pro,65,a7;RC One Pole,45,a7;RC4 Speedstick,80,a7;Unlimited W,40,a5
fischer/pam:Ranger Pole,60,a7
fischer/pto:Transalp Carbon Pole,140,cf;Transalp Vario,100,a7;Transalp Variolite,120,hy
fischer/pjr:RC4 Pro Jr,25,a7;Ranger Jr,20,a5
volkl/pgs:Racetiger GS,115,a7
volkl/ppi:Speedstick,60,a7;Phantastick W,60,a7;Speedstick Carbon,100,cf;Deacon Stick,55,a7
volkl/pam:Freestick,60,a7;Phantastick Free,65,a7
volkl/pto:Touring Phantastick,110,a7;Rise Vario,110,a7
volkl/pjr:Speedstick Jr,25,a7
nordica/psl:Dobermann SL,100,a7
nordica/pgs:Dobermann GS,100,a7
nordica/ppi:Speedmachine Pole,50,a7;Belle,40,a5;Steadfast,45,a7
nordica/pam:Enforcer Pole,60,a7
nordica/pjr:Pista Jr,18,a5
kerma/psl:Vector SL Carbon,160,cf;Vector SL Jr,55,a7
kerma/pgs:Vector DH-SG,140,a7;Vector GS Jr,55,a7
kerma/ppi:Speed Team,60,a7;Vector,70,a7;Elite Pro,65,a7;Vector Carbon,110,cf;Speed,40,a5
kerma/pjr:Vector Team Junior,35,a7
gabel/psl:SLR World Cup,110,a7;SL Junior,45,a7
gabel/pgs:GSR World Cup,110,a7;GS Junior,45,a7
gabel/ppi:CVX,60,a7;CVX Carbon,90,cf;HS-R,65,a7;Speed Red,40,a5;Zero G,55,a7;GTV,50,a7;Carbon Cross,75,cf;Snake,45,a7
gabel/pam:FR-1,60,a7;Freeride Pro FL,70,a7
gabel/pto:Rando Carbon,120,cf;X-Tour,80,a7;Ascent Carbon Tour,130,cf;FR Tour Lite,90,a7
gabel/pjr:Boogie,15,a5;Neo,16,a5
cober/psl:World Cup SL,110,a7
cober/pgs:World Cup GS,115,a7
cober/ppi:Eagle,50,a7;Joystick Cober,60,a7;Carbon Force,95,cf;Sixty,45,a7;Fast,45,a7
cober/pam:Freeride Raptor,60,a7
cober/pto:Tour Light,90,a7;Carbon Tour,130,cf
cober/pjr:Kid Star,15,a5
masters/psl:SL Racing,100,a7
masters/pgs:GS Racing,100,a7
masters/ppi:Speed,45,a7;Carbon Pro,90,cf;Lady,40,a5;Hero 14,50,a7
masters/pto:Summit Carbon Tour,120,cf;Skialp Alu,80,a7;Summit Fold,110,a7
masters/pjr:Fun Kid,15,a5
goode/ppi:Vapor,170,cf;Podium,190,cf;Peak Performance,160,cf;7.4 Composite,150,cf;Carbon G Lady,130,cf
goode/pam:Freeride G,140,cf
bd/pam:Expedition 2,90,a7;Fixed Length Carbon,100,cf;Boundary Pro,110,a7;Vapor 2,120,cf
bd/pto:Razor Carbon,150,cf;Expedition 3,110,a7;Compactor,120,a7;Whippet,130,a7;Distance Carbon FLZ Tour,180,cf;Carbon Compactor,150,cf;Traverse Pro,120,a7;Traverse WR 2,110,a7
k2/psl:Power SL,100,a7
k2/ppi:Style,45,a7;Power Composite,70,fg;Power 7 Flash,60,a7;Sprout W,45,a7;Power Carbon,110,cf;Power Aluminum,45,a7;Style 7,45,a7
k2/pam:Freeride Flipjaw,110,a7;Freeride 16,50,a7
k2/pto:LockJaw Aluminum,90,a7;LockJaw Carbon Plus,150,cf;FlipJaw 120,85,a7
k2/pjr:Sprout,20,a5;Style Jr,20,a5
line/pam:Paintbrush,60,a7;Wallischtick,55,a7;Vision Carbon,110,cf;Dart,45,a7
line/pto:Transalp Stick,100,a7
line/pjr:Tac,25,a7
armada/ppi:Trace,45,a7
armada/pam:Triad Adjustable,75,a7;AK Adjustable,95,a7;Boost,45,a7
armada/pto:Locator Pole,110,a7
dynafit/pto:Ultra Pro,150,cf;Tour Vario 2,100,a7;Blacklight Pro,170,cf;DNA Race,200,cf;Radical Vario,100,a7;Vertical Pro,120,cf;Free Vario Lite,130,hy
dynafit/pjr:Youngstar Pole,50,a7
trab/pto:Gara Aero,190,cf;Piuma Evo,100,a7;Mistico,150,cf;Titanal 3,110,ti
blackcrows/pam:Firmo,75,hy;Fly,65,a7
blackcrows/pto:Duos Vario,140,hy;Furtis,120,a7;Trios Freebird,150,hy
movement/ppi:Alpine Alu,50,a7
movement/pam:Free Carbon,110,cf
movement/pto:Race Carbon,180,cf;Alp Tracks Carbon 2,150,cf
faction/pam:Prodigy Pole,60,a7;Agent Pole,80,a7
faction/pto:La Machine Vario,130,hy
elan/ppi:SP Rod,40,a5;Wingman Pole,45,a7;Insomnia Pole,40,a5;Airpole,55,a7
elan/pam:Ripstick Pole,55,a7
elan/pto:Ibex Carbon,130,cf
elan/pjr:Rock Jr,16,a5;Starr Pole,16,a5
blizzard/psl:Firebird SL,95,a7
blizzard/ppi:Sport,40,a5;Viva Allmountain,40,a5;Allmountain,45,a7;Race Carbon,90,cf
blizzard/pam:Rustler Pole,55,a7
blizzard/pjr:Race Junior,18,a5
dynastar/ppi:Speed Pole,45,a7;Cham Pole,40,a5
dynastar/pgs:Speed GS,100,a7
dynastar/psl:Speed SL,100,a7
dynastar/pam:M-Pro Pole,55,a7
stockli/ppi:Laser Pole,110,a7;Classic Carbon,160,cf
stockli/pam:Stormrider Pole,110,a7
kastle/ppi:PX Carbon,170,cf;CPM,90,a7
kastle/pto:TX Vario,150,cf
oneway/psl:RD SL,120,a7
oneway/pgs:RD GS,125,a7
oneway/ppi:GT 16,60,a7;MTN,55,a7;Carbon Alpine,110,cf
oneway/pjr:Junior Alpine,25,a5
ferrino/pto:Xenon Pro Tour,120,a7;Sky Carbon Evo,130,cf;Backcountry Carbon,130,cf;Backcountry,85,a7
grivel/pto:Trail Vario Ski,90,a7;Carbon Lite Tour,130,cf
joystick/pam:Rental Free,40,a5;Clublit,50,a7
joystick/pfs:Clublit Park,45,a7;Bamboo,50,fg;Lollipop,40,a7
line/pfs:Pollards Paint Brush,55,a7;Whip,45,a7
armada/pfs:Bdog,55,a7;Hustle,40,a7;Spark,45,a7
scott/pfs:Jib Sticks,45,a7;Strapless,45,a7
k2/pfs:Freestyle,40,a7
salomon/pfs:Depart,45,a7;Juice,35,a7
rossignol/pfs:Stove Pipe Park,45,a7;Trixie Pole,35,a5
head/pfs:Frontside Park,40,a7
volkl/pfs:Revolt Pole,50,a7
faction/pfs:Prodigy Park,50,a7;Studio Pole,55,a7
wedze/ppi:Boost 500,20,a5;Boost 900,35,a7;Vario 500 G,25,a5;Boost 100,10,a5
wedze/pam:Freeride 900,35,a7;Pole FR 500,25,a7
wedze/pto:Touring 500,45,a7;MT Vario 900,60,a7
wedze/pfs:Freestyle 500,20,a5
wedze/pjr:Boost 500 JR,10,a5;Boost 900 JR,18,a7
wedze/pgs:Boost 980 GS,45,a7
wedze/psl:Boost 980 SL,45,a7
majesty/pam:Freeride Majesty,50,a7
majesty/pto:Superwolf Pole,100,hy`;
const catRows=(t,f)=>t.split('\n').forEach(r=>{const i=r.indexOf(':'),[b,s]=r.slice(0,i).split('/');r.slice(i+1).split(';').forEach(x=>f(b,s,x.split(',')))});
/* chiave per non ripetere un modello già presente */
const seen=new Set([...COMP,...BC,...PC].map(c=>c[0]+c[1]+SEG[c[2]].k));
const fresh=(b,n,s)=>{const k=b+n+SEG[s].k;return !seen.has(k)&&!!seen.add(k)};
catRows(CAT_S,(b,s,[n,L,w,R,p])=>{if(!fresh(b,n,s))return;L=+L;w=+w;R=+R;const S={...PRE[s]},l=.849*L*10*P0('prof',S.prof),D=l*l/(1720*R);COMP.push([b,n,s,L,Math.round(w+D*.58),w,Math.round(w+D*.42),R,+p,S.bind==='flat'||s!=='am'?{}:{bind:'flat'}])});
function P0(k,i){return PARTS[k].o[i].pf||1}
catRows(CAT_B,(b,s,[n,f,l,p,c])=>{if(fresh(b,n,s))BC.push([b,n,s,f,+l,+p,c?{b_clo:c}:{},0,0])});
catRows(CAT_P,(b,s,[n,p,m])=>{if(fresh(b,n,s))PC.push([b,n,s,+p,{p_mat:m},0,0])});
/* peso di ogni modello: il totale della categoria resta quello di prima */
const NK={};for(const s in SEG)NK[s]=N0[s]/(COMP.filter(c=>c[2]===s).length+BC.filter(c=>c[2]===s).length+PC.filter(c=>c[2]===s).length);
