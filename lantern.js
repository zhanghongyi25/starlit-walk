const STAR_TRACKS={"HALL":["assets/6c167a75e34ed9b4fc9.mp3",166.55,1.137],"FARM":["assets/363a9e63773112d23aa.mp3",169.1,1.167],"INN":["assets/5c25794097391f6ea6b.mp3",163.05,1.049],"LAKE":["assets/ea5d953f170cb114be1.mp3",132.15,1.189],"EDGE":["assets/5b375a11c681f4e0fb6.mp3",46.2651,0.986],"BATH":["assets/52c5d5ee9c12996de88.mp3",342.9878,1.43],"SUPPER":["assets/359421fb47974f312d4.mp3",123.35,0.984],"PINES":["assets/1100af39c81f7075902.mp3",97.7977,1.044],"HARVEST":["assets/b947da97caa141655f1.mp3",100.5453,1.266],"STAR":["assets/bf7e69cd2ef6249b46a.mp3",139.5,1.43],"Rain":["assets/0592a0d4604c317063f.mp3",83.0,1.0],"River":["assets/d31d45d1dec35ec98ac.mp3",71.0,1.0],"Fire":["assets/139a96f439e3bddbc5c.mp3",59.0,1.0],"MIST":["assets/bc9218986797f8cfba5.mp3",134.4522,1.43],"TIDE":["assets/05db765b591ee55c742.mp3",102.5086,0.985],"BROOK":["assets/ef30f2e66784b938d02.mp3",70.2,0.984],"GLOW":["assets/72b38ab0f3d22ea2f31.mp3",122.55,1.362],"DROPS":["assets/7e6661a85f1e1350608.mp3",109.25,1.424],"Sea":["assets/c6bbc932354fd6583b8.mp3",103.0,1.0],"Drip":["assets/d903083774a94b4be81.mp3",118.6706,1.0]};
;
const STAR_EDITION={"build":"web","native":{"111":"天凌-互动立绘.html","112":"白小泽-互动立绘.html","115":"凯洛尔-互动立绘.html","120":"死神-互动立绘.html","122":"萨提尔-互动立绘.html","125":"幸央-互动立绘.html","201":"农夫-互动立绘.html","202":"欧卡涅-互动立绘.html","42":"摩摩奇-互动立绘.html","44":"诺本-互动立绘.html","50":"火焰领主-互动立绘.html","63":"龙崎-互动立绘.html","68":"岚崖-互动立绘.html","85":"虎彻-互动立绘.html","88":"柯鲁-互动立绘.html","92":"莱恩索尔-互动立绘.html","97":"戮路库-猎阳-互动立绘_副本.html","98":"寒冰领主-互动立绘.html","model":"戮路库-猎阳.html","pair":"摸头互动-柯鲁与戮路库.html","sun":"戮路库-猎阳-互动立绘.html"},"rev":{"111":"b640913a285f6a62","112":"31d8b9214467f78a","115":"02ad0fdd61b3b4e6","120":"63178223ef3f1ba6","122":"7dc29a46f837143c","125":"b8c462eaf09b4d81","201":"463034906a06f2be","202":"5cdecefb8d4e1fdd","42":"4f85c1d8004a62f4","44":"c5db2c22fd110731","50":"88157008e43d1ebd","63":"11eae2fae4c99d80","68":"f6d5dc0c240ae3c8","85":"06c32213cddf5937","88":"d80060de8d06e9f1","92":"e1ae4e9d2c6ab012","97":"9710a1306b614e43","98":"dbb5f460db43bfe2","model":"d4c64ab6e12ed72c","pair":"0ef14b09e814058f","sun":"bdb6ee72eb5e5eb8"},"heads":{"f1":0,"f2":1,"f3":2,"f4":3,"f5":4,"f6":5,"f7":6,"f8":7,"f9":8,"f10":9,"f11":10,"f12":11,"f13":12,"f14":13,"f15":14,"f16":15,"f17":16,"f18":17,"f19":18,"f20":19,"f21":20,"f22":21,"f23":22,"f24":23,"f25":24,"f26":25,"f27":26,"f28":27,"f29":28,"f30":29,"f31":30,"f32":31,"f33":32,"f34":33,"f35":34,"f36":35,"f37":36,"f38":37,"f39":38,"f40":39,"f41":40,"f42":41,"f43":42,"f44":43,"f45":44,"f46":45,"f47":46,"f48":47,"f49":48,"f50":49,"f51":50,"f52":51,"f53":52,"f54":53,"f55":54,"f56":55,"f57":56,"f58":57,"f59":58,"f60":59,"f61":60,"f62":61,"f63":62,"f64":63,"f65":64,"f66":65,"f67":66,"f68":67,"f69":68,"f70":69,"f71":70,"f72":71,"f73":72,"f74":73,"f75":74,"f76":75,"f77":76,"f78":77,"f79":78,"f80":79,"f81":80,"f82":81,"f83":82,"f84":83,"f85":84,"f86":85,"f87":86,"f88":87,"f89":88,"f90":89,"f91":90,"f94":91,"f95":92},"salts":[{"n":35,"label":"荒域桃香","for":"边境之民","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABTklEQVRIie2VPU7DQBCFfRlKTuCSE7jkFjkFTTgB4gQpaZI6VGmc0iUcIKJ3NWhW+0Uvk3FioVAgUTx5La/fN39eN2bW/Kaaf4DdokRd21qmm/Sga1vrFxs7vH0U+Xr98Fo0Bzor8n6xseHpvQiQa9x9ncj3RchFY4/SX4qKMMzJahKgxp8v+6OGaujKYLFsKQBjIvIrANZAfK2ZKPwiwDdRT8zHCqPBrLVEQP0as0gnhYjVHEPNLmYKZBKgGzEYE0NtrgaUZTEJ0DHsa3YKjPeUif6cARhJmgXkILXPMoqA2OwjYHX/bNvHVZHChvoCBlmTdari93AyRcu7rsg3OIhZB6ijqiXV78P3usckwDd4Nr6OGSlAA6CxBJgCtFRs9jUiK4XyDFPuz8Y0Oy7IZl2N1FChKEZ+9TSNx/BSgFmGPzqu5/x0rv18/v5P/xsEXX/SvBMGbgAAAABJRU5ErkJggg==","ids":[31,91,78,67,95,16]},{"n":36,"label":"浪者迷迭香","for":"流浪者","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABF0lEQVRIieWVMQrCQBBFcyuLvYOSG9il08bCSsEDWAmprARByAWEdKksLcRGMKCNjZ2VwspfMmGyJDqJm8rik2GT+W8zmcl6WmuvTXn/A/CV0lxOAb5SerXd6ePtboRYChEDhtOlMYYQOwf0OgNjDCF2Dpj0FwU5B0TzWCfrvbk6A1DHhONNDoAACLozUUfVMo6yGOtUqm+gUnMkkWlimZ/iq4kB4SKQCEAGvO5kfkkf+Ro99+nDVwIoKcxAMOYCjJepFoBemRIJBOPz61kw5s/VBmCgSGSajg6Fe40B3DxgO0W5KLY3IAYgmXdHUAHgEDGAz0EZiAPsWWg8yQED8Q6TTLP4X+RnIJL04BEBtAVyfqL9otYBb7HFRCqY2eolAAAAAElFTkSuQmCC","ids":[115,49,85,103,89,27,44,28,35,36,113,106,74,55,77]},{"n":37,"label":"皇柠香浴盐","for":"战争俘虏","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABBElEQVRIie2UvQ2DMBCF2ctTMAIbpEvHDNQpmIABUrlFacgANEyQPtVFD+lFF4PPJglFpCA9YX7ufXfnn0JEij1V/AHyMy0qnROtrwJK5+RYVdJ7PwvjXEh25r33wgvj3EqyMu/a9gmYxnEeN3WdVYlpTmOYwlC3CN8gvLcgyZ7zIgSiOWVVEs0cgun9cnuBsAr+MxzOZiWrALYFgaH5dLouIBxnA5h9mDXNcdfzYy1dc9UQQpDOGM98h5jYqloAuFqYWaeqCdsFQ5pTmwAawom0lKwgnAMNSYE2TTIDciHWXohuNAb2Qbu03tpo4SHXKJA21j3ffFSsgcqIUvFJwKfaHfAAbPWOm+PYkj4AAAAASUVORK5CYII=","ids":[92,108,73,26,104,19,12,82,23]},{"n":38,"label":"幻梦香薰","for":"异教徒","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABTElEQVRIic2VMW6DMBiFuUaVM3ACxp4gY3MK5hwgU4ccIFJVZWPs0q5tpyytlIUxWybULUMmR8/KQw8XbBNACtKTLNu87/9//4bEGJNMqeQuAPMsM6pRAfMsM5+L1OxfciuM+0CizE+/rzUA4z4Qr3n1dqijPx23VswCazEQL6BcfVujr6fCmkIYYw5rNwF4kEX6bM3eHzfmvPurRSDWodDBt5YF0alJcYVxbj1bWXHel82/kmhUy4dlA0JjCGtutm2QBsDdxDkX0LUvCEC9NQOmz/JQnNMM8K4XoBCa8zx+8o+GMAdxb5d5K4D1hDm7xoWwfQlh1tFtCgCfs7SnSksX3aaaBUzw0IyGiFjPwxd9503WW1xJKSgFhG5zJ4DdUnkAoeiD3yKYuQCa+zonCqClKlsAgz/XmkXpAGKjDwIUohrtj6aQyf7JQ3UBIthU6NE4DhUAAAAASUVORK5CYII=","ids":[69,93,30,51,52,99,54,39,37,62,96]},{"n":39,"label":"山野甘菊","for":"半兽人","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABcElEQVRIibWVMU4DMRBF9zTbIHEAUtEgWkSL0lDT5QwuIlHkAjSpuAHQUGxNS0mZMkpD7ehb/tFfr3fGRKIY2WuP/5sZ2+suxtj9p3XW5N1iEf8qiDW6znRcrS9Hzi3i71+3ybjOdH55uz4LoOvM6OHcmgXXQPzhqW8DwFkhFogZlwGZEW1er04QCzQXfRXASS7aZEgN5EU/AWByeL44OTHaEqRinJ/bq4n47247gsQ8F5Z9GodREIaSsG0GHD4eR1mEZZ/G4s99MnxD0BOvAiCgWYQsjjGYAihOMzMgZP+5SkJoNSsaYADoHhDWBIAgxGHoszQEcA9qp62WxQTAzQQAfbSsPcfKA8ATZgIYPSL+3t6kvsKYEQFanvLouoASEjKIrZaNN9jNQCEQh1FcMyk3nOVB626y3t7ycgWBIHqI49sqj/mzK0/VUCmX1t+9aB5kyBdPjeWx3gwXECvvrB5P70FqAsxBW167swGEeD5HNtz2M171ZtoAAAAASUVORK5CYII=","ids":[68,118,88,120,111,97,58,75,84,42,24,18,72]}],"faces":"heads.webp?v=academy-414","wrap":"<style>\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton{all:unset;display:inline-flex;box-sizing:border-box;justify-content:center;align-items:center;min-height:40px;min-width:40px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\nbutton:focus-visible{outline:2px solid #ffe3a8;outline-offset:-3px}\narticle{position:absolute;inset:0;isolation:isolate;overflow:hidden;background:#111d23}\n#viewport{position:absolute;inset:max(env(safe-area-inset-top),var(--outer-top,0px)) max(env(safe-area-inset-right),var(--outer-right,0px)) max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) max(env(safe-area-inset-left),var(--outer-left,0px));overflow:hidden}\niframe{position:absolute;inset:0;height:100%;width:100%;border:0;display:block;outline:0;background:#142323}\n#from{position:absolute;z-index:3;top:50%;left:0;transform:translateY(-50%);height:56px;width:44px;border-radius:0 28px 28px 0;justify-content:flex-start;opacity:.96;transition:opacity .25s}\n#from svg{display:block;width:29px;height:44px;padding:11px 5px 11px 3px;border:1px solid #f7e2b547;border-left:0;border-radius:0 22px 22px 0;background:#14272cc4;box-shadow:0 2px 10px #0916192b;stroke:#fff3d5;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#waiting[hidden]~#from{opacity:.33;transition:opacity .62s 1.85s}\n#waiting[hidden]~#from:is(:active,:focus-visible){opacity:1;transition:opacity .12s}\n@media(hover:hover){#waiting[hidden]~#from:hover{opacity:1;transition:opacity .12s}}\n#waiting{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;flex-direction:column;text-align:center;background:radial-gradient(ellipse 45% 85% at 50% 38%,#344f54,#0c1e2c),#142b3a;font:14px/1.75 system-ui;color:#e6e0d2;z-index:2}\n#crest{box-shadow:0 9px 30px #071a286c,0 0 0 5px #f2d49b12;border:1px solid #e9c17cca;border-radius:50%;background:#304c58;overflow:hidden;margin-bottom:16px}\n.folioFace{position:relative;display:block;width:96px;height:96px;background-size:1000% 1000%}\n#waitingName{font:600 25px/1.5 \"Songti SC\",serif;letter-spacing:.1em;margin-bottom:6px;color:#fbdfab}\n#hint{opacity:.85;font-size:13px;max-width:calc(100% - 94px)}\n#retry{margin-top:11px;padding:0 16px;border:1px solid #efdbad6b;border-radius:24px}\n#sweep{margin-top:21px;width:120px;height:2px;overflow:hidden;border-radius:4px;background:#d8e2d11f}\n#sweep:after{display:block;width:72px;height:100%;content:\"\";background:linear-gradient(90deg,transparent,#f5d692,transparent);animation:travelling 1.5s ease-in-out infinite alternate}\n@keyframes travelling{0%{transform:translateX(-40%)}100%{transform:translateX(117%)}}\n@media(max-height:350px){.folioFace{height:64px;width:64px}#crest{margin-bottom:8px}#sweep{margin-top:10px}}\n@media(prefers-reduced-motion:reduce){#sweep:after{animation:none;margin:auto}#from{transition:none!important}}\n</style>\n<article><div id=\"viewport\"><div id=\"waiting\" role=\"status\" aria-live=\"polite\"><div id=\"crest\" aria-hidden=\"true\"></div><b id=\"waitingName\"></b><span id=\"hint\"></span><span id=\"sweep\"></span><button id=\"retry\" hidden>重试</button></div><button id=\"from\" aria-label=\"返回上一页\" title=\"返回上一页\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m15 5-7 7 7 7\"/></svg></button></div></article>\n"};
;
const STAR_BOOK={"width":2048,"height":2800,"tex":{"f43":[3,3,192,384],"f1":[201,3,96,384],"f2":[303,3,96,384],"f3":[405,3,96,384],"f4":[507,3,96,384],"f5":[609,3,96,384],"f6":[711,3,96,384],"f7":[813,3,96,384],"f8":[915,3,96,384],"f9":[1017,3,96,384],"f10":[1119,3,96,384],"f11":[1221,3,96,384],"f12":[1323,3,96,384],"f13":[1425,3,96,384],"f14":[1527,3,96,384],"f15":[1629,3,96,384],"f16":[1731,3,96,384],"f17":[1833,3,96,384],"f18":[1935,3,96,384],"f19":[3,393,96,384],"f20":[105,393,96,384],"f21":[207,393,96,384],"f22":[309,393,96,384],"f23":[411,393,96,384],"f24":[513,393,96,384],"f25":[615,393,96,384],"f26":[717,393,96,384],"f27":[819,393,96,384],"f28":[921,393,96,384],"f29":[1023,393,96,384],"f30":[1125,393,96,384],"f31":[1227,393,96,384],"f32":[1329,393,96,384],"f33":[1431,393,96,384],"f34":[1533,393,96,384],"f35":[1635,393,96,384],"f36":[1737,393,96,384],"f37":[1839,393,96,384],"f38":[1941,393,96,384],"f39":[3,783,96,384],"f40":[105,783,96,384],"f41":[207,783,96,384],"f42":[309,783,96,384],"f44":[411,783,96,384],"f45":[513,783,96,384],"f46":[615,783,96,384],"f47":[717,783,96,384],"f48":[819,783,96,384],"f49":[921,783,96,384],"f50":[1023,783,96,384],"f51":[1125,783,96,384],"f52":[1227,783,96,384],"f53":[1329,783,96,384],"f54":[1431,783,96,384],"f55":[1533,783,96,384],"f56":[1635,783,96,384],"f57":[1737,783,96,384],"f58":[1839,783,96,384],"f59":[1941,783,96,384],"f60":[3,1173,96,384],"f61":[105,1173,96,384],"f62":[207,1173,96,384],"f63":[309,1173,96,384],"f64":[411,1173,96,384],"f65":[513,1173,96,384],"f66":[615,1173,96,384],"f67":[717,1173,96,384],"f68":[819,1173,96,384],"f69":[921,1173,96,384],"f70":[1023,1173,96,384],"f71":[1125,1173,96,384],"f72":[1227,1173,96,384],"f73":[1329,1173,96,384],"f74":[1431,1173,96,384],"f75":[1533,1173,96,384],"f76":[1635,1173,96,384],"f77":[1737,1173,96,384],"f78":[1839,1173,96,384],"f79":[1941,1173,96,384],"f80":[3,1563,96,384],"f81":[105,1563,96,384],"f82":[207,1563,96,384],"f83":[309,1563,96,384],"f84":[411,1563,96,384],"f85":[513,1563,96,384],"f86":[615,1563,96,384],"f87":[717,1563,96,384],"f88":[819,1563,96,384],"f89":[921,1563,96,384],"f90":[1023,1563,96,384],"f91":[1125,1563,96,384],"f92":[1227,1563,96,384],"f93":[1329,1563,96,384],"f94":[1431,1563,96,384],"f95":[1533,1563,96,384],"meadow":[1635,1563,192,192],"large":[1833,1563,160,192],"pine":[3,1953,96,192],"oak":[105,1953,160,160],"slim":[271,1953,96,160],"round":[373,1953,96,128],"poplar":[475,1953,32,128],"short":[513,1953,96,96],"orb":[615,1953,96,96],"aos":[717,1953,96,96],"haze":[819,1953,96,96],"elm":[921,1953,64,64],"window2":[991,1953,64,64],"shelf":[1061,1953,32,64],"rock":[1099,1953,32,32],"stone":[1137,1953,32,32],"flowers":[1175,1953,32,32],"blue":[1213,1953,32,32],"shrub":[1251,1953,32,32],"fern0":[1289,1953,32,32],"fern1":[1327,1953,32,32],"leaf":[1365,1953,32,32],"cherry":[1403,1953,32,32],"blossom":[1441,1953,32,32],"lichen":[1479,1953,32,32],"pebble":[1517,1953,32,32],"weed":[1555,1953,32,32],"dirt":[1593,1953,32,32],"boards":[1631,1953,32,32],"logs":[1669,1953,32,32],"cliff":[1707,1953,32,32],"bank":[1745,1953,32,32],"grass":[1783,1953,32,32],"whitebell":[1821,1953,32,32],"peach":[1859,1953,32,32],"stem":[1897,1953,32,32],"scrub":[1935,1953,32,32],"slab":[1973,1953,32,32],"rocky":[2011,1953,32,32],"firepit":[3,2151,32,32],"stack":[41,2151,32,32],"cut":[79,2151,32,32],"lotus":[117,2151,32,32],"stump":[155,2151,32,32],"wall":[193,2151,32,32],"cap":[231,2151,32,32],"tile":[269,2151,32,32],"eave":[307,2151,32,32],"timber":[345,2151,32,32],"clay":[383,2151,32,32],"straw":[421,2151,32,32],"hatch":[459,2151,32,32],"drape":[497,2151,32,32],"sill":[535,2151,32,32],"jar":[573,2151,32,32],"bucket":[611,2151,32,32],"ring":[649,2151,32,32],"flags":[687,2151,32,32],"pail":[725,2151,32,32],"openbin":[763,2151,32,32],"boxfull":[801,2151,32,32],"keg":[839,2151,32,32],"barrel":[877,2151,32,32],"daffodil":[915,2151,32,32],"fungus":[953,2151,32,32],"bud":[991,2151,32,32],"vase":[1029,2151,32,32],"box":[1067,2151,32,32],"basket":[1105,2151,32,32],"wood":[1143,2151,32,32],"plank":[1181,2151,32,32],"case":[1219,2151,32,32],"sack":[1257,2151,32,32],"pumpkin":[1295,2151,32,32],"berry":[1333,2151,32,32],"boulder":[1371,2151,32,32],"trail":[1409,2151,32,32],"small":[1447,2151,32,32],"corn":[1485,2151,32,32],"baby":[1523,2151,32,32],"redbud":[1561,2151,32,32],"paper":[1599,2151,24,32],"chair":[1629,2151,17,17],"daisy":[1652,2151,16,16],"heart":[1674,2151,13,12],"tea":[1693,2151,12,12],"white":[1711,2151,8,8],"onyx":[8,2200,128,128],"chalk":[152,2200,128,128],"seaMarble":[296,2200,128,128],"tessera":[440,2200,128,128],"rosette":[584,2200,128,128],"ribbon":[728,2200,128,128],"poolTile":[872,2200,128,128],"nightInlay":[1016,2200,128,128],"woven":[1160,2200,128,128],"a_a0_pattern":[5,2341,320,192],"a_cross":[335,2341,160,160],"a_a0_crop":[505,2341,192,128],"a_column":[707,2341,32,128],"a_a0_carpet":[749,2341,256,96],"a_frame":[1015,2341,32,96],"a_cabinet":[1057,2341,32,96],"a_knight":[1099,2341,32,96],"a_guard":[1141,2341,32,96],"a_b_pale":[1183,2341,32,96],"a_w_pillar":[1225,2341,32,96],"a_w_silver":[1267,2341,32,96],"a_sofa":[1309,2341,128,64],"a_rug":[1447,2341,96,64],"a_matroom":[1553,2341,96,64],"a_top":[1659,2341,96,64],"a_bond":[1765,2341,64,64],"a_stone":[1839,2341,64,64],"a_rugmed":[1913,2341,64,64],"a_hide":[5,2543,64,64],"a_writing":[79,2543,64,64],"a_desk":[153,2543,64,64],"a_book":[227,2543,64,64],"a_china":[301,2543,64,64],"a_quilt":[375,2543,64,64],"a_fireside":[449,2543,64,64],"a_grain":[523,2543,64,64],"a_cloth":[597,2543,64,64],"a_b_towel":[671,2543,64,64],"a_w_mural":[745,2543,64,64],"a_w_lion":[819,2543,64,64],"a_w_whitehide":[893,2543,64,64],"a_w_hood":[967,2543,64,64],"a_w_forge":[1041,2543,64,64],"a_w_cloth":[1115,2543,64,64],"a_w_pine":[1189,2543,64,64],"a_w_stand":[1263,2543,64,64],"a_w_stand2":[1337,2543,64,64],"a_chair":[1411,2543,32,64],"a_chair2":[1453,2543,32,64],"a_bottles":[1495,2543,32,64],"a_silver":[1537,2543,32,64],"a_planter":[1579,2543,32,64],"a_bloom":[1621,2543,32,64],"a_lamp":[1663,2543,32,64],"a_window":[1705,2543,32,64],"a_sash":[1747,2543,32,64],"a_arch":[1789,2543,32,64],"a_cell":[1831,2543,32,64],"a_bed":[1873,2543,32,64],"a_blue":[1915,2543,32,64],"a_fruit":[1957,2543,32,64],"a_bread":[1999,2543,32,64],"a_b_tall":[5,2617,32,64],"a_b_drape":[47,2617,32,64],"a_b_post":[89,2617,32,64],"a_b_bird":[131,2617,32,64],"a_b_locker":[173,2617,32,64],"a_b_locker2":[215,2617,32,64],"a_w_brass":[257,2617,32,64],"a_w_flag":[299,2617,32,64],"a_w_drape":[341,2617,32,64],"a_w_crown":[383,2617,32,64],"a_w_shade":[425,2617,32,64],"a_w_curtainL":[467,2617,32,64],"a_w_curtainR":[509,2617,32,64],"a_w_ash":[551,2617,32,64],"a_w_plate":[593,2617,32,64],"a_w_plan":[635,2617,32,64],"a_w_arm":[677,2617,32,64],"a_w_cabinet":[719,2617,32,64],"a_w_scroll":[761,2617,32,64],"a_w_scrollR":[803,2617,32,64],"a_w_tree":[845,2617,32,64],"a_w_flame":[887,2617,32,64],"a_w_smith":[929,2617,32,48],"a_w_farmer":[971,2617,32,48],"a_w_chief":[1013,2617,32,48],"a_w_host":[1055,2617,32,48],"a_w_rack":[1097,2617,160,32],"a_a0_small":[1267,2617,128,32],"a_runner":[1405,2617,96,32],"a_b_banister":[1511,2617,96,32],"a_produce":[1617,2617,64,32],"a_b_border":[1691,2617,64,32],"a_b_threshold":[1765,2617,64,32],"a_b_pic":[1839,2617,64,32],"a_w_anvil":[1913,2617,64,32],"a_w_chest":[5,2691,64,32],"a_w_bench":[79,2691,64,32],"a_w_fruit":[153,2691,64,32],"a_flag":[227,2691,32,32],"a_tan":[269,2691,32,32],"a_mat":[311,2691,32,32],"a_wall":[353,2691,32,32],"a_lip":[395,2691,32,32],"a_foot":[437,2691,32,32],"a_plank":[479,2691,32,32],"a_bench":[521,2691,32,32],"a_step":[563,2691,32,32],"a_straw":[605,2691,32,32],"a_seat":[647,2691,32,32],"a_vase":[689,2691,32,32],"a_daisy":[731,2691,32,32],"a_pitcher":[773,2691,32,32],"a_round":[815,2691,32,32],"a_pot":[857,2691,32,32],"a_sack":[899,2691,32,32],"a_barrel":[941,2691,32,32],"a_keg":[983,2691,32,32],"a_pail":[1025,2691,32,32],"a_bucket":[1067,2691,32,32],"a_linen":[1109,2691,32,32],"a_jar":[1151,2691,32,32],"a_box":[1193,2691,32,32],"a_meal":[1235,2691,32,32],"a_rack":[1277,2691,32,32],"a_stool":[1319,2691,32,32],"a_cask":[1361,2691,32,32],"a_b_white":[1403,2691,32,32],"a_b_pooldeck":[1445,2691,32,32],"a_b_cold":[1487,2691,32,32],"a_b_coldTop":[1529,2691,32,32],"a_b_coldFoot":[1571,2691,32,32],"a_b_aqua":[1613,2691,32,32],"a_b_tile":[1655,2691,32,32],"a_b_bridge":[1697,2691,32,32],"a_b_water":[1739,2691,32,32],"a_b_channel":[1781,2691,32,32],"a_b_bottle":[1823,2691,32,32],"a_b_bluebottle":[1865,2691,32,32],"a_b_salts":[1907,2691,32,32],"a_b_jars":[1949,2691,32,32],"a_b_tub":[1991,2691,32,32],"a_b_bathseat":[5,2733,32,32],"a_b_basket":[47,2733,32,32],"a_b_petal":[89,2733,32,32],"a_w_damask":[131,2733,32,32],"a_w_sconce":[173,2733,32,32],"a_w_roses":[215,2733,32,32],"a_w_pool":[257,2733,32,32],"a_w_wall":[299,2733,32,32],"a_w_lip":[341,2733,32,32],"a_w_base":[383,2733,32,32],"a_w_crate":[425,2733,32,32],"a_w_sack":[467,2733,32,32],"a_w_ingot":[509,2733,32,32],"a_w_box":[551,2733,32,32],"a_w_posts":[593,2733,32,32],"a_w_logs":[635,2733,32,32],"a_w_hammer":[677,2733,32,32],"a_w_log":[719,2733,32,32],"a_w_spigot":[761,2733,32,32],"a_w_rug":[803,2733,32,32],"a_w_boards":[845,2733,32,32],"a_w_beam":[887,2733,32,32],"a_w_timber":[929,2733,32,32],"a_w_brick":[971,2733,32,32],"a_w_mat":[1013,2733,32,32],"a_w_grass":[1055,2733,32,32],"a_w_dirt":[1097,2733,32,32],"a_w_dirt2":[1139,2733,32,32],"a_w_fence":[1181,2733,32,32],"a_w_wood":[1223,2733,32,32],"a_w_stone":[1265,2733,32,32],"a_w_seed":[1307,2733,32,32],"a_w_pole":[1349,2733,32,32],"a_w_pot":[1391,2733,32,32],"a_w_sprout":[1433,2733,32,32],"a_w_lettuce":[1475,2733,32,32],"a_w_beans":[1517,2733,32,32],"a_w_onion":[1559,2733,32,32],"a_w_herb":[1601,2733,32,32],"a_w_hay":[1643,2733,32,32],"a_w_cart":[1685,2733,32,32],"a_w_grass2":[1727,2733,32,32],"a_w_animalA":[1769,2733,32,32],"a_w_animalB":[1811,2733,32,32],"a_w_animalC":[1853,2733,32,32],"a_counter":[1895,2733,32,21],"a_grainwood":[1937,2733,32,20],"a_cover":[1979,2733,26,20],"a_linenTop":[2015,2733,24,17],"a_fabric":[5,2775,32,16],"a_sheet":[47,2775,26,16],"a_peg":[83,2775,26,16],"a_stepedge":[119,2775,32,14],"a_navy":[161,2775,24,14],"a_grainrim":[195,2775,32,11],"a_leather":[237,2775,32,11],"a_poolEdge":[279,2775,16,7],"homePhoto0":[1312,2204,168,112],"homePhoto1":[1492,2204,168,112],"homePhoto2":[1672,2204,168,112],"homePhoto3":[1852,2204,168,112]},"roster":[{"id":68,"name":"岚崖","job":"游侠","default":"grove","looks":{"plain":{"key":"f1","name":"岚崖","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"grove":{"key":"f2","name":"岚崖-森栖","feet":[1,3,1,1,3,1,3,1,3,4,2,4,4,2,4,4,2,4,3,1,3,1,3,1]}}},{"id":118,"name":"亚雷","job":"圣骑士","default":"main","looks":{"main":{"key":"f3","name":"亚雷-祈愿","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":114,"name":"尼德霍格","job":"咏唱者","default":"main","looks":{"main":{"key":"f4","name":"尼德霍格","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":115,"name":"凯洛尔","job":"剑帝","default":"emperor","looks":{"plain":{"key":"f5","name":"凯洛尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"emperor":{"key":"f6","name":"凯洛尔-幻帝","feet":[1,2,1,1,2,1,2,1,1,2,1,2,2,1,2,2,1,2,1,1,1,1,2,1]}}},{"id":88,"name":"柯鲁","job":"盗贼","default":"plain","looks":{"plain":{"key":"f7","name":"柯鲁","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"river":{"key":"f8","name":"柯鲁-逐流","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":120,"name":"死神","job":"杀手","default":"plain","looks":{"plain":{"key":"f9","name":"死神","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":123,"name":"鬼雀","job":"盗贼","default":"main","looks":{"main":{"key":"f10","name":"鬼雀","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":31,"name":"雪鹰","job":"长枪斗士","default":"main","looks":{"main":{"key":"f11","name":"雪鹰-沐夏","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":111,"name":"天凌","job":"杀手","default":"swim","looks":{"plain":{"key":"f12","name":"天凌","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"swim":{"key":"f13","name":"天凌-畅游","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"snow":{"key":"f14","name":"天凌-踏雪","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":97,"name":"戮路库","job":"拳斗士","default":"sun","looks":{"sun":{"key":"f15","name":"戮路库-猎阳","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"plain":{"key":"f16","name":"戮路库","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":98,"name":"寒冰领主","job":"破坏者","default":"frost","looks":{"plain":{"key":"f17","name":"寒冰领主","feet":[0,1,0,0,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"ark":{"key":"f18","name":"寒冰领主-方舟","feet":[0,1,0,0,1,0,2,1,2,1,1,1,1,1,1,1,1,1,2,1,2,0,1,0]},"cycle":{"key":"f19","name":"寒冰领主-更迭","feet":[1,2,1,1,2,1,2,1,2,1,1,1,1,1,1,1,1,1,2,1,2,1,2,1]},"frost":{"key":"f20","name":"寒冰领主-遗霜","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":50,"name":"火焰领主","job":"黑炎魔龙","default":"prism","looks":{"plain":{"key":"f21","name":"火焰领主","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,0,2,0,1,0]},"dawn":{"key":"f22","name":"火焰领主-破晓","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0]},"prism":{"key":"f23","name":"火焰领主-逝彩","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":126,"name":"鹰翼","job":"双剑士","default":"main","looks":{"main":{"key":"f24","name":"鹰翼","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":25,"name":"优利","job":"守护者","default":"main","looks":{"main":{"key":"f25","name":"优利-游羽","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":92,"name":"莱恩索尔","job":"巨剑士","default":"grace","looks":{"plain":{"key":"f26","name":"莱恩索尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"grace":{"key":"f27","name":"莱恩索尔-倾姿","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":58,"name":"雷多","job":"巨剑士","default":"main","looks":{"main":{"key":"f28","name":"雷多-纨绔","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":75,"name":"驱契","job":"游侠","default":"main","looks":{"main":{"key":"f29","name":"驱契","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":49,"name":"武轩","job":"武道家","default":"main","looks":{"main":{"key":"f30","name":"武轩-芽吹","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":108,"name":"托卡","job":"守护者","default":"main","looks":{"main":{"key":"f31","name":"托卡","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":63,"name":"龙崎","job":"双剑士","default":"royal","looks":{"plain":{"key":"f32","name":"龙崎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"royal":{"key":"f33","name":"龙崎-御行","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":84,"name":"自恧","job":"杀手","default":"main","looks":{"main":{"key":"f34","name":"自恧-浊夜","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":85,"name":"虎彻","job":"剑斗士","default":"grand","looks":{"plain":{"key":"f35","name":"虎彻","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"grand":{"key":"f36","name":"虎彻-华章","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":80,"name":"斐迪南","job":"剑斗士","default":"main","looks":{"main":{"key":"f37","name":"斐迪南","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":91,"name":"狄拉克","job":"守护者","default":"main","looks":{"main":{"key":"f38","name":"狄拉克","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":73,"name":"拉结尔","job":"圣骑士","default":"main","looks":{"main":{"key":"f39","name":"拉结尔-沧霁","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":121,"name":"爱臣","job":"圣骑士","default":"main","looks":{"main":{"key":"f40","name":"爱臣","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":105,"name":"浮生","job":"武士","default":"main","looks":{"main":{"key":"f41","name":"浮生-浪际","feet":[0,1,0,0,1,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,0,1,0]}}},{"id":69,"name":"巴迪亚","job":"杀手","default":"main","looks":{"main":{"key":"f42","name":"巴迪亚","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":122,"name":"萨提尔","job":"弯刀手","default":"plain","looks":{"plain":{"key":"f43","name":"萨提尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":93,"name":"蜡炬","job":"破坏者","default":"main","looks":{"main":{"key":"f44","name":"蜡炬","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":103,"name":"阿海","job":"弯刀手","default":"main","looks":{"main":{"key":"f45","name":"阿海-欢渡","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":89,"name":"飞流","job":"盗贼","default":"main","looks":{"main":{"key":"f46","name":"飞流","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":125,"name":"幸央","job":"狂战士","default":"plain","looks":{"plain":{"key":"f47","name":"幸央","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":27,"name":"隐鳞王","job":"游侠","default":"main","looks":{"main":{"key":"f48","name":"隐鳞王-溯汐","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":112,"name":"白小泽","job":"长枪斗士","default":"plain","looks":{"plain":{"key":"f49","name":"白小泽","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"spirit":{"key":"f50","name":"白小泽-灵依","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":26,"name":"泰赫","job":"剑斗士","default":"main","looks":{"main":{"key":"f51","name":"泰赫-从戎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":30,"name":"巴依布","job":"盗贼","default":"main","looks":{"main":{"key":"f52","name":"巴依布","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":42,"name":"摩摩奇","job":"武道家","default":"seal","looks":{"plain":{"key":"f53","name":"摩摩奇","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"seal":{"key":"f54","name":"摩摩奇-迦印","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":51,"name":"沙银","job":"杀手","default":"main","looks":{"main":{"key":"f55","name":"沙银","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":52,"name":"苍岚","job":"双剑士","default":"main","looks":{"main":{"key":"f56","name":"苍岚","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":44,"name":"诺本","job":"拳斗士","default":"plain","looks":{"plain":{"key":"f57","name":"诺本","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":24,"name":"尼奇","job":"狂战士","default":"main","looks":{"main":{"key":"f58","name":"尼奇-燎烈","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":104,"name":"烈德","job":"狂战士","default":"main","looks":{"main":{"key":"f59","name":"烈德-耀光","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":99,"name":"黑兔","job":"咏唱者","default":"main","looks":{"main":{"key":"f60","name":"黑兔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":102,"name":"琉歌","job":"咏唱者","default":"main","looks":{"main":{"key":"f61","name":"琉歌","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":78,"name":"罗奎耳","job":"咏唱者","default":"main","looks":{"main":{"key":"f62","name":"罗奎耳","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":54,"name":"东","job":"长枪斗士","default":"main","looks":{"main":{"key":"f63","name":"东-南风","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":67,"name":"阿刻","job":"杀手","default":"main","looks":{"main":{"key":"f64","name":"阿刻","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":39,"name":"巴洛斯特","job":"拳斗士","default":"main","looks":{"main":{"key":"f65","name":"巴洛斯特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":37,"name":"斯卡雷特","job":"咏唱者","default":"main","looks":{"main":{"key":"f66","name":"斯卡雷特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":18,"name":"迷鼠","job":"游侠","default":"main","looks":{"main":{"key":"f67","name":"迷鼠","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":28,"name":"洛兹","job":"拳斗士","default":"main","looks":{"main":{"key":"f68","name":"洛兹","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":35,"name":"夏天狼","job":"双剑士","default":"main","looks":{"main":{"key":"f69","name":"夏天狼","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":19,"name":"萨岚","job":"拳斗士","default":"main","looks":{"main":{"key":"f70","name":"萨岚-黑兽","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":90,"name":"埃尔冯斯","job":"破坏者","default":"main","looks":{"main":{"key":"f71","name":"埃尔冯斯","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":12,"name":"布雷克","job":"剑斗士","default":"main","looks":{"main":{"key":"f72","name":"布雷克-待夜","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":72,"name":"托雷伽斯","job":"拳斗士","default":"main","looks":{"main":{"key":"f73","name":"托雷伽斯-枫语","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":36,"name":"林水杉","job":"拳斗士","default":"main","looks":{"main":{"key":"f74","name":"林水杉-华浪","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":62,"name":"夜澄枫","job":"杀手","default":"main","looks":{"main":{"key":"f75","name":"夜澄枫","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":82,"name":"西泽尔","job":"双剑士","default":"main","looks":{"main":{"key":"f76","name":"西泽尔","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":95,"name":"象牙","job":"武道家","default":"main","looks":{"main":{"key":"f77","name":"象牙","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":96,"name":"安东尼","job":"双剑士","default":"main","looks":{"main":{"key":"f78","name":"安东尼-翠翎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":113,"name":"卡斯托尔","job":"巨剑士","default":"main","looks":{"main":{"key":"f79","name":"卡斯托尔-白皇","feet":[0,1,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":119,"name":"波吕克斯","job":"弯刀手","default":"main","looks":{"main":{"key":"f80","name":"波吕克斯-裂闪","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":65,"name":"净流","job":"游侠","default":"main","looks":{"main":{"key":"f81","name":"净流","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":16,"name":"岩鹫","job":"拳斗士","default":"main","looks":{"main":{"key":"f82","name":"岩鹫-赤砂","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":106,"name":"库洛希","job":"双剑士","default":"main","looks":{"main":{"key":"f83","name":"库洛希","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":74,"name":"布渝","job":"弯刀手","default":"main","looks":{"main":{"key":"f84","name":"布渝","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":43,"name":"穆","job":"盗贼","default":"main","looks":{"main":{"key":"f85","name":"穆","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":55,"name":"狱尊","job":"巨剑士","default":"main","looks":{"main":{"key":"f86","name":"狱尊-豪脉","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":48,"name":"奎鲁特","job":"剑斗士","default":"main","looks":{"main":{"key":"f87","name":"奎鲁特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":77,"name":"炎一郎","job":"巨剑士","default":"main","looks":{"main":{"key":"f88","name":"炎一郎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":110,"name":"白黎","job":"破坏者","default":"main","looks":{"main":{"key":"f89","name":"白黎-星芒","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":23,"name":"沙朗","job":"狂战士","default":"main","looks":{"main":{"key":"f90","name":"沙朗-盛祭","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":117,"name":"猛角","job":"拳斗士","default":"main","looks":{"main":{"key":"f91","name":"猛角","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":-1,"name":"教练","job":"学院教练","default":"main","looks":{"main":{"key":"f92","name":"教练","feet":[0,1,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0]}}},{"id":-2,"name":"主角","job":"学院长","default":"main","looks":{"main":{"key":"f93","name":"主角","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":201,"name":"农夫","job":"南牧场","default":"main","looks":{"main":{"key":"f94","name":"农夫","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":202,"name":"欧卡涅","job":"庄园主人","default":"main","looks":{"main":{"key":"f95","name":"欧卡涅","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}}]},STAR_TEXTURE='star.webp?v=academy-414',STAR_WEB=true;
;
const FIRST_VIEWS={"assets/9bc47939cc55e33cfbf.webp":"data:image/webp;base64,UklGRuABAABXRUJQVlA4INQBAABQCwCdASpQACMAPxF4sFCsJ6SnMRYKSYAiCWwAuGPLCDpgNNyBnNrAdxf1CFYowap/I0tq50yzRSrw/mh79eLSRU0UqWlMntcAOV0e8gRDfUH1X1cR/bD4d5ej7MSOcwudqIAA/u69tUwJX8WmA5nNHOPOzdQVKhVU3K3PiABxx85SUuZE4zX94Gj4tLG5yMq93HkL7Ok0ksuVXB4HzItRSzW7g4fa6xZFdu2b/KXiRV/lBZmr3wMqK9sXek1SWMz6OR6QjXmVGuNilgplMezEVP21K5LUFk58Ump6eJhSkD1K0AXOl9Y7DKRO1EnizuvySfLHGoL/yBeE3ktwdNZH8fFRRcivTn7S7Li5/D9gyrLiIeC393wkp4TwsHK2yJAFUXCOcKCqRzhlV5Xpb3My4aQKo62rMv0dMQjfjH31dldafxDjSg5ekcO7a/i82K1GnzVYZNlcSrmv8DxAD1GGMKzVZF+31k4K3YWnLQBQ48UKnfUNqbNOGkvrFw1OeCOWPLmS963Em+u5xDXuA5MpXOai5/MK41G7ReoLDI13DqewbrWAeKqxfRGukt0bj2jE/FavPgPGQ9USAVGGzNXn7qUD+ANG/ltTSyWtr28HbHtwAAA=","assets/f38eac2d99fb13267ac.webp":"data:image/webp;base64,UklGRn4CAABXRUJQVlA4IHICAACwDgCdASpQACMAPxFusFAsJiSiszjpWYAiCWwAvYuX+1C5K3c9Jppu7pUEbIzNHYNjKXtHMxXlzRQJ61jj8EQLet+NAPqvybeFif7QTXdu7wbivZa1eAIeerowIBo2ilWQXOr+veVPIBdD5dMgj8Sf5jwoshHR1e87trXDLEAA/uQIOIsZ991aHJmACfUSa03OiL8Qzkqs+sAnsWfo0cXPoglmNPw1Zso2pLx0jnA3h9v9EfX0zDp5/jqZUsJBTALuflbWx6f7Wh2F0o7YtrmrTAsNvcBK/AAn3f5L/8uOA2QiNQmbttHHPVyYRbRXv5A30TQe1rv8YIuipEP8upAVPqASGIbm6pg0kBcFxIkQgyKPBua/bNs9fZNnkYnBp+6/Sh3GVoJ6hayOycclw2t59Wpo4LgKtXpc/b4/0pJcdbYD1rMFs4Y9zYCG19YYw4LFBAA9//ArY73HsXuS9wvKJqgcq+zfe2QNotpdFlN/unmp3w0QZuw8C81/OiP/UZGNSAD3tW6pFhnWqtwTCnvxxbhKVvNCmNT7yVD93dtUMRAYNGUPQZoGg1BHwsGrTKO719mOWriOUTA61VdA90c9zpTqJWoN609XxumlcdH2zBUE/LfXAxyfUsVbiaAsiCszhcEmnG8JUl7Bl3R7Dcx+iJEWRdT0FX4N7uDSLu7rYVid64xeW58tgZwD9X8SKvLMfJlD/VwZmrCsAuZeIdBRauGDSRjai2xAKa4Hiti04gTFXSG9Vrp0odMHABt+YG66O1Tfhip3OKHE+QMlKs1BcjuaTV0bZSlK2fgcmQn1T1/bnbREwqimjJPqRFxY3+BwAA==","assets/93e48985ba4bd120f4b.webp":"data:image/webp;base64,UklGRsQBAABXRUJQVlA4ILgBAAAQDACdASpQACQAPxF2r1AsJ6Qirvbc+YAiCWJMAFHUf/jfA6cqR0EtxtE8l20tFfB/+GS8JqG3QTIiJQUz8cfqqKmJKHao/dvZ1AtHJpuLfXmQuDQhCWySRfDt1y0xkgMf9UwIO5FxMLAA/qdki8lB4SK2BbsitIE3jBJAyvu9y0V+wTfR/L+o0DWbm8zPHPSko8FXAUaok6mSZME4WzWp6ujpV9K6Ze/m7QuGe82BgCbqeDfRPnMeE69ZKdaTQMpDBE5/EjxkVK5nTtmHNTvCiJBRXnSKLQHLrNXUaQnOlhP2TC5MCyTS6E+5oZzLFoQnZHYcBJ/4L+c23U6p6/p9wKrS+mZCmNhkTzKvYvfUNu6mZW0WRr5Wo9Q2N+zWvkr1vk3Uh/YECzxlFSlI9v9OVjRaFzzAXiq+WcnWd+5dbUR/+8vGRcIjWmxy6JTt+LB/gmR4a9jssIH71QASc949zyujXqQNJpe3O6KK8e0IXyYvGl0CDM7N9qffuvgKnvTj3B5fny/+9GP1egrGjlTLfQYh7IVfQn63OsTcN00FbQnZ8Q7bVHR15zJUHy2REBm49N3vWQAAAA==","assets/804992833d48fea5ef0.webp":"data:image/webp;base64,UklGRuwCAABXRUJQVlA4IOACAACQDQCdASpQACQAPwFwoVArJyKitVs8yWAgCWwAsR/aiuSUtje3D56bIAOl4/11AxYvoP3gFJcXxB4ElV0z0IjlYRmn2ulEx7QEV6PHwvrz883i04+nqi0/BuVMQ1EgaFb6crx3r54ifsH7o3zgO2f730YmIAAA/pcfw6iXS0rnK4eLimJgQOSaVpN4odlu8Ef6Duqy5ltIBeBVpCcBUmSrBPHB86WWPDe1rh53poKHDIc5qOyEnQNPequrGfMD780n5oNVc1ikynw1SS7diuBe9uyvCc5dAT0sGOLLCHKl6vToCD/H2u6RFlV2yFj8/wYC6gxp4LqceLxIRKfa0grsFJrkCW6keqICtoakOBMlN3oxqxMdy8/kXP7E8HrueS2IrtRe4B2CaPTAghH/AGBPxbx8rmSkp+5ADzZpwM4PJe679qh9WWlB4V61M4sS4YWrnBQc8hmB1Kk2ow6QAgufvQmAn6zqrujTuuX/rYCwM/KUWESEavpSaWS7CHz8+JHgCbrl9C+QtTaisyYCpB4xoegxSSuhgVxvs3QGdqyiSzpCAXYYDCTDiHzgFyViJMgDeVip+Y0EclGN1DB2X5076e2goMjmXpfqyWvrR9A7xuzCwfjJPKXDyXdUOFSp5xyIwHpJMNjsYczWzf5/vzRLRD9K6nYERQEeQibeBmcbrdPwBgy3PAItbkaANaFyAywzwrTHu1pdR9RJ8KUs+uP3Vcldfl7hMaiTzmWJs77J/LCwPAwvPG7+qurNc1q8mIP22BdAGdAYp7WgtqPCStXOkzuU16YsQjAAX6hEZSA/B4IWeWSLj//EE/pG/4xND0HPzqTw6KOPvBnC6MgRu2X5gC+gBTuGeh9O04HA3mtD13HOOKi1oRHNFWGyH9cHRI/50nwF9RHkmCGOGBT/hBCW+/OZ+BmLMYqZUGKbKis686ouvACPuNbna1fILKY1VFvxpjVklGYkveZ2yIfN7cAA","assets/abba436d089ae6402cf.webp":"data:image/webp;base64,UklGRhgBAABXRUJQVlA4IAwBAAAQBwCdASpQACQAPxF8rlMsJ6OirNVbiYAiCUAYv4AYh8f99/ERkF1XwY2PFYAnyJIyBzqvzLLEGwj3yw0JBSGOUAD+71Su8qTz5+LxBRCXZvUD8FlxpZFtzfYFY//sQdXZ4GGnQ8PrPJPkKOVeIrS5FCSZMpN/RUYrE3vdTQtNbbL+PxG73/yvlHj88p6kUYZ3HkxerGjNNOgnb4o9WXkkj/TLYUfrMh8IUKe02PtQkz5sw+J2Fa14B2snR2ovV2mw+HVnWfay/Ou9XcfiTmb227GAY2UmzrTKtjSuywztOTmDgGQqM/NTxbDAUfH9X3PymD6V6YGpnMlFlOOfAlDzaABAKWQmnK8cqgAA","assets/5ce2c3c19850d28de03.webp":"data:image/webp;base64,UklGRiYBAABXRUJQVlA4IBoBAAAwCQCdASpQACQAPxGAt1asJ6UkpEpxgCIJZQDOsGGNzNm8piCIOMBkZmc76ptB96ILoGm5D9fLPIrcWqKlsEfj7lv6jzmn9PBqDMhHYkqfHyJAAP7LiY2VxJyqKS6oqruDX1IpIeOZLlqmb0s1ivjjniCOsiAQuqFsQP5KdcH4KhxBbrrh51EoZv0MyodNKq98TI83spccoc6ZtDfBf+3GCukubSXLC0pgaowDZX8KhLmdCWpwNvkIQEkauqPeyJSGwfBg9K5UPzrF+hwdAbM36zkYerTWg+43UgTudUzLxAuCx9v30dMTZOlEKKCuIulABuwLTglynVDx/H53WXivwDy+x45YGOF0E3hUAh0n9iOnxmMYiVsAAAA=","assets/65d314d2725c1ff73bd.webp":"data:image/webp;base64,UklGRo4BAABXRUJQVlA4IIIBAADwCgCdASpQACQAPxF2rVGsJyQisRYJIYAiCWMAzUgy6XIOJzFbViOqxZuwP66QOgzGuzfqlKQV9m6kJUBtmxyjcS4Ylh9LXlOcrIAUMLSgosc53BN8OdJMrMQkGP7ITgAA/uSNP7RlV+6hZ8QZwam3Br+4jFJmKQzt+CKZIlxrkr3W8xd96bjBGOLM5PPqn67xB+cR6DRqgq096WXUZIb1dChHUYCAGF3FfDJrUKoC0Wsf07IkhtFszn2y0yigaq0Ygp/sHHD3bUpxb2BGZ2e1qaT7JsjSOYKo+4wnBOmAgoGAvx2z+9S2m6cb33yd2z7v43MribPcrCNJ8ya8RbuPx/v1U4nRVrzhISSIlRaCNDaN74DHzNc5yYS2xfmxXo53dmGusSQPEdAzZh1Mnj0TWUhHnZK1R5xerjDujBkC2uO9axWwpWZzCPGMRgh66e3Gjvkqa70zsDNu75Tzx+X3A18q1it91R+JowQwn/RLMxQrZNkZWrfvg0BEcie6WbcAAA==","assets/99d41bf3a68dfcc095c.webp":"data:image/webp;base64,UklGRpABAABXRUJQVlA4IIQBAACQCQCdASpQACQAPxFwsFEsJiSirvSd+YAiCWMA0BgnLsCwgSisCM1Dbr+lDT65SDS7AAek0b5OdKA1UQa1Hw/XR6jo5401rEcTosPkicYAdgZdC0SAAP7jvcfgEXcYSHJxkAjuKCbdXTQKKzZFHHpLWD4zTzq60iD67viJdD4J6blXBFJ3EY9UZHk15Gn5QuoGihHLPH1bW2BbtkWGJ20YNygzIvvR8f5c5vrYTcuKBLR5ILsxSLafspT9JXh0gtNb9Jy1mOklusd/KEKGSIRe/qou+kdOk6hDng90rf0M712C1NITJ2Xm8vLeu5a3PVBazronJg3jxr8edQLYEZmuKppr6Xuc0sNQ8PM055SDRanPslcHitScCbOwZ7TcPdImoIqk79KKMWPSgPrND8ZRek9JOVACMtoMcgFMviSJuoUNwRiRybs4irJuK7owohILnfBjTuhONoqWiKY8yZJ7UzWXuG7BNamomVVSGpmEmgWjJSCHHK9Xh2WCDDwUFARPEAAA","assets/701991e246811985a53.webp":"data:image/webp;base64,UklGRqABAABXRUJQVlA4IJQBAABwCwCdASpQACQAPxF0sFMsJiQirNVccYAiCWNMAFhtIkrjPsCUhRKEgG7Mr0irU+2QPfwNIHtuhl5l0IFQ+kml2mxG4bfkbgmhkUAP2VlKiN5YjJTkCktRIBKmObDcjhqU55IAAP7sQV7D1EYCwNKZWgfoPjKK0atf/yIz8Pu9LLYu+Kl6dNnjjGLsmNwZ/dgxWEStkEIyGWAab8OfmIp3umY4EMN3x6XwAnPWBQNHbhnOJqoFTpXKDaDaZRhEv3hX74qDlwH0mXwxavbj2CO0PVNXGP4jrAL+jzHv+w8Ms2oHO0rQdEX9YTHHHf7GFWViBW3WDe9xRTepObGrefbTq85cl3y9S5g15dRvK0yffB2raRCUEt0kPtGBMWHpYlxm7U4k9S9xiLtzD9TITJxM4HmzwDIJEw+/DYouM+nFLRC8GdKc0lFaXqGkRuJxpXNmD9zuRz81sSGuchbYwuAGPTb3vJVHa0Ea9KYEagUylwVZkFj01E6biLEcheCI/Q/MVn8qzROV/hlVjI5JQQEKuQAAAA==","assets/bb316506333bd8dd0bb.webp":"data:image/webp;base64,UklGRugBAABXRUJQVlA4INwBAABQCgCdASpQACQAPxFqq1CsJSOisRgNsYAiCWwAsSADTHW0gBsiSEzz8GcBu5VUo1rJEl1BrTGB2j4Pna15rglVG6nqwvSv56kRTzDspHw+m78w/9DO5MRTn/IAAP7wdHW0Nuh7zxJXLXbbi2ztZs9mAJNZKI9G9PLUpyS7K6CuyY4myGNtcjmZ7y2nBws/Vz7sH7es1bU4cUUfADPGXhEtFAlUfckkslXFi9ny/n5B1TRaZkn6OWwpqQxy54+roRnyh5EcSkkvwR8TsXfFW0ef/SPOo7p0PH5spCzmoiY4uEldh6MlbPDbQnw9hCrbDs89Nm519MqsM0tJT4WT3bovlb5uyMK1VOnt8zfvtgmE0Qd+vte2y1+tOa54R1g3fZCPGFwP45IvRbAHx4rVql3Ewi7jdyeefu7c+nn9rdaMVhxEET2SjIJHtR7Rec3O83IqMxBHi8o56R40nfEQsCw9JIS2G2/u7aPZrTJ9OQIGds4uhsG1ksfDdf1AGikdVSHhfnCNmtqHpTQRj6nE2dqJiCNzWEZKogCBLZuVYolR7OEi9L2SVxYy6Oj+Wlgr0ZBGAGD/F+cXe7SURTldQbAh9ENy0jWQWZkgguIPhzChj2e+HTmydmNyoB+AAA==","assets/d1d5729c6d0a521f51a.webp":"data:image/webp;base64,UklGRsoBAABXRUJQVlA4IL4BAABwCwCdASpQACQAPxF2sFIsJyQzLvScAmAiCWgAt+wXT/8NKunPzF7IifloK9tRjdDb7j1mTCCX5RzOxxRR6je3kadx/gqskO1eM9Luy8K+E4VYCN8SX4l7mJpOmdLfWHsvw24AAP7fmtiMpVnF+q1bVb/YOl2Llp3Z+nM5n4qiWO5Jz7I7mv47jPIKdU5Ez6kLbz00vbUnNeXug67jqNNxoBGLKFsbvO3xEOH7CEORpw8YWhf/uZNiM2W3NYXLsjB5FxYm33UZ8TXPSA9abHqzo4pf8sGf1OjQA95bskLr0a3cKWigAbQ9NTqayFCTbEsZGnH+u0zF5TX99qQ3sDQB2i7LzfZ6z/qtJMgDMgfgVqFp+HZTMU6LIg+Ex99K5cTbayf6scqywyRQhhOlY3zfpzl5Al7iGRA9y121YuBSGV0nCw4EFYi/IBWnqKwrCz5CUtTDyoILkwwEVQaJzsyG6iM1rAMGDYNfsn6schm7COTS0u3vGvq2sdSdCe4BUUCfEwGl3pclCys6cpHOoba3zB1bjXfTHSqgYmkfqULEQojSUWg0BQSrXV3+XIWACPRtN8TT+dEi5Pt+4AAAAA==","assets/93d4d21279d790bd743.webp":"data:image/webp;base64,UklGRjICAABXRUJQVlA4ICYCAAAwDQCdASpQACQAPwlsqFArpaOjNVZsyXAhCWwAp0c9zshXK0c8zpo38AbF8zctB5O9U45WC+5DT8wfKVeFmj3OLnEH7zpQMPX/wZuaSE3E2oT8kGVaogGu63vBckYdA/+hSficx0Qnjkb4r8o3Cpi0xAAA/uPB9dRk43jbWI+3NzkBNvT+MfOdm8+IEdQHKaj0cXT0Bh0lNDkRtZO+rEIGR+TmPhVQmaty0YlAVJr0TmEX+dEdp7jxMlHrxXfmwkP/R8RqoSuv+R+EMMGgT9PJrtEpsyWegSvKbHyvncYHGueJ9wzk61rvSaHPjNlnr3rNZNLnUhGxZpEC5bQ78PSwAHiokMXJ+BZxoYggh2ZuoU+MjMyZ/helyHQoyto2J4ARQI8CjlDXTC3LaVN0McMtrChzpoFFqk9cYnHr6tlMDYYflmxN2863BXXPkiHsNckVUbm45Aomoc04uIfiLGugQ9Y1FqlZ8urtkw5ZBtM0jOYjUSOV2n/bPCNhfaBSHCvZPBRJsULZK7/Twbd/Uo6dLBz5MQAQR3bb+fUENmOCbaDhB3G2kj6SUku98ZwHWrSbIA5rzjDgt1O0sHJO/SlgfuMDnnvyjaC7CNlVrXum2gnnUgF/HiQXsKAy1bTVarRB+UIOA1LTT3c3LCnu1S2M+VkfAp4FSBLU1m9hoFgXIldTayVEhIUx/1erer8VTN+SG4Ww8eH0A1pCGFzusDuItLCAmgAA","assets/3370594d97fafd298aa.webp":"data:image/webp;base64,UklGRoYIAABXRUJQVlA4IHoIAACwLQCdASqSAHsAPvlsrE+qpiQ0LNh8AoAfCWwAxJRWF40JMS+5XpS2+PmA85HTdd6e/2bC04AzDdO61GbKzsoV7b7sr7uc6Z8tx8BKE+R+dC9KJPB7s1L3Y6jc61LacXBfR6Of/8eD/L5MtLyD30UwGngLPuy49qNJf50ivg87i6Hvp4imy+ps6mfzq+5PQ2rEKjS5TPU/yOOUEoPe49GPZmy99CR8BJAoqU8t25dKY6q5weYbZGKNz9lpiEIwGxzg5yCf6cc/KpOQG1fQKBRY7NspZmUdI91rLA6yzyPl/Q5hndSfw+XMz+rWWmXHq1wI8KLvHIBdIh5eqPFqulGv90BRJmj+RWKOGKPnG76G33kJSW5Q3H/ex7q555G+Hip0sk1O648enlOnx3SC11DFsu67pq1HSDjPtblk9jIPxLUjx8Y0tDYdx1/7tRqj3KgJtSaQGJIO1J50yS0DGBEaE9wimzZQRkI0wJDLZTXwmOQE8bm0AAD+83Qw4UXH2nxnm6WC+7H8/aJpGctM6ywkdszUEhf3XKVyM8byjAcy1ESyg7AcZMw5vSF2FJGjIfZ8hWSzJBYFqw6VJk0NdDJI4YjJYclvsxV/zHdLjgdpXAe0SKE6vkh0+YtoSDnj53TYbFaQ/DZbDAkIgqBpLzWUdPyCfy9Fp/pdeVxMsR5GmLCr3Kn7IHbyHhNwcKIX18Rtr0j6ftGiFYwTh0H4adNGsWdj35XqJZ9FPY72GuM5h9plMtQ10KUOKYpZCzh/RCZ4io4XquTBmoXiw+QJC2lVmLZG37oPGnlST4BhuyjBMuWwxzVav09VquYzOpgeBgvyhqaQftXm/sV156C9UsGNqVU1O8ri3Av2wma7Z/6gBQ2GlpExRK/tA2q4yFugnUxH6sOBto2NFvRUNQZcYueVj66CCBf0QVumMxn0Y6n6Fb/yAc5hhhuV2xZ7OUbuQvxjv28aAZ29D/nRTBY4MFRfuHtiA3TL+scQberW5sX40Josb5vAmMEmh6bSv5M21FJC+6ztiYch/hsMxxaK58o9fLXtbgbAF5LOEVyT7Lj0jfOG6UNo+UYUWTqPl4zzdboSZBMI8AuFvPPrM18u2ZdNn7iD40zclbg5f4pdFJMVCbguOlHeb1dWHo451rzWuO94A4clmos6O+5XZVWT5xWKIAwhhbZJsWI2jDtWGlcqPRpg6u5mkVnzEjCisFkS2mhVV7WuyF07scySliiIVy+fOpmYtnhc1TFrKPP1eQBhosv/Y9M1BI3DEMaKKTaLo9BO+4M4+F9Bz2rGrigzdhF7eU7TvbI7oBshPEfP2ZPc937FuIE/doSIW3Eu2XMGnkYPPanMSE+PUY0YyvttrZrFeMZ9bXWpWwXpKdGIOGq3ubaI0wdKxClFU2nycjrOcLsf7wOUve/d5Ryjb6iHqdK2dkX9oAd/m3wq2SAlgltMxMpqekO/m0W0cBydOCH8l7KDXCldmRWHKHzX2MgNkDeFc5A8J09D4TAqY0Hr1T5qBf/4LGxQ4U4ZRzDiuip9Q73ROUf4J2prgR73vLwILrVwXAOQjcCiQSFbaSox60d6gEvGDGi/01Rug45ydqtd/DsSbJIW4CDtsZxdovMfohXEy4THRWIkgcWRNqIDu4jmAc1MAS9Aa8MY6PCLLo2YOuGjF0WVbtxpRz846Z6uj2GA7h8Fg45TvQie+Nw8d5pfo7JMLC3ZQZT5Nj7iwRCLRB3HdAo14R3fT6L7zHByYJApGptRmoJUUEfl6XYflaMSE3T7elzX3t+aFBGQ7MK1yfszZh8fwe8stBqU774fws3uWYLfxj0YVGXyKfDUcuxfzDNiH7QGqJBv6tfrB02IZaRxI6vOPlLyZEYNBGP8UC92Ns2T2/6lFjb++hD/EOq75o53LGSP6fdLr852wPC9hUKTOQcmMrdMF7rtt4qUK6YCL7bkp4ioL/lp+UuukFFVOWtiSJ3BaoHUKxMY+yhwliM9tdLv18gTmnsm2pxIct5f9Gp4589CQne8xgStOuCyPRtwD/sjjNLk70vRhUIov98pbZyKPtVUjHdoUvEvXSo5IA4LH0L3tdmdpnVcTrekcRCkBtpMBddYqhPcoUHKDKSi1OkEwd07HLiuPpUG/aIJzSpK+o0PRvkTCqM6DiJ90SnJ7UGyhPRtg7TQ1qZCyvxMAB8Uy7kW8HqX/VuGlpljjIsAVAws963vrDLi53AIl3+TnZpnLuNjU5ubQbIezePy+NgPfYh4L9k4bAbw+bdJjehqnJOqiqePiUAVIjkuclwbo5C92s2rwze4stDU09SOyoIhiP/ysBM3lNOk/YyENt2+XikuWcKA7jIrx5Ww5NfMGfi8GegWbrzhWvhwkKr0DBG1zA9SaryvpdXHy9Go1WZWGxzQATicWRgbF/uW2kwieCGieQfSqwIm1RuifeuAkPh5sq4g08zFxiLIibhr/ocHFmGzig1FcDPt/3B74Iqi0IWTIt42tepmOG0Oo/SUzOlZgWIbK03xUVRLez8WK6v3F4pqgVTlzZ7BQOyXP6ySoCZPmlYmNbCpIs8gsmtMCdAHQyRLKgRIehtn2+PxvqsnFECs7WCDwF1Jb4OA+TI6ylLz/bvuzEZV3azSOK+6v3LPug2JqmdqWWn/6vkvoqOgw+5gONLy5G1hrVaj6EY2qJzDmWdyRY1X8WZTPoVxxHUKofwHL6vV7Bw5K9u4uL6occtB0V36sC8xvwwYAQwzD0A+Slvok3jKU3MLe4wIRGu/SEZfYzjWm3lyh1ytHZlu1/Sz840ywb04JIApMBY3MBUAe3FUicknsVx/VzP1SJpbT9yD/CtOkyUQ4rq4Kvlllf88suYklOoRutuGq5HiuBHgpi9Tsx+kHdLygf2FSxEGJr5f0AAA","assets/0dd3e879a13506ea1d7.webp":"data:image/webp;base64,UklGRggHAABXRUJQVlA4IPwGAAAQJgCdASqSAHsAPvlwr1GqpqQrKTb7WWAfCWgfQAldWk35MMAu+k7bn88lp2+9NMEJUatgTFTRrpKzMjUO3Xa5RS5Bj3MkhGAzfNeOGd3UDTP+66Mg5DxnOi4JtRgXOFaxEUY/pTand7VoX6gsmbQoOIVgSx9p+o9z4wrgdumhYJ+DLgxmEI43SC81rwOou0laL8w0cUR2mqetSEY1qII+5wSU7ZPOc68ZDYU8wSR0DOTKms9EnIDVZXkiEP2Upy+mVCwv1M39sZQRnwU9evcsp+vig2/06cBxOKiLYw/9dZQ3c6d+AoGejflFxMAPysjhH6QT+w0WahZMF2AgTyMYgw1HFQsnNuQmvnO06sAnuO85A7OAfx13fI8lKroND1eImTKkQer59yBCOyt0gsqFBKpGzimN4GYAAP7w7ms48cw37YYz2FmVfNNkJjHUSOFMHOqWdZHgIIKs3Nes54jT9ikMjV2TrvXxKnhl5/SPD+TPnHT0euOv30BWBR3yIba1/JV6yAzzZwhgkBM/4vXD/gRcAVwLtV0zsaBjRr24B7AiUQ1uceMsU8S/wVx7TNdJE2dF0gFVakx2fBKss2o6GsGYNWkMJVhUP/YJh0/gI1s//TwPg7fLrSBKpHYPFKhoehfSsCrtfvqA/tKfyMp7wQIcgoJtGYABNmziQRiQ6Ujml+1eyDUNdQg3mkoeDb6RsubZmrC6+Y9X+CTZborDvVsJ+SM/paCe7nyoyNKF/BsFfdrX69AD7pbikFYhhcKCMej4NXr81+jEFXZUv6i+6XRQv7T+jVdX4f+q0b/zVGAzXEdoKGdIomTh1NUwv7mNSFLIXMCGCtu/JYdRvQAhw9HI1HzOAJ8YloY/yHWEvytRZqcGJwSBeOBRw8HD/X1VQVbeDe+BlkXgS0wFa68eFkeTQjQn8GwLoEsanJ8B155aC9w5/HGm+ZXRk8WIaxWH7qyhqT1s0TRHhXdDfhj4B3kbHx95ABFmUQPK5MOwFtKo848SXUKozjUbfTH+cwZhx9C2RTXRIESpsiaa5idWMctLT8mJw6WmGqcomf/0wzaO3OLXlsY7hAYyDCVmLNRZ6EozvWugleWfrvNdYYRAfwF/LQMgt1nrDk/i8eLQOBYPQ/nipYQU6TwxpyeBS8up4cWwmWdcGOyNp5ehH+j248OFoqzxJmsHPemySQXCrbSwqpcsrMqznUUpSySpS50DGPnKn0KtXYE7Vg/4D3NUmKRZk5OuEsqG6jWAXpu5q45gJlZ9dDR86IZ/fEeVu7r7hlh9NUjxC1MUAodg6atLqFmE1VG9PxgcY6TqeRL5FQ2iBbJOL2PPPipAzFvGyKC+YEGOqm/wgqYixBktwjgCrmOpoal69PMdp5rUcS0z0O7RFb7y7jdqSeZwJjD331Vo9RYP+J7gIAtMQ7Y+lI1sdUUKIrRUZFehdUhM2G8E/hz6GoMYzcBsr/qSeGgzTG6owZ0FrRoamdhyUlhcRCZmSPHYx1KDTpBlhnvV778mEewvgQ+U14x6WYFzAcOQOVUE6/NOS103BVBEPSVeK/IRDB+IeJ9Poc8JlDLypW2I5Cm6AsIY/9klE0Op17pO/T5PkrETpA2yA0C6JrCiULSsjzQiq9oQE27EDavIQ/Q8c+F1GrbzzawT//Ut4t5HfALrpv6ymH2MaTUvNYp2Zm7NhvWpXJyPp+mUfomEzQIOqelpN65vB6IIRV9nrlo0IK+Hbq297NV14TaAhjcYxCKHhEdPMcJhBst+P5RCLdX93fShBfG/buRy/oFCXiNPqP2SR7tp0HZIlW7739bwBm8P+EajoUm22uDU5UePEBzuWPlKKFTcBaWZBHkAXC16vk7fxP82fh7gldza4k0Vkq5pgA496z2cL1VPEt/NQP3yUpF0WfA+wLVavARYkOasJBEurPDX06ZZGtmKmarNd05YpIk4pOyJH2P0h82Vs9EB0VuFO4mYe+n0W6sA7J1IZ9VDz/zCG4QAqzW7LLgz+Hz0GT6TpxRGUUFUbWd7FzRyDvK4rdshDleCtTApwRaY83rR//JS8q8OX+aqj+hatRYfVVfDy2qakwqHOBOEiX4vli9jS3FXFYPSqDEgtOvTVJB5tailRvBcSrXrKovKUkdAQoPCnuBqOVsUAtbciGtkhC6mdtofrxNyO5BrepMitSoj5Sx9REYzyWMF+KZSft3H1F6EQBe+1fIO6qjfIEW+lToQlAgFEdJ5QPccQThbkM4X6v+L0A/dlLd5QuY0n2Ehypp3ltBv8T2jPf+YVgjGdXqFvoB0XcqMQybdqDRlPysnVrJKiQRzYZL3yVrt+t0zItjjnh3rmHL9seTco+GOQCJY1n3/f3cGJdBHn+GOzk4JrZhExCZCc1UoAAA=","assets/1acda351984fccaea53.webp":"data:image/webp;base64,UklGRugFAABXRUJQVlA4INwFAACQIwCdASqSAHsAPvl0sVOqpqU0pBZrwpAfCWJtOP+6x53kAI1+cwP+RvyMPSMUjCPbPmmo7uUWUdw+0hMrNQanSm6CGJF+hbtqLCjr54AqwwqzWr40zXYla7gy8MKXuC1jPZsRZUkKTMEATNr883dfecR80MRS/Yo1NoMCT2FtGKD4zcLbT4fEtnz3C8NgcIXoP7sGKS7tI5b1kRQ+4TZFZo0RodhY6Ci7X1qtB97obbXhXr5zCpxtRrgfjBHVbmt7JPDrh4dWcaljt8SSWZzgbguxmFhbjPHzcjKkJ7emQSCFCtTrpcqpxcssiukOPAu/a0zEz++AbFBrAv1d89hUebwxS5JH8CLzHRJIvWu1ign6SOzk4NKIwS58eB0UrPwMqIFVAAD+8dTMT2+Nuc7cmz/MArq76xX+US7Jc89UdjkRP8XJS6DPUOs0pej2wisOrTefuHSXAawZiV7RTK3RxdVPCjdrojyZThppS0AD6uf313v8aOxDE9/ICow/hWvYvNOL68BzdoMrlol7PEnz6kGIc5ObBkFv8KS8ChJEiKAQr8Eetc5ATy1FdIPINccAot5aa7pn3ekV3pq4zuGxoIsXVY0jPK0RHrMsE/oO9DBUa4GS2L4zME0nF4m+Vob53+Bgt9uMAcqEezplWJGOCorHMQXMJB8IHaPxMMcI4pM1O8Ty+P3TeIKMGIY28Yt4vXs/0ylcHj3Ysqm+Wt2nZ1Ds5PTdh8o8nshrSBu4RB4QpKUSq5sulaSl/CxGzB1FOW7CU+hF7OZGR/2qMudWarZVBXMFE0fT3vkhO48xSI0bfrdmse+Nc0psz2f9IXcb8BcsjqDxIDzy6hSNGKnV4LWcZMxOlh5O8jUHewoF+oYDrmuQ4qUM1C0LDWyxSd6j6inTQVYc1+uKtgpMSq8fv1YbOtBVAZ2hYZxq0dzsu0Eh+JSZToiTSzZB8yXKihoolgrVZKkKNSYUN2S6wPNTtG53SZjYYxJd9LddsK0KnBLVcmwbPNZq+ApSY974XXDXU2+iSxjxaqniVGSaJmsOIsGQHUm4U2mR0r/AiuYIFN9GiOaNYeIbxpQ0SxB0A0P1t/9sTh0X2QyRQL/CTqbF1NOKcyCUdz7azV/LXVgk9o26PP3DrbHcDKLp/XH8x6HSVSzA2AJpGm1Ji2/meFAhst/e4F3cIYir1IygXGgRxomJ4VkSvYPjmgxIhEt1xK3S6mSvIzulM8+AXqj3DdbNg+S97hJajigSrHY/FEjzjBJzOAaaDsYtNqExc4o6kopJ0wo6mEYytZh+gN8nPKXiWOuu1PdF4622fhc4fpiNd5MHuGpi1BrLYe33FyRA6Urj1zpi32sfyipn9vNOL2WFLZ/oyZ2XMfTBOpVaQvX3Ayi5O7XOo/GFF1M+z3gOUEUlQqf7JLToV94xA6K1ElcKcls2308gJgWeXWMw1Cm5Sws4is/bt+wnwJPuRwA9yi+sHE7P4S9kaFj0d66djOxDFBivwIaXygUZZBN5n3/4Br2HkUtWB/oVZfMYV5NSVYavQgX8vi2MrYIug+uTTAFRtW8wpkFHr5aamdzh17I1o2eYjR694TRW60qfpn4UDNJQQmQNzTQ3F08VQH1AWwaHU0ajfj+A5ID8qtho9Uf53NXnxD1HvTupDmg1oGDHark5Fbu+2/ks/puwennEA1QPM3hlmaEzXWSmhhOXTkDO7g0Eu7uRZce/JXuTSd9f5jLEPKZ6w4ZBR32ts+eDbNIIgne8MUBWE8EPypLciPafbQcdrdwHXqmTqz4UUOwsS1E6aMslEM42zy4zr1nreK8cQ5Ir+XkWG52NBvx0Yezeh0IXSWSKvRkRGa1uaPxnaTFAXZC6zNkC7s0xoARoZvU5xmcJPfWeoqOiwS332x805tokej1rolIVEB8FW8RjUMLHnLXlhRsbQGMO6wELoVRYZr/WAjzH3Yf7uyA64dNO1x9Mwih5WDJ/xltLeVxDoKjNmamHoXCqv1gAAAA=","assets/60bb9d5e86a8f83a9ad.webp":"data:image/webp;base64,UklGRm4GAABXRUJQVlA4IGIGAAAQJACdASqSAHsAPvlysFKqpqUvpbgMOfAfCWRt4F8tALwYZizQWQsT6OjT0Ye+/8fwk5GXNS9UnPpeeBvme7UPkGP2qLYlU08XAjZ6mvQZutGiJ0m/DRjljm1FTkToTPeA8A3dnrbcqblPUqdW4w/v6rRSXtSMDvl1Xikvz7HUfqXiouecUMrf0SUHleZWyIP9ekHjP4aV8Cp3OnqNVsCvHNNJN/IVwn+z61nqZOc75OvKUN0/qKYbJKf06TVcc/3u+i6O9HFm38Bfoiqa++D+BgcLQ4iVC7i5THxykouNN6Vz/ysdNxno2Tw5oKyG1uS8CcnIX03xQ3B7EoaRvv6CfnqugS4GLGbx7vHX4aeEUCrKFpDXOiOacu2XvyiIS7T4SkuuMVpHzAAA/vDUOfLNI+SNNoOvLEQybXD9N8fNLvX0+fg4/dzi4+f96D7dlv0yjV5JxWUtDhb+O5EGJt3mG3Zi9WmvcxXqhzD1OajLajnUrGKQiNsoQJFQTNcygDad/yImFcezozkRB1b/niv6k67pc3x4q9EgnwKW999MZpUPySmpx+m1OVMNkA1HztPtJUhRItMbhGNkFkg6aXRJKnJpKIid0fSuTOkRXQfeS/d51e5ju82X3kt2XQYClvbd3eRBetut5Hic3pm58xJOhmrQXQDFWRR1tlGloghLWfEaBr5q/I+fMBN9kgtiIjdtQ9mJI/sGpa7rt9IWDkvD60KQzNbA4lZBfZaAbzoqiNeJyS/w5NPchZZklIVJBfQeRyc5iNyp7zgl0RnBCYOFJ/DRMfznj5V0AoqXlKmsUUyUMeRCHQTsNtJrPo3GN4ogT4WwUpmR8n31XiI+aTSpNjYTzQ9iTd1/oEG0GAPKIpxGPvQD+7+AkLdntsAms0miMIPkLeQ8/bDYM5Dc3BYrJmx7Ecg5J5xASxwr4wM21uReLwj9EO5s00pzh8yfBrD1526k5hDECH6jy91F2oCDpnnseNtd3Vu7GRorJQlFqClkLZawL5ysRBCigTxivkGxj++01q86K8zev1AboYJtqE7UrvSBoK2ybJJ5x96gyDj+L81m9DWWd3vMMVsuqHVBcXHANq6it8gKn5b9DUoxqSCjYEiz63Y3ZNCqyce4oL/zzGrIKqX6j+DLFZuiz0OJ3wxBGkEHaAKeVIQAnpcVnqNHVezUlrM7KXeaTjQH7UAjhh/uFgSt+1WrjoRvWzAvcsUnCO9WRyvpVN9XI3be3H9/40iI9Cz7NZxy/k7Xn4rRWE9bbVhDtHe1gq0+YmFhH0RCq6rqSeNeg6ENp4dM/0993f+JySAi3aQZdFDedj6CmlHTBciqsLBv6IugFaZfnfy6uOiXwrBcvpaewkpj5JS87b9SCOTJVJ8q9fuwp36N9v9bDmTgWZOY1gt1vZGb6QZszlX+0dtPJORTqga6p03fmFd+1g+vJpIITorQGZc+QfmIx5P5bjRWHPNfzvMN1fTVUzZ/UjbefHeQBOMSijliYMd/poWGiWufSZdrJOrpnhbIDkSqm2t7sV2oO5S0E0y0iJZfxinKonjOQp2SvLfLmlz8G2tmkHYvfoCHkm+vjLUNwdh/4mM2j+cHqS7JyJvbux2xQEnZmtw5uur2BStbNtuZwyd1TOndvfimr4mwQVzM81AYtWHCxjStoM3OPd6CAocAMFoKnxR6Du1WVknc5ulESZJj2lbZ9DyZ/mn7z1Eo4hEO0hKJN11vYjF5sfqrZNnnKibSj/W4EQO1nq3nOz0/iL0I6iOnBnIBzZKSfB+kkfg1rkFlqEMFCpcQZjbxyKUCYojEMlxs3Cm4MB+5fKV1bjAc0QENZ1eheV3zwp21sG0033L/pEfaQO/deQlHTENv8HI7UXgWblIxjy4uXo9C7LoirTgAhbFqzRcf2AXiZ0IeWDCL86/Ig5pFUNDMLbanwqR0CEjl26jBzBiGTyJpuAUGlgrBHC/DcUpU8/eb51ibMxq81PrdayQ1NIZPHlfqt8uRTBGfDB10+BUte9SzXuPcc9hBeoldFbbTpjbSA9y3l4SUcpAoqtsNIZLf4F2pMhHLE/D90CVj9p3kTbFJH8vJYc25Z+mnZYJbzDTlF2+CmWu9cLCbtwLfKVSKBR37Iw3w9jPXEoKSmnae878Jq9PrgSCfAGnRdf/WSw1PJGqB1myMu0BZIwAAAA==","assets/eaa0a0a39de87cf4c43.webp":"data:image/webp;base64,UklGRi4KAABXRUJQVlA4ICIKAADwNwCdASqSAHsAPvlmq1AqpSOirBd9wVAfCUAY9BOXkqJnjF+VvQPTN/t95dz0XnqwwV+U/PNesGHbNIzUONTHax4IppVppmKIAkb1rBUmRPNBM00gqOI18bDn9VUA9UcAzaovoq+eLN2Tf6n5+Jx0OV/a15GBIA3binAfrmgzp3xaYwK9VVdCXVIlVcG9OuzOipw3x3d1DMhRqfOkwCgzxZqK4Cl6wplkcefWDqRyG+kVGSXneDLuXhMaA7gKdBdOS0+4JRbV90I18WrgiuSPnMTxW+RrEosrjKfc07BrRFYpombyOmS4rM9GbXO4x+aIOYCF94Un2kV4fQJpVuqizCfBabo1IGhIUoGc2I2Vqc0DkPiLjczVZvd/aPZEcRnQbuQ/KLo3HB4l8PhmFmR4cxEe2vaesy+fzZuM2hvSNhm06InDB/7WedBJar/KOqwGsvwo4p7t2Nf1N9aHtZRv+2IA/ROdYlTkdWcOw13YNKvPScJBwINC0dINmLvYAJMbBkOPxAyTd4ZQcvtAUzqlWMm0d6Qw0I/YEnQCsJSc19cmhkj57wDLDcsEm/VmFemGhza8DG4v82LiC3ad46/1XQtx3OAHvwAA/tXx+G0JQ0KZ41pJ//nVIk1j/+RP77V/ZwgXhJhDcgI/k9wFbV0SKzr8zNTR4BNUs7zhQzwItFrhq02GUshhHE+FlJVg+LABn3lU4G/NvszPbz34QP3GIuHrVSYE23JSULsJ+qUKyFLwBLSFoCwZNe7UI7YAx5hxfU80TRIxR+zfWXRQDUTEzCwLeu0yS4kU2o4e1G4yr1tnkWj+Nfj4bmgVetVm6jlS4TSwjBNAobPE0mZn6LhP+3/av0rfD5xOGiJMOdLAnW7UqH+7/bniBcTEhaqRdapLgBCh9bazmN+bcHcum6daGSOD9JIn9P2KPnAwcEjGRZprV8Y1zPV585tq+8Xz3hPzmAPJUcKMLWyCrZ0oUA7mYXexzKdpYpoPKH9z3T4uppbyXEdIWSk7NUwYifHM0dOU0h6R1Jao4pX5E51uDW5rOCGZHyWNV5pKWds8oUNnhu/u1Qi0Cb1XZR0cijdmLN94SWbDIudGvbdM2//VBPpKcWfRAfVHkCRiC0CM52uCR8aXawWdZYznn1upUoKABj7WNW2PXrMhqhUgnXDvAb2DB024xtbIwCDvz1g08rcxM/ZdPXrTYEWWQAGLMPNz4wYrAgLSP2MrdqHDZPb8/Tu/CM6nr5vX/5Z4dwBX2JuBIjY3OspTNDVgALaQmc8DKDTJD1xBRHfqeN8itJvArgV1R2k/apbkcOzlhOPsPctE3Ylh6abwfddd/kdvz+iv5uo88KpJgEnjYrRLCechfICFjWFwLW7oCeAtIqnfHq1UAWyTViXI5WBBdzTC5fipZC0mBexfeQwkaFKLo/rZXdSbUhEpnayelBKtxmpYMPmAFWGdhS/dA9acwl1n7j5a6Sa2SVNtdQ/WZ5cXYardAOhoe2HB4ResDqOQpa1nIqy7dgZBe9R+J+QbDhoxx+RYz6jCi03ZgcX0VRhEvD2ncBLS9HtW+sBrDhVKQla1n/es1nwvDj+H3VP1CbkHF9xDuMLiN6dsGbZSDdI1RZ0NY7/6fQduQTZvQzB1aHXdT2kaj5tUBx29ACnh5zKqilMT7AVhHgupW690X+WUCynAx0QxbLChVYSBvWxC5F3tXHoZ+3Xel8fOfVfqI+SyuBcV8vGlZIIr585zOfNIa25PvBPERFNH7Ehmnt9pE49EUEkZN1JrSsBE8zYMBHl791RYfEIyN1eYLkr4uxpFu6TQNs6jnwgTU+pP0o/unT1hOcDaNaTYTobzwkHLhLJN3zlexUTxLViJBfGE2ZjULV+NCakmcrzN/UdgDQHzcl5t587hJSLVIm1Zx0wxMyl+7paaVlNc7f/vVtc30x03+beTDHmi7MxASb2BHByQ14XIGAHg38Ct31VaB140kNP8/s9mogyiXRzh8X6H856MFbMof8YXwrPBWpMXdfY/DTxen8La+NS0Ih3DBAS9rw77UfRT8LaZ74CXbxQ+WXhnVXPyGehHO6CPanTn1226waCUlp/P+9ctz6TBj14DGd7jZT5rErKP0r9NtpKT6Mtq+LpLyrYB4YwMD/T6Ss2lFNZOUGe/+jpvZ/OI/qeHfdHKBrjjW2DPmmlDzzQV+oW+dkOYoc8V/Rx1MBmCYWzHFQs8lEktr11WgSL7Gvvu1vtHliE4OtQXVRruuYwMlOj2J+AXMaB2e7dWitEq/K/EthnfvqP70I+BjFMzg50fx2Ok3dQPg++Z7imFfWc8rDyRkKTDkOwX+lCITMMmIOU/L+1VSW3jC5PxeWwHgZdfVMTp+/TAoDtlnXHEWgPCdTmVKRfsAdxGC95jnPpnJtWaQfONhcd9B3KuNnBVmvRP6GvZgrjd9uMVBW5O6DtoI7obb9BRSlRqo9U2fHvWjAJCIc48N32bJvLYxEEXhxP2k/LxC/+swmsT3jlBGilykea47uD/DqeppbLLSmonwAIC+142WwqBfDt3xqp1MyQefrE686QpstmAqGfPFsZBeW4L232JWnm8Y2cCpvv+59BuouGqBB5zMASUlFHG/WZC0kIgMWR1E7JE8ZVTt61oWn278ji7MbE99JpTeHIykpbqh88gNVMK5XZtJbKWWufNMyF0DdzYpJN+/gdmHQ7K7ZvsssGIW8ntmiLsx+i4eqT2WTqSLNQqz42h/NpVXNfaUS3Id1+LPyzK1QM2DNlX7nS9GnST64et+uxFsQycefUV85U6IaeXJ7qV0V3MhqqayGvg3RRXTowYrbfF3O7TpOGBGu1Bde+HV5q3c+n1Nk1nz4NSvxx6uSIDP4NNL7zCnQSHCQE8MHKVAGhKgbNTxjCLgMBTdEUZkG74lmrJ1m7Z7S9MuJ8dyrqBmQq6pWWR5TJW6GRDZ0KFDFq0C0DONByIOWbdskLym7Cu14JfAfWut6Dd2C9nMt/09RXJrsECH9K/jtfuMxneZ3cPkBKWMNwYwU3R698EK4846H2Qj/vjTTHEUMw0dVPUcY+EgoDmWWP54+NNZmcOWdz4DXnEE3cXNTZbJGNS3CA646NVaYPh6Vic1C6lW+ue7D599tSsV62K2V2Y+DDLPhfH5p2JZSSnSXv/9+bpzSrjvirK1WZXS/ZzNlmYkvmNqDAp4EXmKV2ptkM4jBG012V47bAxVpMvTlMl8w2D+iwMnqR3WGYjl/0UUYzUmc6Eua8LZl6x+23rn+NjMY04c3G2laPrcrO1fIxXU/4IZNUBJCZQzxdThveFoSRMQyqC7KYgQtMrfi2h0+GUdcw8VhZpk2XLhIu4sC+42c8dYAmZoUZHWUkXnaFnv482LM3u4HLUkEo3k3AmRiFz3gq1pqQUi189xRh1TLz/oPTFya7ZTdyZmAfxwVyA0GLpIUFU/Cm9aRQX4GpRkhUd5MQAAA==","assets/179516760e19c2e9241.webp":"data:image/webp;base64,UklGRngKAABXRUJQVlA4IGwKAAAQNQCdASqSAHsAPvlkqlCqpSOirNj70VAfCWQ/UE9yPdl7vx0B6btvZzz+m5b0t/nrW3bIbIDNzRu/o27SB1MjUxrQAF5YcrtbmkUWvhH1gN2gpMX7UxOc0ZOQi2nNWbMZiYN/bBLx97oiSBOS56ncvnxxVpnFBzEYw8zhWn77JpMGivHXK/lWcTgpCdSlQesczRQXKBCzjLfF0HiLSREVeqvkNuF5ofWaRLO8y78Ah0fQGzk4rLrJ1jdFAkbTn0luiqqiIEvjvH6+XjflFJEo/jgiQzPuS2TIDjklvuoQePzGhMyLTuAwe/bbwI6qUI5BtteSneBe7E1h+lY6mX9DO9pF5pnoZS1LDFOzs5m+8+arwVXY1orZnWFpaXu0vkK0kgHTJfg3FNmu35Ed97KSLsu/z1Eo999i1/5jDkZSLgiIzmGbaI2/YSGY2ij0q6jBa3HijlX2daaF/J5Qm79qVqHB+W6VwCWjjZ8wpjzF8bXoKTdu/vt/WMnLMU9kLpWaVa2pFq5HHdofQYBKDtwmYf9afIp1eVzntTeEbKcMH1iEc6zAc6fKs3z3dt3rgCmcAP70Hf/SPH2wBgw7QVhu8sCrI3GlC7nowkmngYAmqfxNM33ffVy+OTVTSzTOMHA1UpZ6YTT8Hvkb2+4v4h+G68qH8/pb0RzP4AtiiExeJVr57p2Biqf/bR9JfbvKPlyseAAydnIaY2ocQ51bVb4e0HPpf+lbwoFOQHYwXrQhcNkTq9z3PJJByUcGOOhCIWXn4HGICck7aK9J1MFHvXgwRai7x892odzOk2ozZNAH4T9lhZGTPF9kuWofN7YKW/vkYYBiXEvV2rPGT4bwtHjxIdY4B7h3wREOYnkWMC2yH/DvfZrH8M/CKrbNIeuk10TdDCg7jE/6CDARyJij7tDuq1PHnWIMuhIz55cfxoXyQew0i7xbKlBupDBTmSefh0zDGGLpR8x9s3rshrU/K8ehN35u0MPUInp1gZOu+UwcJ1eMvVwen7DQL8GiX81SGSOAwy7IHJz7wYva3Zz9T3wPsDk5IL7QBBVrfCnxfHL37idx3YNvHOYoYHlT+6v/qTVk2TQ1N7nKbg8KxLRzaF4ysh5jDk+TT4hJiIPPnLenPJjfN+th6lWqgWE0OA2XgsOXoByRbdN/rpnYveeazSq0d75pOKxCHvJmvd17uveMAIosJoVjhhvOVNjXCbEksP83UdNdUsN8Zsz2XXlV0zKbdIutsrb02yNT/lzmweJdhuubI0xgVb8t99tX1oEJOQWVrrxTh0A1+yltT/5j/ef6v7IqmsgjEhe+Uri4f6srrfButpkJBZgfueNOVrzSsnnzSenwhoeB0cvYh4PFObSMsMRptqCbIltKQpbe1V3v2mhZikbbpOEU9X9aKzEviDLLI7bJvi5pplyRqExjQuw0NlmwWFOlDcgJa5MyoPRkcNuwvqkr7MHZOmyDO4DfLDBroyxq0Ow6zMDv2x6AghVVDDvKQ6onObdLz2hp4qPI3rJiqcsu8vr5T1sxqHmrFFLgMKA93aYyQjqeNwN0FBEtdS9bSew6TaeSzO5niTabe2o2eGhfzrAWBi2fD8/vmEu2Gnj9ZLR05BcIg2yDiLvIl+cumjq0yG809D4gGbUTrUylfzb/8ClRgpKI9tK3pAsFWn25ic9JeD7lwGARxLfuq6msfrYEY9xde9Q/+ko/WF2DVB52bt/DyFLmEt0Fi3D+p3/pgVbz+oas76arfz2DFZ3CaGWSTSfMreoY/JJwRkYr7G7nje4O7fySnf3u8KX5aM32BVulXvKuO/nykS/8NgbfD9rldLS8jOYraN3YT+Ya2eSNbjEjQTuKbGgVI8WYFKgqdeG7Tv1A5hOzLRWf5gp40FyAOTOhX07aZ3PJEfFYlk/zfWE7r/RQmOcMpHWyNniABrHxpaVHlu1GjrbPd3oDFPgp11boganTUdM7Kn3IT/ySEqbAnO45hoDZ2tHGEFZ3le2V90Ay343yGKrXM/1Ov/sQ7OFMl8Y4gvpcoxGWK8Wap9M43Cx0ScsiFOdmndWrh34SC1Con5FE9czy4hZdzgvdCUAHkvHZ/ihVIAGFpMax/ppPCB2+z0bweSeea0sMViqOZ+yoNgEhB2dUmmFDxZRPKOHFNIFRagppbGqp4w0K4AnuBHo+uFXRPsYm11X/9syqvoVHq9lnMWhSkQv5Cpx6nz0cNEuEEEIzNywTbwMwuUiQgRcOshDZtXjHkP0Y9mfqMp/2P4vK522L1fNpxwsERYWp1PMNPDBdQgTIR8dhKH+Tdn4fLPDNnhUGwNXS/uBmo5RYB++OUCi1e3R4qlvt2597xyNUTDgrpfApOuSJ4tALxvNRuIX7GSS8qrzTFZDbGw0MeG8OzLj0Kc1iIUDByAJ/r6Mb1HDCfPGxZmWjs9p0REM54adaBVq+D6Fns2StbxPwCa4kiaA+l/epz31buKQPdt+l0KgU+rJhkz1sH2Yc2FJ29tJnl7D2VX3nHli/a/w+Jx0jb1tTGxTHIhDSSmv6qAoT9XHwXlJp5wfIIuHRZk8LVk55dXlpeE309Qy0VQ1AXC6Qb10G8Xyz8Sdm6hI8hHsXzDP2QIpe9sEt9WKf3i76N50lIpaxANdK6T4yqCi+mQQUARFWlO5ILynagXLrP/DbgKYdtnSS+cU64EaQp6oMBfEYM912ylx8r2GFDt9dsSaUgR3n2EDGktgfbvAAUHEKqANlkkW0owAaug1N4lGaHInHlZkcXAxDiTBqKtHzmbIBVVGfsoSbgGDDuIo0lvG51bEgFCDkJTxiSp8rnE5l2HqO/e9aXrWRBpkYbFSdsc2qRbNw0MWGMex1WbggpWTVPd6j0T2eSrrB8izacECJ3hNaZTl6DLSXaE4kKUL4R5xlbrQGTlH1L63UHjkvCFR8ukyavaBbwtVm+FJetr8FSzzaWOsF9Ki3rbwgryF1gFPKnB697rpgC5VRC55A0BcA9Bi9umIPJdKWfnqgekoIDq5Kcbj5qt6sCMHn3flS70Ltk5zo4/sSZWxLFikBo33DUasWUJjNdIkxpTA7OFoB5/d8ODluv1M90SkLqOwpXkruOF5pobPpdyWRbMfOQhSG79wLYmOpIIqlpVKImjv+uYHYBGlFdg/A9iZRgX5oDcQfWxXutZ/muerIEZTaOcGHmHzB8sa4EOQkwNE7HianOe2WknPXABTthnjEzUPPDJEPl0LPYdKJI1OPRykcioaStmruxc1HVuYAzZHA+a/PCC2RXNOuqlDNhA/Q5bSQEBJGv/PJ4m7Wc02Kk0EyNkiVrYSORsRcI7yPq/K9cPuETEsKYOgv3kP32G4ql064DkaSg+BgCtylqLRYjkIjPccRh9uYA7U+RmDsVTkK3usAH3IfN5O91WpxSpN4vY9IyaR/Z8C3PVgiy8AhwpQ0J9fVYfDGyOX+9UhF6RD5hcpWg919DmvTy/U69QSF2CvnIJJjkyXyU4lI6f8hUk+rLYhFjGeDIFmGPCDi9V9zZQrOTaCn3uuA2cEXTL9/IQf1mLsvbCBtRu7w2PniNXhU4AAA","assets/8be1bf958d9ba09ac13.webp":"data:image/webp;base64,UklGRtgJAABXRUJQVlA4IMwJAAAQLQCdASqSAHsAPvFipk4ppaMjMtuK6TAeCWwzgLaUMzKHFvfXrxg1s9J+7d8ERR9p4avR//ft3t5gPOI9Nv+h33Hos/WB/wFr5txwCzP3CAPIWZuLMLrRmRnTKrEhL/pjklZVPqFzm54qYDx7ky4YA6EgUZU1YcM5t+rBWyP+f2EvbWbTF6xVb8vsj25u2xtV9STwJ6XKa/KCY98mW86fXvjZCLgMxT3yq6SffCGaBPykwYQmVlvMUV+psuLJwSZKJ253UAYZPzi/J/lUEeLetgiQ9UuS1bu11RNnqXi6D+csxHYCWw0/R2Lt+kc+1/Vqlz24LOeBfGQpmIMuY0a5hYBnW+Ap60dPSuqQz/Vh4gRBYkMdCcvaZa4emDlkUX8GBWBtoYvlLWbZ1c9XlAFLujb7iPkk4BJ6wn6Ci56aI2Sw/93QbqkkvHp33GEiAHfbB8ScYvZ+IJZ1pOcz2t+W/NG178e3YwdDjL+9BFQWDsAA/rn+Gei7tYZVQ1SnOaj0N/btEbuG8Dem/2WjY4FtICARepwd6M6p84M54kfI0AotsjfZEq4e4iGFDPB9xHtVNnX9zv3waAReF80ODoCnCcTNS5KNGlm7nhmNmH/N3T9Zr41aN+kExopEXzXrekdLLS/9LC6VMeM3utUMETXr9Ufuz/8ld55UymBs7PuG7ml5HnaXP2XWkCfGhJyPdH7jHLnWaMbN6S7+1+HBjsyQG/38PMioFREwfFu1rZt0+eXQ5EhEtQStzozazYDbIVhGb3THuAJr3IDVN2f9nbHWkKR+Lb0VV/mjBTzWHWR5yzZ70nUEpGiOW+Wz7BsZgP+6yej8rDjaK6XY4s1X/SHo0mGwCe3iJjtpJHRgbdHies4kRrJ0y6ma0ctOCawQ1s+fnw7xrje+dyXIWGsAzX6tTNMCU7/WgkQm1xaRAa36Okyu+wG0fQNSkfWSYzLQ/iCYbyM7uE3wzGEjqNPtPoUN8l+GS2Aby1a/o/FNBoz6TKsLfYdqWvxZxmiWIsYy3/bvG4caltlJIFvdQAQHvCxueJz5WnxOxs2+rnMEzIDVfEqE5oUNcDJoZCs34Fp1c0am9hEzIjjwh/jFiUbOHAGOYGAro/owlMnRUTNnA38aGkGsfXU2VzK0WNu+2O22aHlzdCj1KipH1a3v1/OCP/OZ0VCeRzo9SikPEYNwgsWHCIPm8SXb5tKiwks0WKK93TsJhfT1xAs8GJIwPZIe/obxS/D7TIKRfyf6EAB3uz4Ro7ShXGKOOF4KSy2ROrNObrPXjyTpBJ1cqxY9L1aTXaCx3EJ2idGJyWtJ1nXoQ1DhTKJmpV4OnsNS2Zuldxw1VUgldd8TOPzE4NtSD6i5IBO65bpCGnyCTOmz0He7YBh6pKIfJgAjDkCIv1Hav85oM/Kd5wlAMSIYMHBPF5G2cBXR7CyPm4nwv21YmPOOhv72OPhOLHOb1ak1cKJ0tpkFVfl1tVzydJGneMqIpuW0yxgcyHG28z/wBZ+iOaWtw89aCPDzyIW+dwvtYhIPW6oHLQcFhpVYemcqb18R8E8ICJshdAXvnncMI8elh9xCXn4+i12iVAdf/n+IO0ECZPpUADYxDIA8NpTf8a+zg1JuxaRBZuDIfILStSSS8wg5izvakLFxEr25abr9M6+QttYw3e2+xDpkwTncpqd6j7wFWw4EMGijS5DVmGiM6tprx6lBVmCmuTsLBldBLMdc9CuP+OWDfcSLIUdYj6qg3H9j+gEC7EX14h98A9iJbhzNGVPIRF/uaj2rJxb3y0af+ZOXmAsElhPiUnCQUHnfebL5ETOYogR4lrbTWwekr91sutyukrinNZFe6UhwGhB67VfmlZDN/puKmfLcN6+9Z0LhQzNqKc0aCvkfVWyHmhwZT8BJPmOmofTSumsO9W4uS+oCtddmiqierydpNTo1hbtsSZ7kYgwlHZEyHXNJS25q9J6yDYyX25hD8qoxuBwtjaY0TtpMsyS2A6iyVm8DXAsVCK3s8sGhFpWrXUMrwNYtZP6MzpDPAjYXn2fYGUvbAwzp8ZBOhFuqJsz/MZhPQgCfpSEZSuCA8Z6ahXVj1BkTqDCORQN26wqoi43q9/zy8qNIV7SE0UQX3d5FxhGFGKTaCiduHnxfmCtNc4X/GeB5MWSUZvc6TaqKp6rYmh643wcIc/TNGKKmIYQeIbnGDEJxQERv72MPFnRYi9pn59fmcO//c3/FFWhV0mRoKnn7hOR3vuPswsW0dKPCZ/tNN63PjcLWZOCzTRkrcJpfmi80wfsD7hzFmFJFq4xf0UqMavM0YZymo+k2AeUjWBiV0ck5fwZR6b2EIuKBEptoNB7xAxzhFHxGpZ2oMzFATeHDG1N4rxEZKEKXrAr6WZ5ORS8NLCEpowlYHqp1DKZCgZYbef6J4n9ZuVxGwZQ40gsAlIvHikm08CjGDmH3Fd0O9yViUJVeBW1iWOlEe7KdYQA/Nsc2Tdr16M7S6Os7Gate7M+IFXOGYI1TXxPOBAj9Rz51eFVASAnLpYI+dZyWkJ1pnf8hhNhmRCdo8QaZQwVnzZ/fM4JXy/wI19qpoVCzgNfAvpFYeCZHjW16XXgvAN2iZJuQE+rxvswyjJLjKtN6UhZ7yo8W+YyA76fpBg8PghJT9aY64gQjh8EcNrYgnnIxPWxdwbAB9QbuPpNkJVzDDScq6CJdAeMwixDc9EyFWZRBO2tPAVLP8+xf880ZUF/qDnXQi+wWEVZNSNc33/LSw+UnQamqxBhQzxix+IkQ2er62eOvvs7OJuIs7+VgJeQKEgriht0+BQGmH4L7yXBEK4f8O5Jqdi/Vr5q2C/h6PNr7wdYSLOCFjKuzXYyUWgx1OItL99Hh8Ey4KKPAEaJ/sZLF7qn0W3d7joOJ5AdqMreSL3n7jGKSC3gnsB0Z3rGPWFvwkGuQJuLRFxgXjWDs4Ci6Acc3aX478gBDc73uGIujCXl7eFN6kqz+YBJD9IcCPB7+hIHxC7NYAyeK5G32S3pv8p+yefCUO9MTX6MohVuZPR/AR1Ah5RydhKdJvFqGxnCqd5j8OFsIA86Lka/6jLZcUwfXiZz7YYg14/zA5ThapYOToJPyEhTaxjMiiWpM1X4nUyDfHN/get1YW3OKtKUlQdWEDsP/AQU2ELnVJbeysKDvkmubm0DshsXM0HtS8D/fLhnFpope3vuxTSHB1KcsLHwTPYyotBSHLcW8KFIe39+Yg1yA8A4d+RLK+y3tnpwRNYzcPo/EltqBT0QTHxcqboIPSlTpCD3NqAfwyXqXW0lGwQxi4AwZF4ELPPCSzM4SaIy7Y+2k9990u0fvhkS14VO+VNGWeQcfprcpUAA=","assets/be291fa115c08a3b1a9.webp":"data:image/webp;base64,UklGRvYMAABXRUJQVlA4IOoMAABwOwCdASqSAHsAPulcok4pJSMiNTrccSAdCWwAvVATrAefKOnmPy+kbX8/qObf9b34vSB/kd3rz3nnFb7j6AHnT+sT/krWAau/AuT+2uZ/xT1A+gBxssyM/X0vZkUnEbe2QK/ylS/TAVE/3nznWZYIaEkuVhfhsx9ApX9RD0R/2Jjib+2RS4JUN7ueNmYkhr/4lH9Dzuw3VHHg4596diavrEt7HJSkEZoquUuA82WUJ6VBrKL1sbfYycu02UBboaQrttIO8Nfa5J4Dvy8Ptkluo3pqoP7YsZ1sds+fN5MHD8wxF3+t72Vk8/gsqT0GOv6EwLZLLr/4dS1WaUZlOgj4tl4akt1pt+zuNDdRMr2bIMTtMF41/EmPBVB4ofd9jh6OblfagMLTq+FFt/zJBBSRqY7jUySmIfdcDM2qvKsyj+EZ4TvtBBqOXgaFobX8wAJPjjGiMmv3jVuK3LpgXYbhAP1Y0Md2YuWXMVClEm9IbNKaOgLkxNNxY01SYVevN1fR6vRNJ9fw5Xi0706fqYXLZT/gM9InPYyq/GPoABBOx618Y87r+CACbpFUy879A/yYbVheDhIBpP2G0PB6UE9kkdxWUQdtjl1Odce/4bgXjQ1wUwVVCJkD9DYes4ZpDCUF8+3AAP7hXaRn4+TJv1CPq4cjKHaB9BApSJ/EzbHzhYE2KFyqKIvMHSZrIdfP6gHDgUq/virJS0AL6fFs4bNAsgRPp7qWXK9mAg8uQGBjzpXmJejn9bY67fbHj87I5i2j0xvt33HvglUH0jW1LBpVBsZJfUSC1aJ/8m0Q15HV47vAtNsDwJljP5CAKG7Mfe2/OlvuB/XP58pivybIFn+EPfrgYy9oBq8wRP5lYf+Ukq/SMN9wsOBfQPN2qnz/HIti1s6WqPI0unwf0psQxV3DNA/4aMFl3PFejgJ4YK3jzuO+N1hOtaRozFsoSKhEVpkLiYDAV+Ugebh3PH72JptwAN8fRStyVJ7n0xzQVvkvaGfcvyCeUQJBauZLtjNqzD5ikHmMIUuJviPmFIc40+S45+f83xjPZkxfTTLRD7K3vDDgeikR9rcamhbWtuOvcH14winGnZKuf4Y0f714pYW/+gPP5dZ+CRJ78HS4eSoX1AYVwnj30bX0Qh0MURIeIPDbRVvv20Jlo2teyChyHLTVCxkpgLHBTISagb0+XEI0AUCgYI/aUFaYMG3uyFdwLk8DGe+5kxpYxh5sp58LEoC1hunchJPSeaQcGKJ1Oxhyw4x5FUFhBUs5ZXWSe3sSSIUKWaRrj4iSiBxfVL0UEPi/ygFibo9ZEtqwmeS73VTO0lvaNXwJ+DsVYH7lb8ErLygsBshg8pm+PsiDawjfvWHyWWx6+fBAZNts8HWqbjFeBfgIM2JbS0WJJRPn3+YX1Jd2fC2Gp7hR1IidKtrhs3tTwFIMqQRqe/exUJKH7bMEJT2cq+LZu0E5DTU8byHy7bJqMGPD98tfB4tQ4AjGQ4CWrm7dwKdhocLSnSeIitNviRaguxvsz2ORmT+TnPlqSfjX4mwYRmOhzCUuJl5V+GbJatXHbQsLBkr1275Xi1x+At9iR4ByE3eUGZs7ToReUIz3ia2pkao8EggFMIo4c0c9ftKG3DBYjpzRyLotfOaZHDwzqTpHwIYZUUgYFKs5q8wpF+9iVB40pDwSNYFWM1p0F+jy92byr1p0fd6Y0td9jL2+JPMADuReMjBAItnOeCzKS4biylmXqoHunyASiqNH/vPsgIEJI/re04rKYyfc+RLGYfw3XnSU7q3VAeRyVInLHflqN8VionMElDPzkz+ZPEzS3VwRtgJAMuwGT2CT4es5chemB7/tVQv67gF50U/bIVyArcrq0lcVick2X6I7Y7ABxcSrPYSKNoYUm5ZSYhfXkNoIqhOqYf4Ptsb0sNXFwm9682UzlQruNFEuLZGvGXT05OUSXJE70TgeC+3JaiC5khInrZtNPcy7GyF5Aa6QNz4WGBomWvE0lCJvUaInurrwyrcM7+gdcNjPakkZ3FVPPyJALPFsGolo1kljRyGibc0IP1ngkIPJ4o7SMHQOINDJXlZCHjoqzif1Kmwt2menLf/e96BpPtmr2zmF0vxTwe1KjtCNyTuluxk6kwI07cXu/RsjRvhXNF2jn752uo0YPcoQaR4OCtyxyKIbQ+0kq06SD+X8w6DkT61Ts2SJupHKalw85tWTPJcp8Pi1xmVf42PDjhO1bdQLuLdusIfRWkHmwVwWYlF6b9uICVd7vpda++X0+3RaC1xwFPr3JHejYNcXHelVSuJM5fZn6dkvXWkN1LU9xvBNTSd+yiJBn3/hizDU54NxdUdn7sbEeqCymtZCfFwV4g/Z45FSKfd9NrDq8huAojQ9/w3Z5k2xHouHdEHiHYLaxBAhZ+aAhWh5RqtTZ3AjWrhVkHawp8C5ocg/FD0v5HF/DA0KtOLyE/uSgkqYKBu/AHYIaRTKsGTI2W5e0GOFNDbi5cMDz+1UuG7ZweAccmXNcupBwuMyv6Q3hGNaaYOHaoG1WzE/kvU7Xn3EukzTWzzOAX3AnY/nBZVHzHdv2ZDDHQP+Hzqdcv4dFX69iSVnwn273dyj0aoD/MpBwKa27atxTHUEd5NyCb7Fi3scaYqlDwoo1OEeteAwGgvuBeXP/MNEfxPIXnLqexKKFvAM8dztrfxrm9j4Lo/2RR3oIMIqAhkE6HIfzz/CyrUDuJFNlw5RKpnaEio4m3qmJl6Ohz4CSaqS6eX1ToBfHNdJ7m1AjtQ9A9HdJRy8JYpQfbeOen7XEkL7wYEpVvWGGtZZkygk4rMmQiAzGzTsGZ9NT0zM45DLU3rNAws+v1pyBRLu8kYyM0Sc74cZOVbyhGh90iLZrwetPfkXF16J3eXuzlpC9yy+2F4sbhxp1Dg6QFmf1wdVVx8rBBOqcYrDeTR7EAc4s1vloJIVYEY7X30BCalylGbyUzTaZZY/b4x/gN2XgEJIC92Cerg2kWh14oZba9Y+zwQqMAIttY9ySf6yD+SZ3YO0+/+Nm1I60+RpBnTaYDlX4vIKaTGRjc66cK1U7sHr23x9MutsUrgwnXH07rjlkxOpSGSgPQHLkrOcje2HPRWVB37mShXilG4/X7DQKSsY//cnq9b6F4itE3ZPec9MROE+T0MrbPozmXoESsH/Qtf4QW/pnBzKj72CFbECX1n31IqtftQwWVDNyI9e8lS88F7tado7Gi4omTVsa3aEARPyqEBeWSc/VgYCRaLrL+qia1QRHfe5KhhKjZCCnF455/z7kXXemfJY7h7JVJrysq8hl0eP5zVP7CSY376rftIUX5P/ltEJDu1yBETaq1C74/laxz3WO1cxWksw0NTg5S2uSycoJe4/wa2Dy9s/kCvSQJ7vTEIVRwA7XQpTOkwqHWKMWksHmWAIW1fRx0BKvXuyk+CQL+8Jri/93nZdRIGjTaMRhp5KcPjSByD3XQpuBErebXjpFz8Jdp6+KmocWvhIAES5mfQGQ4ycwVifsbi4cSRZgdE/gyb8FZF7t1qik+foXSBbQunck9/c7rN3RVoGMqAewNAb1fy9m3a6lWOkkAQLGkpETTa+o+neyyFF3Mc3c1w7/CtPxA1hTIoKSNv5x8fdvHZYa1tBIVt2zBiFN7NwvR8rHc9MsYZNrDKDzzLb1ZsBe+DIbd70ouwGLnGvAHmV9tcyyTZA9E2sWdBIblWKPwSDJFmpHg0vYu+TNs1pnYD5mQHEQK0cJoYfIIDmSKnB7ZT5DMRZp78PRTsKYJ7fyYD7uL7CFjpuIADSckYsdQ/6/dRG2dGJPqurKas5UqNj0BPAT9tO7b7QSHy7eW1waU7MD44qKoP4npjNgPQut17I7ok7DDzTDPid6YE9WDGJvZZUUz2R1VL+vxPjbKQvOZ3tBm9CXBsTST0y1+VdqA6NMDvWrPrtS9ZwERmk/rzasH6US9pqSB32vlL8/U0uGtEFxgYSNE1paSnLHpIcKwKsvjPkTx2xpDLUMUu8FzMVkr8MKzmfDzX42HM5WLOruQrLR7/v6ErshWjSPy1nE+ytYkDDv8blmBdp29v2MbG9FLPuoTHqYJb+SD3L7QPLM883847Iagn6+vJFVK0IrgTrgdweZzX8uDq4oDqb+GCNNgyaJg0mazm1sUmPL43ZVtzLQWW5bJ0Bt6Io7CJPVpK4uvb+qp2aJx0Lo77qt3a+1ta66TMOCw+qsjPWr0g5v7U+Ov0Z4F+KixL1KX/hWQzOLZyDVB8Wmr5jUFy9+yvvRSYrskY2Vj2OJ3MIhe0n/29Cr/ax0QT9Tb45bkYTtCf8hit5m48MGeZgANjuiqzecI7WYyuTXD099djvMNR97luFBc+1Um/RZb8PC39+j1Vs40ooPlaAQqiNm6nMLCdllFW6wFK4bfNOAAA=","assets/d008f080b1e15feae22.webp":"data:image/webp;base64,UklGRowHAABXRUJQVlA4IIAHAAAQLQCdASqSAHsAPvlysFMqpqQiqBTbEVAfCWNiZhlRu5OguXxHgECM6xj0t2pUbLTSYHCcf7xF0uB4y9XdJOAo2fe18jzMx8V5MB8AecujlSYaB/H8e9AIu+W0H8jw+uizvkXNlDkMkAMN2flPb69haeGajdJ87F6gCkGbl+lIR53P29o7Ij23bMg4Rm+stvUpkY9HVSbo15KXNWPnVAEskozfZSsA69cvg0VBcOj1vj3V7rbFK6k3Py9pc5RXcgLdGtYanW+N7a3vQSe3MefPXqC+44UKZdSTaqFaLKV+ZO814ICCDmm3ZrRRNmgWrCqA+7G/Cy3hOwyRqWgFFAIc8Uyr2NkZJfLgTyfwajRGwAvG2DHgiKwZ1OS4ixGCeIwlrO8W4s9JHRwVuTM54JWeTY6VRmbphF68m+71ifriu7h2/e3rYvYBK7xmnihsioZQbH48jyqv4hBIKfyVwaLac7fab8u+EbuO/hgza7pG7OAA/vFm0//9V8Eyely9cE5lveRcF3taAutptXQydQ+rGNSIyXnGqBLUMy/Rp6wDGF+S3mmO32+HYeQwwNSSFWqR0phqjxTM4XHBC2aPR1BtOSXhcw8NY3YLod2/jamAZkkNB0UDivreLf11od9B36aKzH36iuTZmvDymk1aqJzbZm8onF87IfV/UQVWpOmm0YxuylWV2HuKLFfFF/DFODe/Dnlw8SDcIYT2Omdjwe9/ls7u3DnZe+3Zppui1BYI/HNGdqr3d1Z4+jhAW7HMd0wjRK22o/xGLtsou7Fc/qDsYLEkLkCZY0tne0YA8jy8UTH9ODQ4ZB9zO8OKfuhQIOT5gwgpFMLqf6MyrbLKjQnpBZbF3rDqFPaFz5Ss3HCZ2DRkyDRLv100qye7woQz/6MKmZsuIutzpxgXyMbUDJ+b1vzf2AtnaW/U99qFCam8T7luAPi8gCYinNwgu3Fs7VGhmlK5IsTn8p1qxCq2C72qcJ5JKwXdfNZKuLnxhVeZ2qTe/2nFjMEzMiT+bjMrZV3k/GRR/ngfIfPOGuqrD58PcBpZbF35g6RUtyBssrOfTaqRyfKkmhGFTL0KtT0iFbyIMqsyHzK7VQOCYqDGhYvYw2q/Rb+QrbT26DTPYRrhBQuvqd9xo6iBXZj7QzdimRjQ26csPni1AZAVAk7w2fvkiANqbbCRtOdfm5YoAZet38XDdtW4ea/iZ98l6vw+btIf5v0ondLM4EYhBASCLGySLbPNqWSrniyMZZLtMUnGy6i1Kck734PsG1/xaN8n7f3N1OsFaqhZ1lpvcbgmXhluGqpCs8bA+tv+FkmtVG2YFNqHGRlKMcW27yq5mj4jOcCoBVKAFfwY4Y5fiIC4I5WlWg9hE2feUn/clKjVd5hIId06yCkrdlmcFW5Yc1pGwjW9QXV1Crq1N7U5IWqszVOFyABZg0TwVvGHtUES56PEeeCJopswwuKcExI4L0DFxL3ZxxFBAdxgjca6GUG3yypjELBCbhHARhn5I2r7t1BSuH1ggb/vHV3gev3wS34NVp9+WPx7thdj3GObhQsS6wI/udgY1uHKH2QXtTjh/l0cmcCrthgB5zbqW72kudENex15a+Jrh9P+zaYm5UBM/q7JUh5dAs4mlDR3lZBD0wvsQnVtByhsAAIE8OscZIb3JXP1pprYJxex2wvcIrCZSsBtowMiApX+huBfLsOfJMrjUiW3P7ODFE2NpY/HtqgcPdvNwE78CGaEXKkQruZ/IFTJdSeKVECM0kX7GiZ1FVhNUpDeuP+6FRF3XdOgJDmEPUerlXhN56eIu1c9fl+iQR9qqHorzucqHSYcmMcZRDRYuHMZLVIn9rO2ccs7pWAsi1TLckzSm4wgI8bkpNV0xYry9wjHAMd9CXhwqwAOzmaXTBZAs9aD8wzlspvFKJnyMXwos0/NBjuqUAvNzHd/LWZfUNI+KFmZBJwJxfjwwO60oF86ZIsCBzcdIK7vnebGZ96IYN0g/hWgIxOAf8BaVWvbDKARJPuS+XsHk7NIROtFMROVH9V2oKn+mFrclro//vPJV70N8nZzrF+PWZ8mVqbnv3F7F+yuHeTk+vJRW7B9HKUikFAI+GXPdafGvIV41OMjiDTjbnt/Z5soZnjkn0CxM4GOZs0hO1lH5QMuBb+mdJspsGIp/vS9cSurvx6GT+lI0D2+htMV5ktBK3IxXLWx8Y5xvVWFyjSAzD8ZS5/S+Mp1CepaoMz7KwkyQs/kA5qA2koM2r6DWdhSeapQ+FRP7szs7d8SMjhgS8aFYGtyDtRe2nEZNtaySXzy8VullGRJitp8M7qNnPqcKJ1yISCzkADCAov9EkLlC4IxFZRja4XtY5+oe0+D46G6WRCzEoUMamMZklR8upaDM2Pbkbdxf7XKAd17d+qGEHaDdCyQRbGKBv2YxBzo91CdA6ViOZHkOw1+pr4K8IJbaxCisAPTY3jitEi80KD1Zz8N0bIAKabpQJ+6vbLDaImxdsxV/W28VtCMCniug/3dN8kK2vxn2YC2vGKZjlcKFWiek5B5mDefHps1kquJhC/i7ACAAAA=","assets/1c0a3504a22f0cb3467.webp":"data:image/webp;base64,UklGRnIBAABXRUJQVlA4IGYBAAAwCQCdASpQACQAPxF4tFGsJyUirNK8cYAiCUAYmwQNzYlMp6vMOLkGG/+vwsp0JZjNQv7CLysq7p76Ss/YPWWNi/MsBFfYh3qCamI3KtP6j+SAAP7aVB5GF48uECPYSCWLNfO+Iw1wQoeAzJuEJrrYVHwlJ6NAwMisTRBoJr6Ri5De8PJl1Z+4JHmVEnXipvQxdG+Hjkf9C4JDWqvgl2GDS0dyK9JzrOJg5lkuAPSiBVIIB6QVYzbdS78YPOGCxYSpGcpQDAwd4eQAQGfm6Q34C45WsWS51ziCoS8r0S1yb0KP82g5wf0AtUIf93wlbo3MVdTOEkjUkoiugWGczahKlVdfpRHo+stKNqD0B+blWph1l1tpYSThsmCLFHA1D1YXOK9yPKKIoW+NC+jx7foqem8KVQozKe2Gy7cvxeq17cJC5/e+gZ5RuKfRM/bhlxw0Wc7VaE9ozQwlQm7lXtASlXbUOoAA","assets/5fc1f463cd30a7c5591.webp":"data:image/webp;base64,UklGRkoCAABXRUJQVlA4ID4CAABwDQCdASpQACQAPxFwsFIsJaQirNqriYAiCWwAvkAIxrUVWzzuo3qx7zW+3ifNlCWV9Zmezf2IyJHgLB9L6mxsXGqhtaC5dk9QZqkRZUM0hf1RZhC4kX8zQXAXdtTAUitg5tEuIK59zIdgJEVrR2slOitsAAD+b18sFziyc4lLpZlD1nI9ehFEP/T3xkf1q4E355XtdU+q37H/YPrq3MvR9iy/vBXLasoVpR5v6ByhypTIjNWgQzXGKXWRjzs2CizQ4TNYxGhLD5HOCOde7vEcqUYzmFOfIE83pPo/Rp4tuyYR6eWeoWNVpIcgPeo/pzTY2BiZVUfjoLA8iNyzMyiT2zagdbc1Zeub70HY0EiKHA61IjlcmUyv1e0Gt+PEegf+X0METrvV5U2Ti43RMRQ5Yx+bp1M6Jw5eOeE87O1UqFhSMsUMvgpAKi03vJ8xtRfA7C3tOxxNFPYmxgfoU4U+JyicXa6MnqV7/o6mkKA3OIWnY4ze9bqOoavCKuSApk8b4f7PsnazFLHG/STB/K0jqD0nf9TS2Iv/gu2g2Ca+hQJ7BUrJ7/Co7DfmHeiJj9kQnlpjc+DsNqBOxftggGctRv689f1P33nIrFUt9ks8l8s9Mi9B/B3WFFf9XVa89zvqSS1STUFar41HJwJRg7LQlgYm2W5soILIq33k0ZCJrgwq33WOZVX6t7NFVHeb37RzEDpD69X5t7AY4FesVcRZqsg0RQCtVZwZm5A/N+Fso9hhEPn7ZqQDqA4P4AAA","assets/db668a04e57cb464eec.webp":"data:image/webp;base64,UklGRmYBAABXRUJQVlA4IFoBAACQCQCdASpQACQAPxF6sFQsJ6QjKrM9mYAiCWMAzuwXlzYRlE//pXQM8O4mIhkSzesWD6EU9V7SzwN1FFCwd541to//k9y9c5F4wQQaRseZPcxNCw8AAP7pA424ML0fetJLMjwrItcuFoP8naYPaTvnbPxpKmj/1RtPrx2ZkZ+BBr9YDyAWE5mUSnr0YSLvrX0XKImLpNUGi7/DSks1U0GeUEfOZwDUv++qv+IsEafl0B7MQz148LSqEa/z4oQy8ZS+q3E7WfC7/GYxXgFC4RI4DX+AT51cBB5jPxb57ZEEPJ3jL3WUus/xwFnDAvNheXfgyIRPUNzLzAdpaUDc6TLAt1arZL3WZ8fwHrxc3+4cCoSGY7R11HPdTTn10AYjgr3FD2c9rwJKqqm7ywVp4qGAQNECrcynJ5BdAUYLQ10TR8L09Cy4W2k6GWWSzXovI6qqEdSeM4AD0awA","assets/16363b59237e80eba7f.webp":"data:image/webp;base64,UklGRu4BAABXRUJQVlA4IOIBAADwCgCdASpQACQAPxF6sVGsJ6SiqrzMAYAiCWQAyRHdB4cthYKsXcjBBqjZoZOC2Wxj3iTdPWBlUNlOFW8td35s+6O62dP27d5u2ORWZBQxo/ZTvxsr3RNYJxDcJtRRM1AA/tzbmkqNrfuOnKzKaySv2dMvHxnELpzaJ4GOTo3cikCfvvctUmTbZaKXxOC4ZcQOAsk8zLkMP8gYpl+5U0TQf1xSXNGvobVCJwZtQ6t/ZG3IiXBqoULmyTr8UYgoBcwfRVGOEcjiKKOxl5hKQ+z/QVTLkAQrXINvC7xRPq8rwaKd6TcwAYYO6ALbG9EeQj8D4ud6rrQPQsylPG1Uwq6GbfgQNgABCdbGBcJa1m69RL5jXrBo0p/VqXO5Hth0vsMRv1iuP0DK0ZBszi2lUNs59vL1q5T+tfOOGyV/t/7SW67CsnNYZz9Ww7ARxtM3kww5pUjzDxkwR5ryb3fVdGT8HaZF0oJbALZbPI2s5L7pu36ZdFuABgHKBg9F3+MXxDtwTXXlZ6ZrdtXbjLr+qPYAohCNEPag1kxe8EGWVUfD1M2cYt+aFvb1QC1DkQ0VVmOYSdsDVex95EFxM3g20t3b4wepKtQ7v+yLVBqQyKCaQDPP062/c4W/6jbfDrRYXCyAAA==","assets/803beeec653974dbcb2.webp":"data:image/webp;base64,UklGRmACAABXRUJQVlA4IFQCAACwDgCdASpQACQAPwlspVArpaMisQtpcCEJbAC7M3IKaEyrIbz8zCI9jLUqxDrVWI5M1IHx8haM7O8kqHkHrqMinmP4n++20d5rksKSns+Fc5QdTY17/y7A+cLUN7LpewaNGh/O1D+wF4VOMLWsXd5w02GW0A9/KpzClpGmsWAA/mTjej3TGxTwXERxcO/m8XN7xrX3OLQL+BZosAUte3AjzFDIt+18wGXqJFTOhnygtdlUJLmUETJxYk1i3yAtVnPvEb2umxLqYpQVojCM66rbr5DDhuOYZfQrc244idBzN/FK8aPhOJ6ep/qeJRZoN2B3ZR+Os20FEgsJXtZVm3N3AwgZiUSNps+bq0uzUioQgrrQY9eU4a4N7scYsU/7prnp+jQNt3S7MdqCO/2zfCXzFb19aL1a0VxgNofWiPszN9FIRG3AtkGXwP/XdOZv+iZJNLs/pUYp68wewi9n8RUVDKhh34Z7V2pyzU3XUiM4L9stB1wGf8z8xeylNOXoAs79eATedk3OKACYJc8lOfCQrx3MpiP+FfmTenHY0PMzKmS+IlHHOgeWo0ZPIxPApHu5/h8ISpS+ygFVjWLNGxNfde/ng7Y5s7LLQ05jUt2hWCGPEBSJUvZ43A7+JvpgaQ33ZbO2IGfbGrXM6TrD6HOtZXetHipyOI8ZkcRGpJP1d4goWvGLcpzov85MMvcCCcKEhowloQItZmxF3CnmBY5oNhMkWH7WHlz5Vki2nR5sk8/TXDxp/h2Y5Q/oeUJZyvhCN88VIbR1WzSypq6bleJclNFAAA==","assets/b0740e13c5cc3c680a4.webp":"data:image/webp;base64,UklGRpIEAABXRUJQVlA4IIYEAAAwFgCdASpQAEMAPvlmo1AqpaMitxxskVAfCWwAwn4TWZ60EO/pGZv9b34/OHiRNjn2pC1U10lqGMVzgdUsw8L66o4ojrdjdW9OgNkNooHFT4yYZEMNNURs+XB/dwDEAu2kOfkql1JKf097GkgNTa+GPYyPdSuwtotTcR0Y35sbdLFTAElwAGq18t9oAeCXNKnLAGpf3kfkIcZLoUKfSDKkzwMHBfkLwNyYwMs9eXSxcRKQ/yIN0UH8MIAA+5quU6hBt9WkpU6BGrrp6mPKabVpdXPri5hekNCKhycLBp+mRVCyDuZSpW3KDqOejZSQWyMy6jTeB8ceF6TLKviXdDbg1bl+V7YyHsMyf7gTbDqxZ6Mx0xxRPQP0TcgnsNvMTUp0qWVe12opnRGrwurHxDvSCq3y+xWZShZVTO0HOnC51bDw+3OD0gqf15EYxdyy9QxafeTNpr2BZS7TB8pP5eCbgSRqPdWbuoo0/W5B6FtTng0dO9HyedhMLYqKikPzjItGKysMCdSftpFDdQnKIAfJhhIo7BhOOp/PuwMNC82howvUdaO1cixmTDB70dt2/nF1MxgTJGdFKDzCM1hRfKci07hpvxd0Cga3qaHcI0aUpD09v1OyZ5GBiG2wX8a5bDKl2hpvLLG8ZZWm585JFOsEtZAhYbhrYf1W+y4t+aSaskGklmwCZB/EfjbgriRIVgZodYiqksK3e8tDwpk6711cxazXGJ5s5+bC6TjW1Z7BcgIIxFldPaWZAvtaxZRvgbvFdbNMwhKeqBXw1T/DFFa0EKrDm4xM2kRpaURVX37GqO1XEWhh6lA+Esqsoh4l+JKYxLO5AOryftiP/S91GiwXUYAqGiIJujweHYMwoJoTv4mxke0cm9Xre70H6z/KaHT1kP3TnBxxV08ENutsTA/cRE+IJjQXz/dAvzj7lV0C4m/wyrTRz4mRtJkQHZhhS15kzaDdPgX02NbQBVxvR+AEj7SQq6BK4L508P0tfJnvocRgtN4dNr5QHPF+kHNkZubc4kABVIwxAwdQfdaqwlliHLtRa2JTHKA2mkDBZYAAGeD7do8fJsL4MwundW5f2QchjWRTM+hbR4UerISgCswfulzWhDXQr5WuSYE+ZHVlkstfPWLLevFxIP1n1Vrjzwa8eEgW6on871SX1xYkhbFSa2JyLDa7djaS9zJNuHmEMV0amk4BAwSDqEw/ZTCWcReVYRLfqjPSOm98oEW1udVL7219VBIwGnEVbq2KoYaf20+1MAVrS0yeQz3pM/O74DXORCDDRUxIgs+bX4mANB9Qut/jHrf8n4Rx4HX8TCskdmrRMXO7W3fIogi+QNU5EcQKIX9E767KejFlMOtks/SzwkoijVKlYqNGnU0B/EE4jEL/M7GSM3N20RDGhvictBICzWOwzaAnZAItqLJ5q4ds8C5M/E0ZckcbZxx4kjOFAwUBUtKV6MBwfKZYhCqwOnydCeIzum5g83xizp1kClMWCfvVX8GSpU4IxTewUahg5YvCIDlBRqlhffb/4/sL8+mEVTSYAAA=","assets/33c7b573cc5389fd176.webp":"data:image/webp;base64,UklGRroCAABXRUJQVlA4IK4CAADwEACdASpQAEMAPxF2sFAsJ6Sir1qrEYAiCWxotk7jTZtbVy2p3JbIL0hrNI0sxF1XrTIyM03HagOLUvouaqwmV9uTSUrUGtijqchYPZb7grSLns8aonYkliv3JC9PtZQ7NKhtuPjC3h9mS4g/mH60UfzpyxhII6a2IR3+kuy3TrUy6LT1w07rqob3MU+qLTgA/uw3GpzZWnSsXYzCG4Af2sVPCHTh5ZA+AWD6OmTnDgVS/70ihDfCzOPXvhJgVBwZIP7rFFmIIoyuZ6mirXWb3FuggBKUPDvayD8EeLCMuqYnWoFxTqvkquBWBtLCoRzH8csLtSzEJuL5RQaMnWiTPbGPhcwOJsQcN5ACbazGE+kF1Cd9H0tK0ns1wY7Pw1TWCBPBcsMm1UgC9AuUYTg5HSWEDj4YeTWI66c2jrHumin245b8D197DBGrHDO9E2Bp/5emGmI2kN6p4KH0SEyHQviBM7PHLgPLKX0XPppQ7m3vqpMkXHykBdai3IAFQbHxxmGPoG+RkL2YDK9ez3BM2EvtAgcGyCpAaOaTkfBPpdkfSMB5Fkp4MuJWHTKMBYtbyQnnKvQAiq3aO6hCB5fBb5oY8fnOOFoTi2GIgqKZVJh2xk169RjG0RRgpxm1ihkPgXfIn1jD6NTLMOW7OyIBMBvr8HBvrKkEdwyOxWpzO7ThjNplGciCgarb+evPIR1+43nNf2KRveQjsX0ilN5EPiwKA0Lc+v5qpGR9cHMbrlhxfjYOQMJ3QTC73QamvYNa+oAk6BGgx13Da2OCLZzG5dD0A7GiEEUf8y2LCzJvCA/Au4eM5ho/ydjISetUNRBusg/OwAnc6aiJn4Cm7ImFCqbBkkG2O3u10mNtixj5sTHhUSeNGXK0TUbrTsHXKHu46ZVLrqSxPB/eDHAAAA==","assets/dfd1d98398b4faa940b.webp":"data:image/webp;base64,UklGRoACAABXRUJQVlA4IHQCAADQDwCdASpQAEMAPxFwrFAsJiQjMLnbUYAiCWxrlVBwxSAbYW25gUbeqDDHIFUyBNMMCd0q1OFs6dwYgQTIXvq8lX5taSLLoSPvOYQGBGumOAgNIQKtYA8on/zMQtuI8VAIxzyAgtvFOdGQEFT+XqWGnMM/GIEdv9dchu2MAg1TwUr61zrxhgAA/vEP4cI/SXQajxqSvi7kUHWD23ux8IL59xKq3nUwMC8SdKzPR6yvcs/+271KH9M5vigPOukgxpO+I+TPXCUy2VhpK70ejGBOPkDaGBmroA47kjo+4QvbqUG+wPyB9/TSL9GXHivRT2UAdmqA3xGFDImMRlFG7Q0aWwc4oCe++0S3BfZh0xciCAt4xksEiglB6JvjCD5+Kc2CxCTkfOQYRYcEujnfS19pxWMKcsfumbcv1Fcojo6G8IO8ISZUU1Px96QOfbiH8F6Rfsv63Dsu9gSfBIV2JVnY0MZvyqCIKkWCqHssDztdjmddY4KM8PVtZ4PnPOyYBmUUzynnGBBo5qT+JJEpNmdQmdvbFXIbyy01OuPaRHOfcZJpxpxCor0VVYIEw50OEYpVVTiUwZCre3GxNSMzH04UxBdvIYKaiinfDmPbdvRzc/IPgylT4bRxUIS9MIjTT5r7jEVNQui1VuZRAqj7d8noMIujIdWn4/pms/7v5ytofTe8bniJkHqVD5RwCXafHzaxBnhnsB+XNTl68UsvZSex7HUCZHHqUg2+Q6pnSOkcvXlF1bleBDJaYedCYQZ0Ub7G9S0il6YXOqY8FIWKGTQp5OhqJF3LAHy392/Oo4T3EjwxvcUpRP6AhTYOo4V6QqOzUAAA","assets/2a407c70c0efc1f38eb.webp":"data:image/webp;base64,UklGRuwCAABXRUJQVlA4IOACAABwEQCdASpQAEMAPwlyrFArpyQisfpLoXAhCWwAwjxRUyjc72+lXbs8+YzctioOPqUxOmJRr9hAgUw/PYdLq/+wYE32QO9ywZWu6wMFEd3pPeITSWK5osf3iytzj9RGn9v3fSlmjNP92rMbBtuDLW8JCICgEots52kfsJEj1jIPSu/sXtcr4r6fgds/i0KrJxbErXDUAP7wjW7vc/HwzAjBqxr1JVXZ2fA4eLbDpROHj3sFqsmncSL8RqiDHNUsmAb8gEa7FkJc2F5zm7EcpRdvBkzH2bmrC1ELM1mo28ngo5bOJK4eY8kvI4iWWLzJLHtcg7BfRo4l03pY3X1xRNS1x/tI2SVF4whvIhy/GlWN0VH2gUUidD+xQzPnBswyLIhizmjfU5/mTJBDifTocEt63YJR1W3mq3jPApqg6FNWVI1hmMurbf0ZAzWaLgGSq1i91RkyZtzJB/E0BdtsCXB836404U15nbf3y/FZ0qP+/27KCnwsq6wHP+IXKhy0jyedbK7Rjv5nFrvTd4zbjf5nfgtcm7uGTUbP6u3z2tZbaSiH+mZvFecvUaidjqK2QMTtjGENnqVj1NtF9UfIhGdnNgkUn7TBi5lVnnfw4nU23nOtAZo4PVdokmaCvJSkJN0Kezmt/qxubv+oAdwEAtlB+wlPZSHlwK8F2D1QVYyIvalRl/2V58kKRnzcw4UHhzPTmQNfRfyu2CBtlaxM5SQPBVyBIlQZ5OFN52Rk+sSUP9+KLOlBv5zS5s2wg3JM1AkJKczHLMy7thLoh0wwujeZwVbnaPtFUywNXBOXqLqbBNspjM0xTfQvPn4xlApFw5tbF6DMxZO0Xep+zOPslv65K8wu6F6wT2lqQ10I3dn650eSA/oLqPt2ToBnejMpJbCKz2ICkjwrrkCTG6VmWoQz3UjU/1ua+qdu1MVhu2cKWglvV3bLT7au9BIHy9YW3WKISnx0Ch9Y3mBZU8qgQAAA","assets/9cef274746b243592ef.webp":"data:image/webp;base64,UklGRrwCAABXRUJQVlA4ILACAABQEACdASpQADsAPxF0sVIsJqSirNgMAYAiCWwAshAEAnT5ekfCotMrBfvbjOsbJxYM3gmxjYAm2sKwPO3j0YlN0/F8wu431DnETlkioYjSfLsw+QPSBLOT26HdZ90ReKxqbKcgXZFbpI73AHQW9TMZW9cSswgSWBRpP0/IepLKhSlyyyUd0Va1S/YgAP70TzqGA/k+T6HDGkcQKXNtq7AFHKDXaQH/xOD9rTMdw9TOJrNpCN+Y2UesRynl7rx3Or/5CZ6djjbht8bDgVsQVpBJ/Qj8XTWG4r4D3O1RtA8VWnTTbxfZm5mCW9scQil3oYPG5WVm/BByTLuHkbsVsWh6mcWsWN/zXX4bOlgCTa8Ne+DfcywmPmvSRXUtLgQUQLaF98j56g9gFT83jCZBGnJNOr6YzSqvBaDGbonitI1DD87NGv83U7nk9m6mDkfTfGjqnRvXSR1Q1Dh7KhZ4E49Cwk8OxZhjLWlwV97eLaw3ZbXsMfVYCqHEXXYIDSGrC/zOYp9e3FmJ04SVVM+8DnMUm3+udfjVqcvB/T1AGtAaGBc2PCo3CtL0UBHVjGMgwgdShGvtmEuSpiHarJYlJLcxeo001TQ+JfZzw1HaaK/MkXTafG7oHiFdU9ogEJBUDx5ouAbgPhj8nz6J/BMREtiAvS2dQa9E5nGTWjSFuZQAcKzokBo+QCcyxMjEG7lV5j3UGvfxaRnnvSHbbC4Bsj+uBxlLNrgqvcmuj080iIuZtnAaY+ZD62ZhYDZqnrwmV7+VbsiTayF7PcnbuIJJex5CCIxHJgP+O0CjHWhEFgG5tXUzHjCLoFSSvPQC/eTCq5vOdlX+BrpD4cvjqi8/TsepOsU7woaoQLgT+pcxFJZdWKwKPKx3SnKSOJAtkpCdPS4gYZSH9T+M8+++WAOoIAAA"};
// Used only when the normal-size scene covers live at external URLs.
function showMapPreview(tile,src){
 const frame=tile.querySelector('.vista'),img=frame.querySelector('img');
 if(!src){img.remove();return}
 const small=FIRST_VIEWS[src];
 if(small){
   frame.style.background='center / cover no-repeat url("'+small+'")';
   img.loading='lazy';
   img.decoding='async';
   img.addEventListener('error',()=>img.remove(),{once:true})
 }
 img.src=src
}
function showDatePreview(image,src){
 const small=FIRST_VIEWS[src];
 image.parentElement.style.background=small?'#11373c center / cover no-repeat url("'+small+'")':'';
 image.style.backgroundImage='url("'+src+'")'
}

const STAR_BASE="https://zhanghongyi25.github.io/starlit-walk/",THUMBS={"PINES":"assets/9bc47939cc55e33cfbf.webp","VOW":"assets/f38eac2d99fb13267ac.webp","SUPPER":"assets/93e48985ba4bd120f4b.webp","COURT":"assets/804992833d48fea5ef0.webp","ASTRA":"assets/abba436d089ae6402cf.webp","BATH":"assets/5ce2c3c19850d28de03.webp","ROOM":"assets/65d314d2725c1ff73bd.webp","CORRIDOR":"assets/99d41bf3a68dfcc095c.webp","CLINIC":"assets/701991e246811985a53.webp","MIST":"assets/bb316506333bd8dd0bb.webp","TIDE":"assets/d1d5729c6d0a521f51a.webp","BROOK":"assets/93d4d21279d790bd743.webp","date_frog":"assets/3370594d97fafd298aa.webp","date_hush":"assets/0dd3e879a13506ea1d7.webp","date_laps":"assets/1acda351984fccaea53.webp","date_lastlight":"assets/60bb9d5e86a8f83a9ad.webp","date_window":"assets/eaa0a0a39de87cf4c43.webp","date_frost":"assets/179516760e19c2e9241.webp","date_stone":"assets/8be1bf958d9ba09ac13.webp","date_apple":"assets/be291fa115c08a3b1a9.webp","date_supper":"assets/d008f080b1e15feae22.webp","FORGE":"assets/1c0a3504a22f0cb3467.webp","PARLOR":"assets/5fc1f463cd30a7c5591.webp","CRAFT":"assets/db668a04e57cb464eec.webp","DRILL":"assets/16363b59237e80eba7f.webp","GARDEN":"assets/803beeec653974dbcb2.webp"};
;
const ROAD_FOOD={"香喷肉":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABRUlEQVRIieWVPY7CMBBGfR3KSJyAngaJhhZRUFBRodwiSkWfY+w29DmCKSg4QspBM3jM+GeCYZcKS5+SOOE9xk5sAwDmkzHfKaiMAZl/EVQSeGyDSFEsLQZDBM0Fn+uajsKSP4OHwx6umxUFz9fzNdTbelyQAw+HvT9KqEy/XNARJapAgw8jYIZz1Dnw8IsNc2wDgAbv5jN/P1sBdSKwaeG6W/nAxdKPEMCQXOrpxN9PBGNwcOF/mRPhNQpYUiSg69OPj1aFhHN0gQASFEVNe09UhQbXBQh1FWCzZ0sAL4mqyIElPBFYfINcQ3j/29+/TClxVWjwrMB1+IZghtdu0uIqSuCBgNcQGhZ3nsCfCHIrazBEDGY4DZmbFw72xUM0tmwnH1ossCwRr2oJWF2uk83k9ICjrHSjeXk/qF6AvrWjvZuPC25wiRNmKFBKNwAAAABJRU5ErkJggg==","蜜莓":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABV0lEQVRIic2VPU7EQAyFc4s5AjnDpqJZ0aF0VNtQoK32DBQIKYfIEaih4QZbcKJBL4q9bxw7yf4gUViTSeL3jX/iVDnn6i+t+veAtmnyzQBt02Qx2b/1z7q/CaD/vFdRrNhfBWjp1LCv44NCsGJ/MQCO9b4/2bZTUVlhL++PxSFWAUT89eNnsF33rRARFRCuEZFXjzAdEIoAEBRRALguYYokv3IqAdQmRWIAcJoYwqACgBdCyLbTaGTPhWYIRzNJETvhOt09henSZ6PNRlAUl5wSAbQOoxURjVGFRebiQoiLmgjipYzBLgA3UbS5VCSTjslBIoCILwFq88x22PBulCLb+55jPV7bTtIoHHG3i1hMHIcI+J4pqjcizuqi5BQZoKV/gRsBf/oyZ9rDRkESxRrxSZtacf38D5siFWvFZ4edFc9n/JgWx7WMDJnzl4qHAI7mGnH4/gLDkNlB03UPcgAAAABJRU5ErkJggg==","椒盐肉排":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABMklEQVRIie2VrQ7CMBSF+xgIXgC5hKfAYUl4AiRB4VEoHmHJJBKLRGJxszxGySk55VBu95OBo8lJOzK+7/Zu6Zz33v0y7i/w32xR4ZzXfO0ZFATeTq+U606i/uDbE875uJw1Slpb4RW8WbwF8Hq3bZSYcIwIL5/V3uezDwElyGo6MSUmHAN/0FaoAGteY8a94X4W1ibAjKqCoFyHNlymRQRrIOkk0OqxZm/r3TY+TJUAzGsKwu+JJCtQeC2S/XgUwVxjRnoLGEp4TZjOECGdBNfzNWyZb4fK2A5C2SruolEAsL5FKkmjreIuWFxWUB2qKFDJyoCnz4IDDFNg7SInYr9TeFq9KUAFlmSfaYnC0+qzRwVuzInSQbAFbz3sVGRFwZ0PuyZRlWTw98A6vn/yRRuSB8FbKiO+3snnAAAAAElFTkSuQmCC","黑椒牛排":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABOklEQVRIieWVoQ7CMBCG9x48BA6zoDGYWYJBIwGDRC5BoXEYDHY43oCEx0EsR67Zv9xu19KRTSEuTdr1++7ark2IKBkykv8TZGlKiF4FWQXNZ1MXm0kWJeoELvZbuq2WdatFluwrPJ9NG1BfoDIt6QQvVGuJtaQXeKHaoEDDn6dDo0V/SCyrMOEAMFQHxiyJtRdm5hzvxbqOpyGRMg3HyWoJLqMxvdK5g9L5SnR/uCh3R9fHYwzScHlszU0GnCEMYzhaYgm3VZ8USYmVfUPAkxy0yhrAUgm1RMK9/wEEbmmEgEPuhZTw9xJsZd9aIrn+yPSt4HKM54SyD26yBJdq6awqrOzN/wASKSohwF6Ik4UqfLeq9/bkib5lg4DH+JvQlR31sLxENViiGHj0g5MpSSw8WqArGuTJ/DU+4tIXKexPha0AAAAASUVORK5CYII=","中华肉包":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABbElEQVRIiaVWyW3DMBBUOUkJKiEBUoWeqcA98JUe/NTHgD4C3ILYQb4sIc8NhvBKw6V4JCYwIEVxZzS7a9CDiAy9GAdM/eeBJuFIwLB7LdEqqYS7TB/vMn85+Qnfsq1zXGPGPt4DNbGMWIOUfFvnhBxrFnFvYxJjhY7cPg4gQAECJcesa+xHByL7WmNYKAoouSW2BNs67+RwgGFTxhwqkgnUCKaHI353lrKiQA8Bhp7B4BoVBYK/HoVqEOjQPQZ31ufLa+og3FwEdwQXFi40fZaYY0AMwEUiEEX8dReyYlLBcpkSYjxnApFcAQEjtlymZM3AnuZeyesOCiKhgOcc+LoIO1BHmQMo19IT/uBABbIu2vP5j/QEclDsInWQFM+308OkSnxa5KQGRsxREOOssE930WLyzR9hP+ZcoETuj2cl4xoUHfB9kLXqrd0x9ofH5MUbrdWyzjhg8tMbrXQn9zgAuu7knn8VJdQ4fgH3UxKTNwPAnQAAAABJRU5ErkJggg==","苹果":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABNklEQVRIibWVvQ3CMBCFswcTZAYjgahp0oaGEikt9CyAaGgzQGTRU4WKAWAJBqBygQ6dlUOH5Z9LUIqnKJb9vnvnOM4AIBtT2dCFhVKAGgVQKAXP8xFu23US0qvaotNpPrXm+EwlERm3+cLKlJUVVo/mNK4neRCUNDZlBe/dwequllZU/WO2+Y5zUBRAxriIG+MYbw3Nea32UYgXgJOhbqxMWUUBlJDS4XgQQNXjArhcrUzXdw7h5ihsFQfwFOHqEVA3P0l84uYkEQBT8A0mEL2jMYq+JEolApC5Wxk382kQoO16SqL3wQB+oPqY9wLQF+ICpAlE58DXHs0gIfPoOXBThAA+kK/66L+I91MLAW71UUAqRSswj/6ucTI3CgFi5uL7QHs2lhsPvnBckE+ptSLAPxod8AFZ08dwk76HGQAAAABJRU5ErkJggg==","糖果":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABDklEQVRIidWUyw3CMBBEXQIF0EQkLlypLccoh/SwbVACJYRSBu3iNRt/IicxQliaA4idl52JcQDcN+V+AuicgwotAcF0HN4CDoMW5nLGAfOlE9mzF7I094fOV9H8nD9fjsMuSAJg0/50E9FE8lnkt9oKcTZzNnrcH2Ku2dNEYSPW1rgCgJ+ODdTcdtPzNlFstZAQTwkAA+HtdMvauBYd8DBHUoLQRGLOkm0qIAlAO1iDkOmEZ9YgyT3QmHIAZDrR2EqQZFi74CctDdlOJC6/Ve732eGav4dO4/LSreK5TbcSBYhGqltZyCEATFz29lvIYQBs8SYyjasJAFEn9i1sBkCmk+YAZN7C5gBE+n/AC5jiMWMTmw+TAAAAAElFTkSuQmCC","奶酪":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAA5UlEQVRIie3UsQ3DIBAFUEbIAGlcuqTzGm69QZQ1rFSM4Dpb0GYMtwxBcRGYiw6MAROniOTiJGSZ/7gTggEA+2WxE4C/GRFnDGgdBnAXOHaNV6VQNnzsGhiul2ghVAXYjVrC/LzDdPNPj2W+vx5DEskCoIRFaJngqW9teBXgNiyAXrrANYIUSCFFACjhr5WwXWBHu4BPOAW0XAHh2LaQPKDI6Su6SI9Gu7DYNwP0rQfEkDyg5XpkkTEVAd71zIxnLghP3iJT3vUk4RTA4F3XNIS4+S0IL334ksAWduhrCl/WCbDciN7LMH4vzeM4TQAAAABJRU5ErkJggg==","什锦百珍锅":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABQklEQVRIie2VoW7DMBCG/QiDo3kEw9FJe4hFGhwKmoqmsSqoKgouTdlgwvIE44Ut3GNc9Z9y1uVqOw0ImLSTftWWku87x6njiMitGfcvoD/7iLxzhNjxYoGP3Iz5oT9wMD7TOYzt9bPw359vjr5ZBNW2YrgIZDwrEIjAJdXrM9GlpYeXR4YX70VYiRYlBQJudxUHQIEPxz3PEQgQCBC/81F4EKjnxmDb9XDcB0EMjmCM1SF6HxiuywoG1bnU5mNDxecXR+DIqa+DREQ3ApTuekgIrMzCJ4L67YnDF0ldWoYWY6cSK7NgzIXHAr0HNxKU6SoXgU/2wL5FYo/KUIDJ7wi1XSf/yZNVqM5qJZ1LViCSrimjS++achE8KYitohvhOcldgpTk1NeL4dnDTr9ZXVMm4bmjetFx7RNZ7YNzb1YXXAEDVyhg8CP5uQAAAABJRU5ErkJggg==","桂花糕":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAA5UlEQVRIie3UsQ3DIBAFUEbIAGlcuqTzGm69QZQ1rFSM4Dpb0GYMtwxBcRGYiw6MAROniOTiJGSZ/7gTggEA+2WxE4C/GRFnDGgdBnAXOHaNV6VQNnzsGhiul2ghVAXYjVrC/LzDdPNPj2W+vx5DEskCoIRFaJngqW9teBXgNiyAXrrANYIUSCFFACjhr5WwXWBHu4BPOAW0XAHh2LaQPKDI6Su6SI9Gu7DYNwP0rQfEkDyg5XpkkTEVAd71zIxnLghP3iJT3vUk4RTA4F3XNIS4+S0IL334ksAWduhrCl/WCbDciN7LMH4vzeM4TQAAAABJRU5ErkJggg==","蜜饯":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABOUlEQVRIie2VLQ7CQBCFexqCQiABg0AS0mBxJDgcB0CTIJAYPMGhCIfgABU4gsUR1JDX8MgwbAfKn0K8bLPtvG9nZncbiUj0TUV/gPyiRHG1KlofA8QXw8GoJLNV/SoNeWu1nX5BJvNKaooRoNwZxCZ9mEAwt7LmLoCGm15ZkmFN9tPGTSnwjHfLZjFYexeAjxFI4+OidR21Od5DGvQQoM1heFh3U3MNI5DzHiQIoLls23LajdMxZB6CuACuHkE0P+3GaTAysdnA0EJsFncABHH1CGAGEABeBqEsguXhinWJmAEBzIJi058CsNY0hfS8bbLXh2CJtFlijDmX1WS3B1mQo1q1t00f7iK9k/RB2qs6ZzX26XNgIRsF0obaONdJtnfRslm8gVnTl+4i7zaNA/Lic/8P8urrgDP2Ai4SbijtgwAAAABJRU5ErkJggg==","盐烤香鱼":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABF0lEQVRIia2UMQ6DMAxFOQ534BSZe4JO3AAO0IWpGyyslTqzoG4VZ2DhJq6M+MhNjEhCKllRhfTet03IiCi7UqYoiOvo+WX47f2hV9cdSpIIlnneJbKSCIrHk0H0HcdVwjL85+fJBMsGlvDoDsw2gvzeqanlPqLBZd1SP0xraeAggRFgHgngnFyOI+otMgoYcP41VRUvwBIlnBPzaS8zWAB4LuYt4XyepT8UHMHLut3hPulVgS+88UjvCM7gy/bW+KZXBYDzacND0/8JtAsEeMxoVAEDUVLSD9P6SQiF7wKkx43FRcJYWIJvDldwB0gPAW6p7ILTx3ThjEfCsWTZXfCI7OXacBMBdQQ2PAWYNEFKsLOD1GDUDy3baw4m/oSKAAAAAElFTkSuQmCC","饭团":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAAz0lEQVRIie2UwQ3DIAxFfeyxK/TYWzNKr9mka3QH1sgIHiEdxZVRfmQhAqbQWyx9gXJ4T7YjSETon6FTIKNGNBGJzdAdTESyflax5ZW44LxwTFoeiRvOC8cubCfDBfxDF01w3rpA6b1LEN4hK2hZeBU+v+aYdEyQ1LooCjT3520PRBaOHEmKcAUq+Pq47JJ0VF0CBQOOU+EYH+C45yTFEUFgY+FpN24BJJqcIPd36bcmwZEoGIE93TuoicImALT2uroFkoiGvabSmVNAtRF9AbvFdxWC+ZFnAAAAAElFTkSuQmCC"};
;
// Three outlying walks. Positions use the local path grid (u,s).
// A rising shore, a root bridge and a gorge each have their own walkable profile.
const wildEase=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
const wildPlaces={
 MIST:{title:'雾雨之森',subtitle:'循着白蝶的林径',sight:'雨铃树洞',activity:'借一场小雨',seed:71237,length:960,at:394,spawn:237,view:[237,-2,0,.072],
  lane:(u,s)=>38+49*wildEase(5,102,s)+72*wildEase(123,244,s)*wildEase(396,300,s)+24*wildEase(352,406,s)*wildEase(505,463,s)-50*wildEase(448,517,s)*wildEase(705,647,s)+70*wildEase(696,765,s)*wildEase(963,877,s),
  level:s=>6.6+7*wildEase(46,161,s)-9*wildEase(176,324,s)+12*wildEase(502,594,s)*wildEase(720,605,s),exit:'经泉水营地回学院'},
 TIDE:{title:'沁浪浅滩',subtitle:'沿着潮痕散步',sight:'碎金潮线',activity:'拾贝听海',seed:31589,length:636,at:442,spawn:199,view:[199,-11,.017,.028],
  lane:(u,s)=>39+85*wildEase(12,169,s)+66*wildEase(248,326,s)+59*wildEase(364,412,s)-110*wildEase(461,637,s)
        -(u>0?44*wildEase(263,340,s)*wildEase(398,369,s):0),
  level:s=>14-8*wildEase(58,262,s)-12*wildEase(212,628,s),exit:'返回庄园'},
 BROOK:{title:'磐林溪涧',subtitle:'两重瀑布之间',sight:'枫树野餐席',activity:'溪边野餐',seed:41692,length:844,at:414,spawn:226,view:[226,0,-.125,.016],
  lane:(u,s)=>{
    const width=38+70*wildEase(16,144,s)+23*wildEase(246,351,s)-103*wildEase(412,484,s)*wildEase(748,666,s)-25*wildEase(678,747,s);
    if(u>=0)return width;
    // Let the movement guide see the basket's edge in both directions.
    // The west side tapers into the bridge with no rectangular dead end.
    return Math.min(width-23*wildEase(131,187,s)*wildEase(263,222,s),131-70*wildEase(309,375,s)*wildEase(518,466,s))
  },
  level:s=>7+26*wildEase(25,162,s)-27*wildEase(193,347,s)+16*wildEase(431,543,s)*wildEase(718,619,s),exit:'回磐林间道'}
};
// Land and hand-built objects are captured once. Only wildlife, water and
// moving highlights are appended to the dynamic stream on subsequent frames.
function wildScene(m,g,env){
 const {at,rand,pick,quad,beam,tri,cuboid:box,flat,card,face,halo,lamp,lights,shines}=m;
 const {shade,grove,stars,petals,aoList}=env;
 const {sin,cos,PI,abs,max,min,floor,hypot,sqrt,atan2}=Math,TAU=2*PI,h=g.level,L=g.L;
 const mist=g.key==='MIST',tide=g.key==='TIDE',brook=g.key==='BROOK';
 const shore=s=>g.lane(0,s);
 const draw=[],state=m.wild={};
 const sand=[1.07,1.105,1.14],fir=[.73,1.51,1.79],aqua=[.68,1.58,1.76];
 const pool=(k,z,b,w,y=.015)=>flat(k,-w,w,z,b,y,[.76,1.24,1.48],7);
 const scale=(c,q)=>Array.isArray(c)?[c[0]*q,c[1]*q,c[2]*q]:c*q;
 const shadow=(x,y,z,w,d,a=.62)=>aoList.push([at(x,y,z),w,d,a]);
 // A shell of textured strips with no coincident end caps. Layers tilt to
 // make asymmetric outcrops, curved trunks, tapered ceramics and the beacon.
 function skin(k,x,y,z,layers,n=7,tint=1,kind=0,phase=0,close=true){
   let last=null,top;
   for(const [rise,rx,rz=rx,dx=0,dz=0,v=1] of layers){
    let ring=[];
    for(let j=0;j<n;j++){
      let a=phase+j*TAU/n;
      ring.push(at(x+dx+rx*cos(a),y+rise,z+dz+rz*sin(a)))
    }
    if(last)for(let j=0;j<n;j++){
      let b=(j+1)%n,q=.859+.15*sin(phase+(j+.5)*TAU/n+1.01);
      quad(k,ring[j],ring[b],last[j],last[b],scale(tint,v*q),kind)
    }
    last=ring;top=rx>0
   }
   if(close&&top)for(let j=1;j<n-1;j+=2){
      quad(k,last[0],last[j],last[j+2]||last[0],last[j+1],scale(tint,1.082),kind)
   }
 }
 function stone(x,y,z,w,height=w*.68,depth=w*.83,green=false){
   // Split faces catch the sultry light differently on each ledge.
   const q=rand(0,1.8),n=7,dx=rand(-.2,.2)*w,dz=rand(-.19,.19)*depth;
   const low=[-2,w,depth],mid=[height*.61,w*.87,depth*.82,dx*.57,dz*.54],high=[height,w*.61,depth*.56,dx,dz,1.09];
   skin(brook?'cliff':'wall',x,y,z,[low,mid,high],n,brook?[.68,.76,.73]:tide?[1.08,1.07,1.37]:[.52,.68,.8],0,q,!green);
   if(green)skin('grass',x,y,z,[high,[height+2,w*.62,depth*.57,dx,dz]],n,brook?[.76,.62,.41]:[.41,.61,.65],0,q)
 }
 function lineLeaf(x,y,z,az,r,height,width,col){
   const c=cos(az),s=sin(az),pt=(a,b,k)=>at(x+c*a-s*k,y+b,z+s*a+c*k);
   let root=pt(0,0,0),tip=pt(r,height,0),mid=pt(r*.48,height*.63,0);
   for(let side of [-1,1]){
     let outer=pt(r*.54,height*.47,side*width);
     tri(root,mid,outer,col[side===1?1:0]);tri(mid,tip,outer,col[side===1?0:1])
   }
 }
 function rope(a,b,slack,n=8,tint='#966046',diam=1.3){
    const curve=t=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])-4*slack*t*(1-t),a[2]+t*(b[2]-a[2])];
    for(let j=0;j<n;j++)beam(tint,curve(j/n),curve((j+1)/n),diam);
    return curve
 }
 function charm(x,y,z,r=1,tint='#ffdd76',shape=0,moving=false){
   let p=(i,height,size)=>at(x+cos(i*PI/2)*size*r,y+height*r,z+sin(i*PI/2)*size*r);
   for(let j=0;j<4;j++){
     const l=p(j,0,3.2),a=p(j+1,0,3.2);
     tri(p(j,shape?7:4.9,0),l,a,j%2?tint:'#fff4bb',11);
     tri(p(j,shape?-3.8:-5.2,0),l,a,j%2?'#f69a56':tint,11)
   }
   if(!moving)shines.push([at(x,y,z),.42*r,tint])
 }
 function archway(){
   const s=25,y=h(s),w=54;
   for(const d of [-1,1]){
     let x=w*d;
     skin('wall',x,y-7,s,[[0,14],[15,11]],6,1.18);
     skin('timber',x,y+8,s,[[0,6],[86,4,4,3*d]],7,1.19);
     for(let c of [8,14,69,75])skin('#be8957',x+c/35*d,y+c,s,[[0,7.5],[2,7.5]],7,1.2);
     beam('timber',[x,y+45,s],[x-d*26,y+77,s],4.6);
     lamp(x-d*15,y+54,s,.77,tide?'#ff9462':mist?'#70e7dc':'#ffe58d',true)
   }
   box('timber',0,y+78,s,2*w+37,9,11,1.27);
   box('#c78543',0,y+86.8,s,2*w+43,1.4,14);
   const v=rope([-w,y+88,s+9],[w,y+88,s+9],13,10);
   for(let i=1;i<10;i++){
     let a=v((i-.19)/10),b=v((i+.19)/10),c=v(i/10);c[1]-=i===5?15:9;
     tri(at(...a),at(...b),at(...c),i%2?'#f8cf80':tide?'#e85840':mist?'#4eb9ac':'#cb522e')
   }
   let tile=tide?'#194869':mist?'#205657':'#802f29';
   for(const d of [-1,1]){
    beam(tile,[0,y+102,s],[d*19,y+93,s],6);
    beam('#fdb958',[d*19,y+93,s],[0,y+84,s],2,1.18,11)
   }
   charm(0,y+93,s,1.2)
 }
 function blip(x,y,z,f,c='#fcf5c1'){
    const p=at(x,y,z);halo(p,6*f,6*f,c,.47);halo(p,2*f,2*f,'#fffcea',1.05)
 }
 function ripple(x,y,z,r,life,c,pieces=16){
   const width=.58+.45*(1-life);
   if(life>=1)return;
   const p=(i,dr)=>at(x+cos(i*TAU/pieces)*(r+dr),y,z+sin(i*TAU/pieces)*(r+dr));
   for(let i=0;i<pieces;i++){
     if(life>.41&&(i*7)%11<10*life-3)continue;
     quad(c,p(i,width),p(i+1,width),p(i,0),p(i+1,0),1,11)
   }
 }
 function streamBank(z,x,nextZ,nextX,k='bank'){
   const a=h(z),b=h(nextZ);
   quad(k,at(x,a,z),at(nextX,b,nextZ),at(x,-3,z),at(nextX,-3,nextZ),mist?[.68,1.16,1.18]:[1.02,.9,.89])
 }
 function undergrowth(x,z,r=20,kind=pick(['fern1','fern0','shrub','weed'])){
   const col=mist?[1.01,1.14,1.58]:[1.45,.94,.76];
   card(kind,at(x,h(z)-.89,z),r,r*.89,col);
   if(r>18)shade(x,z,r*.76,r*.38,.47)
 }
 // Branches stay in world space. The central silhouette is solid wood even
 // when the player walks underneath and looks back at the canopy.
 function tree(x,y,z,R,slope=1,fall=false){
   const twig=fall?'#5f3731':'#31403b',k='timber',tint=fall?1.15:[.87,.94,1.06];
   const dx=R*.89*slope;
   skin(k,x,y,z,[[-6,R*1.75,R*1.27],[R,R*1.05,R*.97],[3.4*R,R*.89,R*.75,dx*.24],[R*6.2,R*.76,R*.68,dx*1.21],[8.6*R,.46*R,.48*R,dx]],7,tint,.0,.21);
   for(let j=0;j<5;j++){
     const a=j*TAU/5+rand(-.2,.21),l=R*rand(1.36,2.13);
     beam(k,[x+R*.32*cos(a),y+R*1.4,z+R*.32*sin(a)],[x+l*cos(a),y-.23*R,z+l*sin(a)],R*.63,tint)
   }
   for(let side of [-1,1]){
     let fork=[x+dx+R*1.93*side,y+R*(side>0?7.12:6.5),z+R*.7*side];
     beam(k,[x+dx*.69,y+R*(side>0?5.43:4.51),z],fork,R*.76,tint);
     beam(twig,fork,[x+dx+R*2.41*side,y+R*8.62,z+R*1.36*side],R*.4)
   }
   shade(x,z,R*2.23,R*1.2,.8)
 }
 function rainWood(){
   const trunk=[.66,.68,.88],leaf=[.58,1.46,1.68],fae='#82fbdd',gold='#ffcc78';
   const bank=s=>Math.max(42,shore(s)+7+4*sin(s*.065));
   const way=s=>sin(.019*s)*16+sin(.049*s)*3;
   const verge=s=>Math.min(bank(s)-20,24+6*sin(.044*s));
   function bankTile(k,a,b,c,d,z,f){
     let n=z+16;
     quad(k,at(a,h(z),z),at(b,h(z),z),at(c,h(n),n),at(d,h(n),n),f,3)
   }
   pool('onyx',-400,1600,810);
   for(let z=-64;z<960;z+=16){
     let n=z+16,A=way(z),B=way(n),w=verge(z),W=verge(n),e=bank(z),E=bank(n);
     bankTile('trail',A-w,A+w,B-W,B+W,z,scale([.59,.77,.78],rand(.92,1.04)));
     for(let d of [-1,1]){
       let a=A+d*w,b=B+d*W,num=3;
       for(let j=0;j<num;j++){
         let p=k=>a+(d*e-a)*k/num,q=k=>b+(d*E-b)*k/num;
         bankTile('grass',p(j),p(j+1),q(j),q(j+1),z,scale([.31,.51,.55],rand(.9,1.06)))
       }
       streamBank(z,d*e,n,d*E);
       if(rand(0,1)>.42)undergrowth(a+rand(-7,6),z,rand(7,15),pick(['blossom','whitebell','weed','flowers','blue']));
       undergrowth(d*(e-rand(3,11)),z,rand(14,39));
       if(z%48===0)stone(d*(e+6),-2,z,rand(9,16),rand(9,22),rand(12,23),true)
     }
     if(z%32===0){
       const x=A+rand(-10,10),r=rand(6,15),jr=rand(-2,3),h0=h(z)+.65;
       quad('wall',at(x-r,h0,z),at(x+r,h0,z+1),at(x-r+jr,h(z+9)+.65,z+9),at(x+r*.69,h(z+10)+.65,z+10),[.86,.92,1.02],3)
     }
   }
   // Rows vary in colour temperature and height, with an unbroken horizon
   // behind the much sparser foreground silhouettes.
   for(let d of [-1,1]){
     for(let k=0;k<3;k++)for(let j=0;j<29;j++){
       let z=j*58-309+rand(-19,19),r=132+k*112+rand(0,62);
       let x=d*(bank(z)+r);
       grove(x,-24,z,rand(228,348)+k*75,pick(['pine','large','slim','oak']),scale(leaf,.87-.12*k));
       if(k===0)grove(x*.79,-6,z,rand(106,182),'round',leaf)
     }
     for(let k=0;k<11;k++){
       let z=70+87*k+rand(-15,17),x=d*(bank(z)+106+rand(0,41)),R=rand(13,24);
       tree(x,-6,z,R,-d*.85);
       grove(x-d*R,-84+R*7.8,z,rand(228,341),pick(['large','oak']),[.92,1.42,1.62]);
       if(rand(0,1)<.62){
        let X=x-d*R*.74,Z=z+rand(-16,16);
        beam('#388678',[X,R*7.4,Z],[X,R*2.35,Z],1.3);
        charm(X,R*2.35,Z,1.17,fae,true)
       }
     }
     for(let i=0;i<31;i++){
       let z=rand(10,1020),x=d*(bank(z)+rand(3,96));
       if(i<18)card('lotus',at(x,-2.1,z),rand(21,36),rand(10,18),[.94,1.24,1.57]);
       else grove(x,-1,z,rand(54,125),pick(['slim','short','elm']),[.67,.92,1.17])
     }
   }
   face('bank',-bank(960),bank(960),960,-3,h(960)+3,1.03);
   for(let i=0;i<23;i++){
    let x=rand(-430,430);grove(x,-8,1044+rand(0,99),rand(217,455),pick(['pine','oak','large']),fir);
    grove(x,-8,-70+rand(-49,0),rand(217,398),pick(['pine','oak','large']),fir);
    if(i<12){
      const X=x<0?min(-103,x):max(103,x),z=1020+rand(0,43);
      stone(X,-5,z,rand(21,61),rand(34,99),56,true);
      card('shrub',at(X,-1,z-47),66,63,leaf)
    }
   }
   // Four buttressed roots entwine overhead; the empty arch is walkable.
   for(let d of [-1,1]){
     const y=h(538);
     for(let j=0;j<3;j++){
       const X=(j-1)*10,Z=(j-1)*16,cy=538+Z,R=j===1?33:19;
       const chain=[[86+X,-9],[91+X,35],[74+X,87],[43+X*1.3,123],[17-X,146],[12-X*1.6,183],[38+X*2.1,240]];
       const layers=chain.map(([x,height],i)=>[height,R*(1.43-.136*i),R*(1.25-.112*i),x*d,Math.sin(i*1.45+j)*8]);
       skin('timber',0,y,cy,layers,8,scale([.84,.95,1.18],.86+j*.075),0,j*.21);
       for(let i=0;i<3;i++){
         const direction=i%2===1?-1:1;
         const root=[d*(84+X+i*18),y+11+4*i,cy+direction*(35-j*4)];
         beam('timber',[d*(92+X),y+48,cy],root,R*.57,[.98,1.16,1.08]);
         beam('timber',root,[root[0]+d*(23+12*i),y-3,root[2]+direction*27],R*.53,[.94,1.1,1.05])
       }
     }
     for(let j=0;j<5;j++){
        let x=d*(91+j*19),z=534+rand(-51,48),alt=132+j*14;
        beam('timber',[d*14,y+136,532],[x,y+alt,z],13,.88);
        beam('timber',[x,y+alt,z],[x+d*37,y+alt+49,z-14],8,trunk);
        grove(x+d*28,y+alt-41,z,rand(142,214),'oak',[.82,1.5,1.36])
     }
     for(let j=0;j<18;j++){
       let x=d*(56+rand(0,178)),z=rand(469,559),bottom=rand(23,106),top=rand(131,173);
       let mid=x+rand(-9,7);beam('#246e63',[x,y+top,z],[mid,y+bottom,z],1.15);
       for(let k=top-15;k>bottom+5;k-=14){
         const X=x+(mid-x)*(top-k)/(top-bottom);
         lineLeaf(X,y+k,z,.4*k,7,6,2.7,['#226559','#3c9c75']);
         lineLeaf(X,y+k,z,.4*k+2.9,6,-4,2.1,['#247663','#2a8a67'])
       };
       if(j%4===0)charm(mid,y+bottom,z,.86,j%8?fae:gold)
     }
     for(let z of [99,214,331,424,500,718,837,912]){
       if((z===99||z===214||z===331||z===424)&&d!== (z%2?1:-1))continue;
       let x=d*(shore(z)+9);
       let r=rand(.71,.94);
       lamp(x-d*15,h(z)+51*r,z,r,z%2?'#ffbf78':fae);
       if(Math.abs(z-544)>61)stone(x,-4,z,19,h(z)+6,23,true)
     }
   }
   for(let i=0;i<8;i++){
    let x=rand(-84,98),z=rand(489,564),r=rand(217,349);
    card('oak',at(x,rand(125,172),z),r,r*.63,[1.04,1.45,1.72],1,[.01,.01,.99,.62])
   };
   // A carved brass drop over the path, with three small striker bells.
   const bellY=h(497)+90;
   for(let k=0;k<31;k++){
     function bead(i){
       let a=TAU*i/31,R=24*(1-.13*sin(a));
       return [cos(a)*R,bellY+sin(a)*30,490]
     }
     beam(k%2?gold:'#c68244',bead(k),bead(k+1),2.45,.94,11);
     if(k%6===0)charm(...bead(k),.71,fae)
   }
   beam('#c68e4d',[0,bellY+26,490],[0,bellY+68,490],2);
   for(let j of [-1,1]){
     let x=j*22;
     beam(gold,[x,bellY-8,490],[x,bellY-33,490],.85,1.05,11);
     skin('#ffe387',x,bellY-43,490,[[0,5],[6,3],[11,1]],7,1.02,11);
     charm(x,bellY-44,490,.63,'#80fff8',true)
   }
   lights.push([...at(0,bellY-11,493),129,.89,fae]);
   // Individually faceted, translucent-looking mushroom caps.
   function cap(x,z,r,tint,glow=true){
     const y=h(z),Y=y+r*1.52;
     skin('#97bfaa',x,y-6,z,[[0,r*.31],[6+.66*r,.13*r,.15*r,r*.12],[6+r*1.47,.18*r]],6);
     skin(tint,x,Y,z,[[0,r],[.31*r,r*.81],[.56*r,r*.33],[.62*r,.01]],9,.82,11);
     skin('#ffe6a6',x,Y-.16*r,z,[[0,.18*r],[r*.16,r]],8,.93,11,.19,false);
     for(let j=0;j<5;j++){
       let a=TAU*j/5;
       card('#fff6df',at(x+.81*r*cos(a),Y+r*.33,z+.81*r*sin(a)),.14*r,.14*r,1.03,1)
     }
     if(glow)shines.push([at(x,Y+r*.12,z),r*.016,tint]);
     if(r>15)lights.push([...at(x,Y-.23*r,z),r*5,.68,tint])
   }
   for(let k=0;k<24;k++){
     const z=75+37*k+rand(-8,6),d=k%2?1:-1,x=d*(shore(z)+rand(1,15)),r=rand(8,22);
     const tone=k%5===0?'#b798fc':k%3===0?'#668ee9':'#56ccb9';
     cap(x,z,r,tone);
     for(let n=0;n<2;n++)cap(x+rand(-9,6),z+rand(11,26),r*rand(.32,.63),tone,false)
   }
   // A crown of fallen stones and bluebells hides the glade at the bend.
   for(let j=1;j<13;j++){
     let a=j*TAU/14-1.21,x=144*cos(a),z=831+104*sin(a);
     if(z<803||abs(x)<60)continue;
     let X=Math.sign(x)*(shore(z)+24);
     stone(X,-2,z,19,rand(23,53),22,true);
     grove(X,-7,z,103,'slim',fir);
     let y=66+rand(0,23);
     beam('timber',[X,y+46,z],[X*.84,y+21,z],1.13);
     beam('#c19b62',[X*.84,y+21,z],[X*.84,y,z],.73);
     charm(X*.84,y,z,1.3,fae)
   }
   // The last glade opens onto a spring. Low lilies frame it, and the
   // moon behind the branches leaves a shimmer reflected in the pool.
   for(let side of [-1,1]){
     const x=side*99,z=1036;
     tree(x,-5,z,16.3,-side*.71);
     for(let i=0;i<8;i++){
       const q=side*(13+i*14),b=971+(i%3)*9;
       card(i%3?'lotus':'blue',at(q,-1,b),22,14,[.91,1.19,1.47]);
       undergrowth(side*(42+i*6),942-i*3,20,i%2?'blossom':'fern0')
     }
     for(let i=0;i<8;i++){
       const q=side*(39+i*10),b=1010+(i%3)*8,H=98-i*9;
       card('lichen',at(q,H,b),13,32,leaf);
       beam('#2b6354',[q,H,b],[q,160,b],.94);
       if(i%2)charm(q,H,b,.92,'#83f7ef',true)
     }
   }
   for(let j=0;j<36;j++){
     const p=i=>at(3+cos(TAU*i/36)*41,68+sin(TAU*i/36)*41,1032);
     const q=i=>at(3+cos(TAU*i/36)*39,68+sin(TAU*i/36)*39,1032);
     quad(j%3?fae:gold,p(j),p(j+1),q(j),q(j+1),.92,11)
   }
   for(let i=0;i<8;i++){
     let a=i*TAU/8;charm(3+40*cos(a),68+40*sin(a),1032,.75,i%2?fae:gold)
   }
   for(let k=0;k<71;k++){
      let z=rand(36,941),x=rand(-1,1)*(shore(z)+23);
      stars.push([x,rand(4,44),z,rand(.39,1.36),rand(0,7)]);
      if(k<49)shade(x,z,rand(12,51),rand(10,32),.35);
      if(k<30)undergrowth(x,rand(775,910),rand(7,16),'blue')
   }
   for(let j=0;j<152;j++){
     const z=rand(71,955),side=pick([-1,1]),x=way(z)+side*rand(verge(z)*.96,Math.max(verge(z),shore(z)-abs(way(z))));
     if(abs(x)>shore(z)+5)continue;
     undergrowth(x,z,rand(3,16),pick(['weed','daisy','whitebell','baby','stem','scrub']));
     if(j%2)shade(x,z,rand(8,22),rand(4,10),.28)
   }
   const haze=Array.from({length:39},()=>[rand(-245,245),rand(13,38),rand(38,950),rand(42,120)]);
   const butterflies=Array.from({length:31},(_,i)=>[rand(-46,46),rand(3,27),i<9?rand(234,450):rand(493,876),rand(.57,1.17),rand(0,TAU)]);
   const shower=Array.from({length:130},()=>[rand(-91,91),rand(-91,91),rand(0,1),rand(3.8,8.5)]);
   draw.push(({s,u,t,flags,reduced})=>{
     if(state.shower>0){
       const strength=min(1,state.shower);
       m.run(m.fx,()=>{
         for(let [x,z,o,r] of shower){
           const X=u+x,Z=s+z,y=h(Z)+(reduced?o:((o+t*1.21)%1))*102;
           quad('#a9ebea',at(X-.09,y,Z-.07),at(X+.09,y,Z+.07),at(X-.36,y+r,Z-.52),at(X-.18,y+r,Z-.38),1,12,null,.26*strength)
         }
       });
       halo(at(0,bellY-5,490),55,55,'#9ee7ef',.52*strength)
     }
     const bow=flags.wildRain||flags.wildDoe;
     let sway=sin(1.07*t)*2.18+(state.echo||0)*3.6*sin(t*4.1);
     beam('#ebc582',[0,bellY+24,490],[sway,bellY+12,490],1.04,.98,11);
     charm(sway,bellY-5,490,3.08,fae,true,true);
     halo(at(sway,bellY-5,490),18,20,fae,.41+.11*sin(2*t));
     for(let [x,y,z,r]of haze)if(abs(s-z)<444){
       halo(at(x+33*sin(x+t*.09),y+3*sin(z+t*.21),z),r*1.41,r*.32,'#9bdfec',.14)
     }
     for(let [x,y,z,q,o] of butterflies){
       if(!bow&&z>=493||abs(s-z)>375)continue;
       let fly=bow&&!reduced&&z>490?((z-490+t*20)%365):z-490;
       const Z=490+fly+9*sin(t*1.19+o),X=x+14*cos(o+t*.61),Y=h(Z)+y+5*cos(t*2.2+o);
       const w=q*4.2*wildEase(11,46,hypot(X-u,Z-s));
       if(w<.24)continue;
       // Two pairs of wings pivot on the thorax. The upper tips tilt
       // forward on each beat while the smaller hindwings lag behind.
       const body=at(X,Y,Z),flap=.71*sin(o+t*9.4),lean=.67*sin(o+t*1.21);
       const tip=(r,a,b)=>{
         const v=w*r*cos(flap),d=w*b;
         return at(X+v*cos(lean)-d*sin(lean),Y+w*(a+abs(r)*sin(flap)),Z+d*cos(lean)+v*sin(lean))
       };
       const head=tip(0,.18,.17),tail=tip(0,-.37,-.27);
       for(let side of [-1,1]){
         const A=tip(side*.62,.85,.59),B=tip(side,.73,.44),C=tip(side*.78,.18,-.01);
         const D=tip(side*.68,-.25,-.51),E=tip(side*.32,-.49,-.68);
         tri(head,A,B,'#f9ffeb',11);tri(head,B,C,'#a7ffef',11);
         tri(head,body,C,'#57dddf',11);
         tri(body,C,D,'#fff1ac',11);tri(body,D,E,'#fffcee',11);tri(body,E,tail,'#ffdf87',11)
       }
       halo(body,w*1.35,w*1.35,'#7efefa',.39)
     }
     if(s>463){
       if(flags.wildSail&&/^[012]{4}$/.test(flags.wildSong||'')){
         leafSkiff(t,reduced?8:state.voyage??8,String(flags.wildSong))
       }
       const q=flags.wildDoe?.24:.087;
       halo(at(3,68,1032),86,95,'#7ffbea',q);
       halo(at(3,57,1032),42,46,'#fbebd2',q);
       if(bow){
         let step=0;
         if(!reduced&&state.wish>0&&state.wish<=4.19&&!state.chord){
           const a=4.19-state.wish;
           step=wildEase(0,1.11,a)*wildEase(4.19,3.02,a)
         }
         doe(32-step*4.6,843-step*7.13,t,u,s,!!flags.wildDoe)
       }
     }
   })
 }
 // A white hart watches the trail. Head, ears and rack rotate about
 // the same poll, so approaching from either bank preserves the silhouette.
 function doe(x,z,t,u,s,befriended){
   const D=hypot(x-u,z-s);
   if(D<13)return;
   const bodyAngle=-2.05,eye=atan2(u-x,s-z);
   const yaw=bodyAngle+Math.sin(eye-bodyAngle)*.81;
   const pose=(X,Y,Z,a)=>((i,j,k)=>[X+i*cos(a)+k*sin(a),Y+j,Z-i*sin(a)+k*cos(a)]);
   const y=h(z),pt=pose(x,y,z,bodyAngle),f=sin(t*1.72)*.46;
   const cyan='#5a9ba4',frost='#94ccd1',ivory='#f4d4a6',pale='#b7e2e7',glow='#ffdb83',dark='#303558';
   const tilt=(wildEase(111,40,D)*(.77+.14*cos(t*1.6))+.46*sin(PI*min(1,(state.wish||0)/4.2)))*(befriended?1:.6);
   const shoulder=pt(0,25+f,9),poll=pt(0,38+f-10*tilt,13+7*tilt);
   const head=pose(...poll,yaw),link=(a,b,w,k)=>beam(k,a,b,w,1,k===glow?11:15);
   function volume(coord,lobes,n){
     let last;
     for(let [q,a,b,alt,k]of lobes){
       let ring=Array.from({length:n},(_,i)=>at(...coord(cos(i*TAU/n)*a,alt+sin(i*TAU/n)*b,q)));
       if(last)for(let j=0;j<n;j++){
         const b=(j+1)%n;
         quad(k,last[j],last[b],ring[j],ring[b],j>=n*.5?.8:1,15)
       }
       last=ring
     }
   }
   volume(pt,[[-15,.1,.1,24],[-10,6.6,6.2,23,frost],[6,6.1,7.1,23+f,pale],[12,3.8,6.4,23+f,frost],[14,.1,.1,24,ivory]],8);
   link(shoulder,poll,6,frost);
   volume(head,[[-5,.1,.1,0],[-2,4.9,5.5,0,cyan],[3,4.2,4.5,-1,pale],[9,2.4,2.4,-3,ivory],[10.5,.1,.1,-3,dark]],7);
   for(let side of [-1,1]){
     let blink=sin(t*2.31)>.991;
     link(head(side*3.88,.13,3.13),head(side*3.95,blink?.24:1.32,3.33),1.36,dark);
     const tip=head(side*8,7.6+cos(t*2.5+side)*.88,-4);
     tri(at(...head(2.7*side,3,0)),at(...head(4*side,1.7,-3.5)),at(...tip),ivory,11);
     let a=head(1.8*side,3.9,-1),b=head(5*side,9.1,-3),c=head(6.8*side,15.4,-5);
     link(a,b,1.12,glow);link(b,c,1,glow);
     link(c,head(4.6*side,20,-6),.92,ivory);
     link(b,head(8.1*side,12,-1.5),.96,glow);
     link(c,head(11*side,17.8,-4.6),.89,pale);
     blip(...c,.88,'#ffde83');
     if(state.chord>0){
       for(let j=0;j<4;j++){
         if((j%2===0)!==(side===1))continue;
         const q=2.2-state.chord-j*.334;
         if(q<0)continue;
         const [xx,yy,zz]=j<2?c:head(4.6*side,20,-6);
         let color=['#ffb67e','#ffe595','#8ff7ef'][state.song[j]];
         blip(xx,yy+q*5,zz,(2.06-q*.63)*min(1,state.chord*2),color)
       }
     }
     for(let k=0;k<4;k++)blip(...pt(6.31*side,25+sin(k),k*3.5-8),.36);
     for(let j of [-1,1]){
       const q=8.31*j,r=3.4*side;
       const a=pt(r,21,q),b=pt(r,11,q-(j>0?.66:-1.93)+side),c=pt(r,1,q+side*2);
       link(a,b,j>0?2.23:3.33,frost);link(b,c,1.78,pale);link(c,pt(r,0,q+side*2+.28),2.01,glow)
     }
   }
   link(pt(0,24,-11),pt(sin(t*2.3),28,-18),2.91,ivory);
   m.ao(at(x,y,z),14,11,.51);
   halo(at(...shoulder),32,22,'#81faea',.183)
 }
 // A maple leaf is the sail. Each side unfolds about the midrib; the hull,
 // stays and four tuned lanterns then share a single bobbing frame.
 function leafSkiff(t,elapsed,song){
   const hues=['#ff976b','#ffdc72','#80ede6'];
   const opening=wildEase(.24,1.81,elapsed),out=wildEase(.3,5.75,elapsed);
   const x=-4+6*out+4.3*sin(t*.363),z=986+18*out+2*sin(.621*t);
   const yaw=-.21+.37*out+.11*cos(t*.351),rock=.052*sin(t*1.51);
   const height=.26+.61*sin(t*1.57);
   const turn=(u,y,s)=>[x+cos(yaw)*u+sin(yaw)*s,height+y+rock*u,z-sin(yaw)*u+cos(yaw)*s];
   const point=(...p)=>at(...turn(...p));
   const rib=(a,y,d)=>point(a,y+5*(a/29)**2,d*(1-(a/29)**2));
   for(let side of [-1,1])for(let i=-5;i<5;i++){
     const a=i*5.8,b=(i+1)*5.8;
     quad(i%3===0?'#664255':'#854835',rib(a,-1.2,side),rib(b,-1.2,side),rib(a,5,side*7),rib(b,5,side*7));
     quad('#efab55',rib(a,5,side*7),rib(b,5,side*7),rib(a,6.1,side*7),rib(b,6.1,side*7),1,11);
     quad('#a45d43',rib(a,6,0),rib(b,6,0),rib(a,6,side*7),rib(b,6,side*7))
   }
   const mast=37*opening+8;
   beam('#ffcc76',turn(0,6,0),turn(0,mast,0),.91,1,11);
   const contour=[[0,38],[4,24],[10,29],[8,17],[21,23],[17,15],[24,13],[13,6],[16,3],[5,3],[0,0]];
   const leaf=(d,i)=>{
     const [u,y]=contour[i],v=d*u*opening;
     return turn(v,9.4+y*opening,-abs(v)*.14-.6*sin(y*.2+t*1.33))
   };
   for(let d of [-1,1]){
     const start=turn(0,9.5+10*opening,.52);
     for(let j=0;j<10;j++){
       const a=leaf(d,j),b=leaf(d,j+1);
       tri(at(...start),at(...a),at(...b),['#ef7747','#c04433','#ef9232','#e45831'][(j+(d>0?1:3))%4],11);
       if(j%2===0)beam('#ffcf77',start,a,.27,1,11);
       beam('#ffc057',a,b,.39,1,11)
     }
     beam('#e39e68',turn(26*d,10,0),turn(0,mast*.67,0),.28)
   }
   for(let j=0;j<4;j++){
     const hue=hues[+song[j]],v=(j-1.5)*11.3,r=1.18+.43*sin(j+t*1.25);
     const p=point(v,5.8+v*v*.005,-6*(1-(v/29)**2));
     halo(p,5+r,5+r,hue,.57);halo(p,1.7,1.8,'#fff5c6',1.07);
     const life=(elapsed-.2-j*.334)/3.06;
     if(life<0||life>=1)continue;
     for(let k=0;k<13;k++){
       const f=life-.011*k;if(f<0)break;
       const a=(j+.5)*PI*.5+f*TAU,R=40*sin(f*PI*.5);
       const q=at(x+v*(1-f)+R*cos(a),6.2+f*61+R*sin(a),z+f*(1032-z));
       const size=(1-k/13)*min(.9,(1-f)*3.4);
       halo(q,size*7,size*7,hue,.58);
       halo(q,size*2.3,size*2.3,'#fff5c6',.93)
     }
   }
   for(let j=0;j<2;j++){
      const f=(.31*t+.5*j)%1;
      ripple(x,.37,z,21+f*20,f,'#92e4db',27)
   }
 }
 function lowTide(){
   // Water actually passes over the last shell. The shader and the footprints
   // sample that same height, so foam and footprints meet along the same curve.
   const sea='#4cc2bd',maroon='#b73831',chalk='#fff2d5',tarp='#23566c',drift='#a46a42';
   const sandY=(x,z)=>h(z)+.41*sin(x*.036)*wildEase(157,285,z)+.15*sin(z*.061+x*.053);
   const shoreLevel=t=>.79*sin(.59*t-.48)+.117*cos(1.18*t+.17);
   const beach=[[24,296,'杏色扇贝','#ffac77',329.63],[-132,369,'海星贝','#ffe595',415.3],[89,422,'月光螺','#8ff7ef',493.88]];
   state.shells=beach;
   for(let z=-64;z<552;z+=16)for(let x=-420;x<419;x+=30){
     let a=at(x,sandY(x,z),z),b=at(x+30,sandY(x+30,z),z);
     let c=at(x,sandY(x,z+16),z+16),d=at(x+30,sandY(x+30,z+16),z+16);
     const wet=wildEase(335,458,z);
     quad('dirt',a,b,c,d,scale(sand,rand(.968,1.021)*(1-wet*.16)),3)
   }
   // Granite ledges and dune grass mark the path's actual side clearances.
   for(let side of [-1,1]){
     for(let i=0;i<20;i++){
       const z=10+26*i,x=side*(g.lane(side,z)+42),rn=rand(22,54);
       stone(x,sandY(x,z)-11,z,rn,rand(18,48)+44*(1-wildEase(41,286,z)),rand(21,48),i<8);
       if(i<17)undergrowth(side*(g.lane(side,z)-4),z,rand(23,49),'stem');
       if(i<4)grove(x+45*side,7,z,rand(136,245),pick(['elm','oak','large']),[1.18,1.52,1.06])
     }
     // A rope between the dunes bends toward the trunks of the palms.
     for(let j=0;j<9;j++){
       const p=t=>{
         let z=148+38*t,x=side*(g.lane(side,z)+5.1);
         return [x,sandY(x,z)+18,z]
       };
       const a=p(j),b=p(j+1);
       if(j===1||j===2)continue;
       skin('timber',a[0],a[1]-21,a[2],[[0,2.58],[23,2.26]],6);
       if(j<8&&j!==0)rope(a,b,5.71,4,'#e1ad65',1.14);
       if(j%3===0)card('fern0',at(a[0],a[1]-19,a[2]),23,24,[1.43,1.38,1.12])
     }
     for(let i=0;i<20;i++){
       let x=rand(125,520)*side;stone(x,-18,rand(-92,26),63,rand(57,137),69,true);
       if(i<12)grove(x,36,rand(-99,-30),rand(185,339),'elm',[.83,1.04,.92])
     }
   }
   for(let j=0;j<13;j++){
     let x=rand(-2e3,2e3),z=rand(887,1680);
     if(abs(x)<380)continue;
     const w=rand(130,226),e=rand(44,95),f=rand(41,173);
     skin('wall',x,-9,z,[[0,w,f],[.54*e,w*.73,f*.78,w*.08],[e,w*.28,f*.37,w*.2]],8,[.64,.82,.97],0,.32);
     for(let j=-4;j<=4;j++){
       const q=j/4;
       grove(x+w*(.13+.76*q),e*(.76-.57*abs(q))-12,z-.23*f,e*(.8+.24*sin(j*1.63)),j%4?'slim':'oak',[.78,1.2,1.27])
     }
   }
   // The lighthouse is assembled ring by ring. Window frames, railings,
   // cornices and the lantern room all stand proud of the striped masonry.
   const bx=-272,bz=585;
   for(let j=0;j<15;j++){
     const a=j*TAU/15;
     stone(bx+71*cos(a),-5,bz+54*sin(a),rand(26,41),rand(15,34),rand(24,36))
   }
   skin('wall',bx,-7,bz,[[0,85,72],[41,66,51]],10,1.04);
   skin('cap',bx,34,bz,[[0,69,53],[4,69,53]],10,1.13);
   const tower=(k,y,r,e,w,v=1,kind=0)=>skin(k,bx,y,bz,[[0,r],[e,w]],14,v,kind,.093);
   tower('wall',38,38,11,34,1.21);
   for(let j=0;j<5;j++){
     let base=49+j*21.4,r=33-j*2.59;
     tower(j%2===0?'chalk':maroon,base,r,21.4,r-2.59,1.1);
     if(j%2===0)for(let d of [-1,1]){
        let a=.093+(-2.5+2*d)*TAU/14;
        const panel=(R,y,w,H,k,kind)=>{
          const p=(side,alt)=>at(bx+R*cos(a)-side*w*sin(a),base+y+alt,bz+R*sin(a)+side*w*cos(a));
          quad(k,p(-1,0),p(1,0),p(-1,H),p(1,H),1,kind)
        };
        panel((r-.5)*.976,3,4.7,14,tarp,0);
        panel((r-.1)*.976,4.7,2.99,10.7,'#ffc675',11);
        panel((r+.07)*.976,11,3.6,1,tarp,0);
        panel((r+.08)*.976,4.8,.38,11,tarp,0)

     }
   }
   tower(tarp,156,21,4,31);
   tower('#fff6dd',160,31,3,31);
   tower('#cf4938',163,20,5,18);
   tower('#ffcf61',168,17.9,22,17.9,1.22,11);
   tower(tarp,190,24,4,25);
   tower(maroon,194,24.5,13,9.6,1.3);
   tower('#1c495b',207,9.6,3,6.3);
   tower('#543934',210,1.1,18,1.1);
   for(let j=0;j<16;j++){
     const pt=(i,r,y)=>[bx+r*cos(i*TAU/16),y,bz+r*sin(i*TAU/16)];
     beam(tarp,pt(j,30,163),pt(j,30,176),1.33);
     beam(tarp,pt(j,30,176),pt(j+1,30,176),1.33);
     beam(tarp,pt(j,30,169),pt(j+1,30,169),.8);
     if(j%2===0)beam(tarp,pt(j,18,167),pt(j,18,191),1.6)
   }
   lights.push([...at(bx,183,bz),201,1.32,'#ffa553']);
   // Walkable cove, with a broken arch rising over the sea at the right.
   for(let [x,z,w,height,rx] of [[321,636,62,96,42],[514,699,115,143,67],[441,745,42,50,35]]){
     skin('wall',x,-8,z,[[0,w],[height*.44,w*.74,w*.95],[height,rx,rx*.91,-8,4]],8,[.8,.77,1.03],0,.37);
     skin('grass',x,height-9,z+3,[[0,rx*1.05],[5,rx*.89]],9,[.79,.81,.76]);
     if(x===514)grove(x-17,height-8,z,119,'oak',[1.11,1.81,1.24]);
     else{
       grove(x-9,height-12,z,91,'round',[1.42,1.32,.91]);
       for(let j=0;j<6;j++){
         let s=j/5*PI;
         card('shrub',at(x+cos(s)*42-9,height-14,z-33*sin(s)),29,31,[1.13,1.34,1.27])
       }
     }
   }
   const arch=(a,y,r=1)=>[406+99*cos(a)*r,66+58*sin(a)+y,658+21*cos(a)*r];
   for(let i=0;i<9;i++){
     let a=i*PI/9,b=(i+1)*PI/9;
     beam('wall',arch(a,6),arch(b,6),29,[.73,.77,1.05]);
     beam('grass',arch(a,19),arch(b,19),9,[.92,.81,.57])
   }
   for(let j=0;j<23;j++){
     const d=j%2?1:-1,z=466+j*11;
     const edge=d*(max(148,shore(z))+39+rand(0,9));
     stone(edge,-4,z,rand(21,39),rand(11,31))
   }
   function palm(x,z,r,dx){
     const y=sandY(x,z),Y=y+97*r,X=x+dx,Z=z+12;
     const p=q=>[x+q*q*dx,y+q*97*r,z+q*12];
     for(let i=0;i<10;i++){
       const a=p(i/10),b=p((i+1)/10),u=(7-i*.32)*r;
       skin('timber',...a,[[0,u],[b[1]-a[1],u-.71,b[0]===a[0]?u-.71:u-.57,b[0]-a[0],b[2]-a[2]]],6,[1.39,1.22,1.02])
     }
     const cols=['#427565','#58925d','#759d49','#8bb23b','#477139'];
     for(let j=0;j<12;j++){
       const a=j*2.433,Q=rand(.71,1.03)*r,V=j===0?1.42:j%3===1?1.09:.68;
       const px=(f,k)=>at(X+Q*(cos(a)*58*f-sin(a)*k),Y+Q*(sin(f*2.41)*24*V-f*f*35/V-abs(k)*.49),Z+Q*(sin(a)*58*f+cos(a)*k));
       for(let i=0;i<7;i++)for(let d of [-1,1]){
         const a=i/7,b=(i+1)/7,w=6.1*(1-.47*a*a);
         quad(cols[(j+(d>0?1:2))%cols.length],px(a,0),px(b,0),px(a+.079,d*w),px(b+.047,d*w*.93),d>0?1.04:.88)
       }
     }
     for(let i=0;i<3;i++)skin('#80422a',X+5*cos(i*2.09),Y-11,Z+5*sin(i*2.09),[[0,2],[4,4],[9,2]],5);
     shadow(x,y,z,27*r,19*r,.74)
   }
   for(let [x,z,r,dx] of [[-243,222,1.2,39],[169,356,1.37,-37],[249,325,.94,-19],[-295,370,1.23,31],[-117,57,1.11,-28],[127,68,1.05,26]])palm(x,z,r,dx);
   // A sloping awning, jars of travel provisions and storm lamps.
   for(let side of [-1,1]){
      const X=side*187,Z=220,y=sandY(X,Z),W=43*side;
      for(let q of [-1,1]){
        const x=X+W*q;
        beam('timber',[x,y-2,Z],[x,y+68,Z],3.4);
        lamp(x,y+44,Z,.76,'#ffbd69',true);
        for(let d of [-1,1])beam(drift,[x,y+66,Z],[x+q*10*side,y-2,Z+d*39],.94)
      }
      for(let i=-4;i<4;i++)for(let d of [-1,1]){
        const l=X+i*W/4,r=X+(i+1)*W/4;
        quad(i%2?chalk:side>0?'#d6523e':'#1a949d',at(l,y+66,Z),at(r,y+66,Z),at(l,y+49,Z+27*d),at(r,y+49,Z+27*d))
      }
      box('boards',X,y,Z,51,13,22,1.21);
      card('bucket',at(X-W*.46,y+13,Z),19,19,1.25);
      card('jar',at(X+W*.13,y+13,Z),14,14);
      card('basket',at(X+W*.38,y+13,Z),14,14);
      shadow(X,y,Z,37,23,.76);
      shadow(X,y,Z,77,59,.39);
      for(let j=0;j<9;j++){
         let x=X+side*rand(-44,36),z=Z+rand(8,22);
         card(pick(['case','barrel','sack']),at(x,sandY(x,z),z),25,25,1.18)
      }
   }
   for(let j=0;j<151;j++){
     let z=rand(44,414),x=rand(-1,1)*shore(z),r=rand(2.1,6.2);
     let y=sandY(x,z)+.32;
     if(j%4)flat('small',x-r,x+r,z-r,z+r,y,[1.11,1.27,1.56]);
     else for(let k=0;k<5;k++){
       let a=k*TAU/5;
       const p=(w,d)=>at(x+d*cos(w),y,z+d*sin(w));
       tri(p(a-.69,r*.36),p(a+.69,r*.36),p(a,r*1.37),'#c86544');
       tri(p(a-.699,r*.36),p(a+.699,r*.36),at(x,y+.48,z),'#dd8051')
     }
   }
   // Pairs of stakes and a floating rope signal the edge of the sandbar.
   const posts=Array.from({length:9},(_,j)=>[(j-4)*36,654-abs(j-4)*6]);
   for(let [x,z]of [posts[0],posts[8]]){
     skin('timber',x,-8,z,[[0,3.9],[50,3.4]],7);
     lamp(x,52,z,.55,'#ffd276',true)
   }
   const marks=[],wake=[];
   let stride=0,oldX=null,oldZ=0,side=1;
   state.flushWake=()=>{marks.length=wake.length=0;stride=0;oldX=null};
   draw.push(({t,u,s,dt,flags,reduced,lightStage})=>{
     const Y=state.tide=shoreLevel(t),quiet=reduced?1:0;
     pool('seaMarble',333,2430,2410,Y);
     for(let j=0;j<9;j++){
       let [x,z]=posts[j],a=sin(t*1.35+j);
       let y=Y+1.54+a*.65;
       skin(j%2?'#ff7150':'#fffbe6',x,y-3,z,[[0,3],[3,3.93],[6,2]],6,1.05,11);
       if(j<8)beam('#c69766',[x,y,z],[posts[j+1][0],Y+1.54+.65*sin(t*1.35+j+1),posts[j+1][1]],.79)
     }
     for(let j=0;j<beach.length;j++){
       let [x,z,name,color]=beach[j],level=sandY(x,z);
       if((flags.wildShells||0)&(1<<j))continue;
       const q=sin(t*2.43+j)+1;
       // The last shell retreats into a burrow as foam covers its opening.
       // A small ring of bubbles marks the spot until it surfaces again.
       const depth=j===2&&!quiet&&!state.stillWater?wildEase(-.04,.27,Y):0;
       if(depth<.98)seaShell(x,level+.46-10.97*depth,z,j,color);
       const glow=level+8+q-depth*6.92;
       if(depth>.61){
         const f=(t*.79)%1;
         ripple(x,Y+.34,z,3+f*9,f,color,14)
       }
       blip(x,max(Y+1.1,glow),z,(1.14+q*.44)*(1-.44*depth),color);
       if(hypot(x-u,z-s)<149)halo(at(x,max(Y+.63,glow-2),z),19,13,color,.29+.16*q)
     }
     if(state.chord>0){
       for(let j=0;j<4;j++){
         let life=(2.2-state.chord-j*.334)/1.19;
         if(life<0||life>1)continue;
         const i=+state.song[j],X=(i-1)*61,Z=466+18*j,color=beach[i][3];
         ripple(X,Y+.6,Z,7+life*32,life,color,23);
         blip(X,Y+26*sin(PI*life),Z,2.38*(1-life),color)
       }
     }
     let alpha=(1+sin(t*.68))*.5;
     halo(at(bx,180,bz),86,57,'#ffd78b',.23+.23*alpha);
     halo(at(bx,180,bz),26,24,'#fff9cf',1);
     for(let j=0;j<16;j++){
       let q=t*.29,jj=j*13;
       halo(at(bx+cos(q)*jj,181-jj*.021,bz+sin(q)*jj),31+1.75*j,8+.62*j,'#ffe6a4',.109*(1-j/17))
     }
     tri(at(bx,224,bz),at(bx,213,bz),at(bx+23,223+sin(t*1.52)*2,bz+cos(t*1.92)*5),maroon,11);
     for(let j=0;j<11;j++){
       let x=44+251*sin(t*.106+j*.72),z=669+136*sin(t*.097+j*5.12),y=85+28*sin(t*.242+j*9.71);
       for(let side of [-1,1]){
          const r=sin(t*3.81+j*.64);
          let wing=at(x+side*5.7,y+2.9*r+2,z),outer=at(x+side*12,y+5.6*r-1,z+1.7);
          const inner=at(x+side*5.7,y+2.9*r+.4,z+2.1);
          quad('#fffce2',at(x,y,z-1),wing,at(x,y-.73,z+2.8),inner,1,14);
          tri(outer,inner,wing,'#eaf3f5',14)
       }
     }
     sail(t,Y,lightStage);
     const wet=sandY(u,s)<Y+.18;
     if(oldX!=null&&dt>0){
       let d=hypot(u-oldX,s-oldZ);
       if(d<16)stride+=d;
       else stride=0;
       if(stride>15){
         const x=u+side*3.22,z=s+side*.7;
         side*=-1;stride=0;
         if(wet){state.waterStep=true;if(!quiet)wake.push({x,z,life:0})}
         else if(!quiet&&z>212)marks.push({x,z,life:0});
       }
     }
     oldX=u;oldZ=s;
     for(let j=marks.length-1;j>=0;j--){
       const q=marks[j],height=sandY(q.x,q.z);
       q.life+=dt*.076;
       if(q.life>=1||height<Y+.18||marks.length>22)marks.splice(j,1);
       else m.ao(at(q.x,height+.17,q.z),3.92,7.4,.43*(1-q.life))
     }
     for(let j=wake.length-1;j>=0;j--){
       const q=wake[j],a=q.life+=dt*.81;
       if(a>=1||wake.length>10){wake.splice(j,1);continue}
       ripple(q.x,Y+.32,q.z,5+a*23,a,'#ccfffb');
       for(let n=0;n<7;n++){
         const k=n*TAU/7,v=21*a,r=1.76*(1-a);
         halo(at(q.x+v*sin(k),Y+41*a*max(0,.79-a)+.11,q.z+v*cos(k)),r,r,'#8fecec',1)
       }
     }
   })
 }
 function seaShell(x,y,z,k,c){
   if(k===0){
     const p=(a,r,h)=>at(x+sin(a)*r,y+h,z+cos(a)*r-4);
     for(let j=0;j<10;j++){
       let a=j*.214-1.07,b=a+.107;
       let l=p(a,11,1.7),r=p(a+.214,11,1.7),v=p(b,11.6,2.6);
       let root=at(x,y,z-4),w=p(b,6,3.8);
       tri(root,l,w,'#ffe4bd',11);tri(l,w,v,c,11);
       tri(w,v,r,'#f99265');tri(w,r,root,'#ff9b6a')
     }
   }else if(k===1){
     const p=(a,r,h)=>at(x+sin(a)*r,y+h,z+cos(a)*r);
     for(let j=0;j<5;j++){
       const a=TAU*j/5,tip=p(a,8.6,.26),ridge=p(a,0,3.2);
       tri(ridge,p(a-.628,3.79,.66),tip,c,11);
       tri(ridge,p(a+.628,3.79,.66),tip,'#eb9044',11)
     }
   }else{
     skin('#faf2c1',x,y,z,[[0,3,3],[2,6.3,5.4],[5.2,4.7,3],[8,2,2,2],[9.6,.3,.3,2.8]],8,1,11);
     for(let j=0;j<9;j++){
       const a=i=>i*TAU/9,p=i=>[x+cos(a(i))*5.86,y+3.09+.77*sin(a(i)),z+4.69*sin(a(i))];
       beam(c,p(j),p(j+1),1.4,1,11)
     }
   }
 }
 function sail(t,Y,day){
   const x=101+111*sin(t*.042),z=832+46*cos(t*.042),rise=Y+.55*sin(t*1.39);
   const tilt=.061*sin(t*.72),turn=.47+.13*sin(t*.18);
   const local=(a,y,b)=>[x+cos(turn)*(a-tilt*y)+sin(turn)*b,rise+y+a*tilt,z-sin(turn)*(a-tilt*y)+cos(turn)*b];
   const v=(...p)=>at(...local(...p));
   for(let d of [-1,1]){
     const hull=(q,height,width)=>v(q,height+(q/55)**2*6.2,d*width*Math.max(0,1-(q/55)**2));
     for(let j=-5;j<5;j++){
       let a=j*11,b=a+11;
       quad('#274462',hull(a,9,9),hull(b,9,9),hull(a,-5,1),hull(b,-5,1));
       quad('#ddaa69',hull(a,9,9),hull(b,9,9),hull(a,13,10),hull(b,13,10));
       quad('#483133',hull(a,13,10),hull(b,13,10),hull(a,13,0),hull(b,13,0))
     }
   }
   beam('timber',local(4,10,0),local(4,102,0),2.39);
   for(let d of [-1,1]){
     const p=(j,q)=>{
        const f=j/6,a=4+d*(43*(1-q)*f+2),r=sin(f*PI)*(1.7+.81*sin(t*.84+q))*(1-q);
        return v(a,19+q*(d>0?69:76),-r*3-3*f+1.4*q)
     };
     for(let j=0;j<6;j++)for(let q=0;q<7;q++){
       const n=q/7,m=(q+1)/7;
       quad(q===1&&d>0?'#c35a47':d<0?'#fff0bd':'#fff8dd',p(j,n),p(j+1,n),p(j,m),p(j+1,m),.87+.17*sin(j*.64),15)
     }
   }
   tri(v(4,102,0),v(4,93,0),v(-20,98+1.16*sin(t*2),3*sin(t*1.76)),'#e4533a',11);
   halo(v(-32,17,0),18,14,'#ffb058',day===2?.89:.45)
 }
 function gorge(){
   const red='#9b3831',rust='#c36c36',brass='#ecb558',ash='#473031',ochre=[1.59,.68,.53],maple=[1.73,.35,.37];
   const cliff=[.74,.72,.82];
   const isBridge=z=>z>=486&&z<=666;
   const bank=z=>shore(z)+8+3*sin(z*.064);
   function shelf(z,X,Z,U,k){
     let l=bank(z)*X,r=bank(z)*(X+.25),a=bank(Z)*U,b=bank(Z)*(U+.25);
     let shade=k==='grass'?[.71,.59,.45]:[.92,.83,.67];
     quad(k,at(l,h(z),z),at(r,h(z),z),at(a,h(Z),Z),at(b,h(Z),Z),scale(shade,rand(.947,1.048)),3)
   }
   pool('onyx',-432,1690,744);
   for(let z=-54;z<846;z+=12){
     let Z=z+12;
     if(isBridge(z)&&z<666){
       const y=h(z);
       env.path('plank',-41,41,z,Z-.33,.1,1.09);
       for(let d of [-1,1]){
         beam('timber',[39*d,y-.3,z],[39*d,h(Z)-.3,Z],5,1.15);
         beam('#b17739',[31*d,y+.2,z],[31*d,h(Z)+.2,Z],1.3,1.12);
         flat(brass,25*d,26.9*d,z+1,z+2.9,y+.46,.88,0)
       }
       if(z%24===6){
         for(let d of [-1,1]){
           const x=d*34;
           box(red,x,y-6,z,4.1,36,4.1,1.11);
           box(ash,x,y+29,z,5.6,2.4,5.6);
           skin(brass,x,y+31.4,z,[[0,3.3],[3,2.78],[7,.11]],6);
           if(z+24<=666)for(let offset of [12,26]){
              beam(offset===12?ash:red,[x,y+offset,z],[x,h(z+24)+offset,z+24],offset===12?1.83:3.6,1.21)
           }
         }
       }
     }else{
       for(let j=-4;j<4;j++){
         let inPath=j===-1||j===0;
         shelf(z,j*.25,Z,j*.25,inPath?'trail':'grass')
       }
       for(let d of [-1,1]){
         streamBank(z,d*bank(z),Z,d*bank(Z));
         let x=d*(bank(z)-7);
         undergrowth(x,z,rand(11,27),pick(['stem','fern1','whitebell','daisy','fern0']));
         if(z%36===18)stone(d*(bank(z)+2),-4,z,rand(8,18),h(z)+rand(3,13),rand(11,23))
       }
     }
   }
   for(let z of [486,666,846]){
     const span=bank(z);
     face('bank',-span,span,z,-2,h(z)+2,1.13)
   }
   for(let d of [-1,1]){
     for(let z of [486,666]){
       let x=d*42,y=h(z);
       skin('wall',x,-5,z,[[0,8],[y+11,6]],7);
       box('timber',x,y+6,z,7,63,7,1.13);
       box(brass,x,y+58,z,11,2,11);box(ash,x,y+60,z,13,4,13);
       beam(ash,[x,y+59,z],[x+d*19,y+59,z],3);
       lamp(x+d*14,y+42,z,.72,'#ffac49',true);
       for(let k=0;k<2;k++)stone(d*(56+k*10),-4,z+(z===486?-8:8),21,h(z)+5,16)
     }
     for(let i=0;i<7;i++){
       let a=q=>[d*41,19-18*((q-3.5)/3.5)**2,486+q*(180/7)];
       beam('timber',a(i),a(i+1),4.3,1.16)
     }
   }
   for(let d of [-1,1]){
      for(let j=0;j<8;j++){
         let z=728+j*16,x=d*(shore(z)+9);
         if(j%2===0)card('fern0',at(x,h(z)-1,z),29,34,[1.31,1.03,.92]);
         if(j>2)card('lotus',at(x+d*15,-1,z+23),27,15,[1.09,1.04,.89])
      }
      for(let j=1;j<8;j++){
        let x=d*(15+j*11);
        if(j>1)undergrowth(x,839+sin(j)*2,rand(10,23),pick(['shrub','fern0','stem','flowers']))
      }
   }
   // Mossy cliffs are outside the water curtain, leaving a real downstream
   // basin for the reflections, the splashes and the fish to move through.
   for(let side of [-1,1]){
     for(let i=0;i<21;i++){
       let z=55*i-94,x=side*(425+rand(0,89)),w=rand(71,129),H=rand(92,231);
       stone(x,-3,z,w,H,w,true);
       grove(x-31*side,H-13,z,rand(143,364),pick(['pine','oak','large']),pick([fir,[1.47,1.31,1.11]]));
       if(side>0&&z>382&&z<786)continue;
       if(z>898&&side<0)continue;
       let U=side*(shore(z)+rand(86,144)),e=rand(16,97);
       stone(U,-9,z,69,e,54,true);
       grove(U,e-13,z,rand(102,176),'elm',pick([ochre,maple,[1.08,.91,.73]]))
     }
   }
   for(let j=0;j<20;j++){
     let x=rand(-546,496);
     stone(x,-6,1143,102,rand(116,234),97,true);
     grove(x,125,1118,rand(179,338),pick(['pine','large']),[1.42,1.38,1.27]);
     grove(x,-8,-64,rand(210,269),pick(['large','elm']),ochre)
   }
   function waterfall(X,Z,W,H,az){
     const nx=sin(az),nz=cos(az);
     const pos=(x,y,q)=>[X+x*nz+nx*q,y,Z-x*nx+nz*q];
     const v=(a,b,c)=>at(...pos(a,b,c));
     const foams=[];
     for(let d of [-1,1])for(let j=0;j<4;j++){
       let q=pos(d*W*(.66+.052*sin(j*2.1)),15+j*26,-8);
       stone(...q,21,18,22,true);
       card(j%2?'fern1':'shrub',at(q[0],q[1]+15,q[2]),33,28,[1.2,1.06,.91])
     }
     for(let j=0;j<18;j++){
       let q=pos(W*(j/17-.5),H-3,-12);
       card(j%3?'shrub':'fern1',at(...q),21,rand(16,28),[.97,1.19,.93]);
     }
     for(let j=-3;j<=3;j++){
       let x=j*W*.41,[u,y,z]=pos(x,-6,-65);
       let r=H*(1.06+.086*abs(j))+5*cos(j*2.11);
       stone(u,-10,z,W*.52,r,56,true);
       if(abs(j)>=2){
         const b=pos(x*1.15,-4,-3);
         stone(...b,W*.38,r*.62,39,true);
         if(j%2===0)grove(b[0],r*.61-12,b[2],124,'elm',ochre)
       }
       grove(u,r-18,z,rand(92,165),pick(['elm','pine']),pick([maple,ochre,[1.49,1.53,1.56]]))
     }
     for(let i=0;i<12;i++){
       const side=i%2?1:-1,q=pos(side*W*rand(.62,.97),-3,rand(19,51));
       stone(...q,rand(18,36),rand(16,55),rand(14,31),i%4===0)
     }
     for(let j=0;j<19;j++){
       let l=(j/19-.5)*W,r=l+W/19+.23,q=rand(.5,3.9);
       let p=s=>q+s*s*13-9;
       if(j===4||j===14)continue;
       for(let k=0;k<5;k++){
         const a=k/5,b=(k+1)/5;
         const P=(x,k)=>v(x*(1+.071*k*k),H*(1-k),p(k));
         quad('white',P(l,a),P(r,a),P(l,b),P(r,b),1,17)
       }
       quad('seaMarble',v(l,H,p(0)),v(r,H,p(0)),v(l,H+1,-49),v(r,H+1,-49),1.04,17);
       foams.push([l,rand(0,1),rand(0,2.78)])
     }
     for(let j=0;j<38;j++)foams.push([rand(-.54,.54)*W,rand(0,1),rand(0,3.79)]);
     draw.push(({t,s,u})=>{
       const d=hypot(X-u,Z-s),num=d<500?foams.length:18;
       for(let j=0;j<num;j++){
         let [x,o,r]=foams[j],a=(o+t*1.21)%1;
         let k=sin(a*PI),y=2+6*k*(1+r*.68),q=10+a*15;
         let p=v(x,y,q);
         halo(p,3+r,2+r,'#d5fffe',k*.79);
         if(j<16){
           halo(v(x,y*.73,q),17,15,'#d4feff',.29*k);
           const r=(o+t*.61)%1;
           halo(v(x,(1-r)*H,-4+13*r*r),2.1,17,'#dfffff',.49)
         }
       }
       for(let j=0;j<3;j++){
         let a=(t*.37+j*.31)%1;
         halo(v((j-1)*.26*W,8+a*28,28+.38*W*a),W*.54,W*.33,'#cfffff',.196*sin(a*PI))
       }
     })
   }
   waterfall(255,561,117,149,-2.34);
   waterfall(-78,993,148,173,2.92);
   // Trees are planted with 3D stems and a tiered canopy. Maple leaves
   // fall through the frame and travel downstream independently.
   function acer(x,z,R,side){
     const y=abs(x)>shore(z)+24?0:h(z);
     tree(x,y-4,z,R,side,true);
     const X=x+R*side,Y=y+6.7*R;
     for(let i=0;i<13;i++){
       const a=i*TAU/13,r=(i%3===0?1:3)*R,w=rand(3.11,5.93)*R;
       card('elm',at(X+cos(a)*r,Y+R*(i%3===0?1.38:-.88)+rand(-10,15),z+sin(a)*r),w,w*.86,pick([maple,ochre,[1.36,.49,.34],[1.26,.88,.77]]),1,[.01,.012,.996,.854])
     }
     let b=rope([X,y+R*6.42,z],[X+R*side*2.67,y+R*7.1,z-12],R*1.12,7,ash,1.24);
     for(let i=1;i<5;i++){
       let [u,v,w]=b(i*.215);charm(u,v-6,w,.86,i%2?brass:'#ff9262',true);
       beam(ash,[u,v,w],[u,v-5,w],.78)
     }
   }
   for(let [x,z,r,d]of [[-152,405,17.3,1],[171,345,16.5,-1],[112,125,21,-1],[-119,205,18,1],[-126,691,17,1],[139,749,14,-1],[-148,817,17,1],[146,819,17,-1]])acer(x,z,r,d);
   for(let j=0;j<119;j++){
     const z=rand(46,830),x=rand(-.96,.96)*shore(z),q=rand(1.1,3.18),y=h(z)+.48;
     if(isBridge(z))continue;
     tri(at(x-q,y,z),at(x+q,y,z+q),at(x+.36*q,y+.42,z-q*1.6),pick([rust,'#ffc550','#d44332']))
   }
   const leaves=Array.from({length:76},(_,j)=>[rand(-163,159),rand(143,917),rand(0,1),rand(.85,1.76),j%3?rust:brass]);
   draw.push(({t,s})=>{
     for(let [x,z,a,r,c]of leaves){
       if(abs(s-z)>399)continue;
       const f=(a+t*(.039+.041*r))%1,b=t*1.77+a*21,X=x+13*sin(b*.53)+6*cos(b*.86),Z=z+f*62;
       let y=h(Z)+112*(1-f),u=cos(b)*r*1.7,v=sin(b*1.19)*r;
       const pt=(l,d)=>at(X+l*u,y+r*d,Z+l*v-u*d);
       tri(pt(-1,.1),pt(.18,-.54),pt(.19,.32),c,11);
       tri(pt(-.63,-.86),pt(.63,-.54),pt(.86,.55),'#ee843e',11);
       tri(pt(1,.14),pt(.59,.79),pt(-.34,-.1),c,11)
     }
   });
   picnic(-59,381);
   const pond=[[38,895,.72,1],[-46,912,1.13,0],[6,874,.21,1]];
   draw.push(({t,u,s,dt,reduced})=>{
     if(s<345)return;
     if(state.grain>0){
       if(state.grain>3.03&&state.grain-dt<=3.03)state.waterStep=true;
       state.grain=max(0,state.grain-dt)
     }
     const time=state.grain||0,q=min(1,time*.57,max(0,(8-time)*.46));
     for(let [j,[x,z,a,ochre]]of pond.entries()){
       let b=t*(.36+.059*j)+a*TAU;
       let X=x+31*sin(b),Z=z+16*cos(b),yaw=atan2(31*cos(b),-16*sin(b));
       X+=(j*13-12-X)*q;Z+=(865+5*sin(t+j)-Z)*q;
       const leap=sin(PI*min(1,max(0,(time-2-j*.72)*1.02)));
       const y=-2.03+.94*cos(3*b)+q*2.78+(reduced?0:19.2*leap);
       koi(X,y,Z,t+j*.71,yaw*(1-q)+PI*q,ochre,leap);
       if(q>.27||y>-1.45){
         const f=(t*.64+a)%1;ripple(X,.22,Z,8+f*13,f,'#a0dfd9',12)
       }
     }
     if(state.pondPause&&time<3.9){
       const X=4*cos(.84*t),Y=3+3.8*sin(t*.96),Z=855+4*sin(t*.58);
       for(let j=-2;j<=2;j++){
         let a=j*.79+t*.57;
         tri(at(X,Y,Z),at(X+sin(a-.67)*4,Y+1.3,Z+cos(a-.67)*4),at(X+sin(a)*9,Y+3.2,Z+cos(a)*9),'#ff9556',11)
       }
       blip(X,Y+4,Z,1.31,'#ffc18e')
     }
     if(time>4)for(let i=0;i<12;i++){
       let q=wildEase(8,7.15+i*.026,time);
       const j=(i*11%13)*2.47-14;
       let p=at(j*q,11+q*15-(q*q)*25,825+q*(44+j*.44));
       card('#ffe5a2',p,1.67,1.43,.96,1)
     }
   })
 }
 function picnic(x,z){
   const y=h(z)+.5;
   // A checked blanket sewn in one layer to avoid grazing-angle z-fighting.
   for(let i=-5;i<5;i++)for(let j=-4;j<4;j++){
     const r=(i+7)%2+(j+8)%2;
     flat(['#a43235','#db6452','#ffdda3'][r],x+i*8,x+(i+1)*8,z+j*8,z+(j+1)*8,y,1.08,0)
   }
   for(let side of [-1,1]){
     for(let i=0;i<22;i++){
       let a=x-39+i*3.69;
       beam('#f6bd91',[a,y,z+32*side],[a+.41,y+.14,z+36*side],1.23)
     }
     box('#e2aa7f',x+side*29,y,z-14,13,2.1,22);
     box('#226568',x+side*29,y+2.06,z-14,12,1.7,21)
   }
   shadow(x,y-.5,z,51,41,.46);
   const X=x-25,Z=z+14;
   skin('straw',X,y,Z,[[0,9,6.6],[14,12,9.4]],10,.84);
   skin('#6e4828',X,y+13.9,Z,[[0,12.4,9.72],[1.6,12.4,9.72]],10);
   for(let i=0;i<12;i++){
     const p=k=>[X+11*cos(k*PI/12),y+15+12.4*sin(k*PI/12),Z];
     beam('#935631',p(i),p(i+1),1.62)
   }
   for(let j=0;j<8;j++){
     let v=X+8*cos(j*2.42),w=Z+6.1*sin(j*2.42);
     skin(j%2?'#d03f2d':'#fdb739',v,y+14,w,[[0,1.87],[2,3],[4.2,2.45],[5,.91]],6,1.15)
   }
   card('tea',at(x+17,y+.21,z+4),10,10,1.22);
   card('berry',at(x-11,y+.3,z-2),13,12,1.04);
   lamp(x-61,y+44,z+13,.81,'#ffc176');
   lights.push([...at(x,y+21,z),72,.94,'#ffa153']);
   for(let j=0;j<2;j++){
     let v=x+4+j*20,w=z+19;
     skin('#92e6db',v,y,w,[[0,2.5],[5.1,3.7]],9);
     skin('#803426',v,y+5.15,w,[[0,2.97],[.36,3.01]],9)
   }
   draw.push(({t,s,flags})=>{
     if(abs(s-z)>379||!flags.wildLunch)return;
     skin('#f5e4bc',x,y,z-11,[[0,7],[1.7,11]],12);
     const tea=flags.wildLunch===1;
     for(let j=0;j<5;j++){
       const X=x+5*cos(j*TAU/5),Z=z-11+5*sin(j*TAU/5);
       skin(tea?'#f4ae5d':'#aa3b62',X,y+1.8,Z,[[0,3],[2.33,3.8],[4.33,1.5]],6,1.23)
     }
     for(let j=0;j<15;j++){
       const a=(t*.36+j*.142)%1;
       halo(at(x+4+(j%2)*20+sin(t+j)*2.1,y+5+a*13,z+19+cos(t+j)),3.4,4.5,'#ffe0c6',.23*sin(a*PI))
     }
   })
 }
 function koi(x,y,z,t,angle,ochre,jump){
   const skin=ochre?'#f2743c':'#ffbf42',fin=ochre?'#fffac6':'#ffeb95';
   const pt=(s,u,j)=>{
     let dx=u+(.18-s*.036)*sin(t*4.7+s*.29)*3,dz=s;
     return at(x+sin(angle)*dz+cos(angle)*dx,y+j+sin(t*2.41)*jump*s*.27,z+cos(angle)*dz-sin(angle)*dx)
   };
   const body=[[8,.49],[4,3.63],[-3,3.28],[-8,1.13],[-11,.47]];
   for(let j=1;j<body.length;j++)for(let i=0;i<7;i++){
     const p=(i,j)=>pt(body[j][0],body[j][1]*cos(TAU*i/7),body[j][1]*sin(TAU*i/7));
     quad((i+j)%3===1?fin:skin,p(i,j),p(i+1,j),p(i,j-1),p(i+1,j-1),1,11)
   }
   for(let d of [-1,1]){
     tri(pt(-8,0,0),pt(-12,0,0),pt(-17,d*5,.7),fin,11);
     tri(pt(4,d*2,1),pt(-2,d*2,1),pt(-4,d*6,1.8),skin,11);
     card('#282540',pt(5,d*2.36,1.57),.94,.95,1,1)
   }
 }
 archway();
 if(mist)rainWood();else if(tide)lowTide();else gorge();
 m.dawnDraw=ctx=>{
   const [u,s]=g.local(ctx.cam.x,ctx.cam.z);
   const c={...ctx,s,u,flags:ctx.memo?.flags||{},t:ctx.reduced?9.7:ctx.t};
   for(let step of draw)step(c)
 }
}

;
// Map002 (20,4). The staircase is three tiles wide and two tiles deep.
// Use the face of the wall for the aperture and the actual elevation of its landing.
const academyEntry={
 CORRIDOR:{x:656,z:160,y:32,half:16.4,height:64,bottom:224,steps:6,span:48,edge:12},
 CLINIC:{x:304,z:192,y:0,half:15,height:64,sign:525},
 BATH:{x:432,z:192,y:0,half:20,height:64,sign:537},
 SUPPER:{x:880,z:192,y:0,half:20,height:64,sign:539},
 FORGE:{x:1008,z:192,y:0,half:15,height:64,sign:516}
};
// The eye rides a continuous slope through the treads. Ease the first and
// last half steps. The final tread is a level landing in front of the door.
function academyRise(x,z){
 const p=academyEntry.CORRIDOR;
 if(z>=p.bottom||z<p.z||Math.abs(x-p.x)>p.span)return 0;
 const run=p.bottom-p.z,tread=run/p.steps;
 const d=p.bottom-z,b=run-tread*.72,r=.44*tread;
 const u=Math.min(d,b-d);
 const height=u<0?0:u<r?u*u/(2*r):u-r*.5;
 const h=p.y*height/(b-r);
 return d<b*.5?h:p.y-h
}


// Each plan follows map cells, with the exterior threshold at (0,0), +s facing in.
// The floor, masonry, furniture, interaction points and pathfinder all share this plan.
function academyPlan(key,meta,X,Z,x0,y0,rows,edge,build){
 const cells=new Set(),rects=[],solid=[],items=[];
 const u=x=>(x-x0)*X,s=y=>(y0-y)*Z;
 const cell=(x,y)=>y*128+x;
 for(const [top,bottom,a,b] of rows){
   rects.push([u(a-.5),u(b+.5),Math.max(0,s(bottom+.5)),s(top-.5)]);
   for(let y=top;y<=bottom;y++)for(let x=a;x<=b;x++)cells.add(cell(x,y));
 }
 const occupied=(x,y)=>x>=0&&x<64&&y>=0&&y<40&&cells.has(cell(x,y));
 const block=(x,z,w,d,r=5.75)=>solid.push([x-w/2-r,x+w/2+r,z-d/2-r,z+d/2+r]);
 const item=(name,x,z,w,d,...args)=>{items.push([name,x,z,w,d,...args]);if(w&&d)block(x,z,w,d)};
 build(item,block,u,s);
 const length=s(Math.min(...rows.map(a=>a[0]))-.5);
 function inside(x,z){return occupied(Math.floor(x/X+x0+.5),Math.floor(y0-z/Z+.5))}
 const start=Math.min(0,...rects.map(r=>r[0])),end=Math.max(...rects.map(r=>r[1]));
 function pass(x,z){
   if(z<0||z>length-6||x<start||x>end)return false;
   if(!meta.side&&z<12&&Math.abs(x)>edge+z*.42)return false;
   if(meta.side&&z<5.6)return false;
   const b=Math.max(0.001,z-5.6);
   if(!(inside(x-5.6,b)&&inside(x+5.6,b)&&inside(x-5.6,z+5.6)&&inside(x+5.6,z+5.6)))return false;
   for(const r of solid)if(x>r[0]&&x<r[1]&&z>r[2]&&z<r[3])return false;
   return true
 }
 function lane(x,z){
   if(z<5&&!meta.side)return edge+z*.42;
   let span=0;
   for(const [a,b,l,r] of rects)if(z>=l&&z<=r)span=Math.max(span,x<0?-a:b);
   return Math.max(edge,span-5.5)
 }
 const plan={key,u,s,X,Z,x0,y0,items,solid,rects,occupied,start,end,edge,rows};
 return {...meta,plan,pass,lane,length,room:true,campus:true,spawn:meta.view[0]};
}
const bathAxis=627;  // (34 - 5.5) * 22, Map009. The water is east of the changing room.
const homePlaces={
 CORRIDOR:academyPlan('CORRIDOR',{title:'学院走廊',subtitle:'石廊',sight:'自室楼梯',activity:'回自室',exit:'回训练场',seed:26061,at:406,view:[42,0,0,-.047],level:s=>Math.max(0,Math.min(30,(s-420)*.42))},
  26,24,15,21,[[1,21,14,16],[4,6,11,19],[5,5,10,20],[13,17,13,17],[14,16,2,28],[15,15,1,29],[17,17,7,7],[17,17,23,23]],academyEntry.CORRIDOR.edge,(prop,block,x,z)=>{
   for(const d of [-1,1]){
     for(const y of [13.37,16.72])prop('guard',d*53,z(y),15,15,d);
     for(const v of [5,11])prop('column',d*x(15+v),z(14.12),19,17);
     prop('plant',d*x(28),z(14.23),12,11,'a_bloom');
     prop('plant',d*x(17),z(4.24),13,13,'a_planter');
     block(d*111,z(5),73,77,3);for(const zz of [z(4),z(6)])block(d*72,zz,24,24,3)
   }
  }),
 ROOM:academyPlan('ROOM',{title:'自室',subtitle:'石砖小屋',sight:'向阳窗',activity:'开窗',exit:'回学院走廊',seed:23031,at:158,view:[60,0,-.018,-.066],level:s=>Math.min(0,(s-48)*.28)},
  26,24,11,12.5,[[4,10,6,17],[7,10,4,5],[4,7,18,18],[11,13,10,12]],26,(prop,block,x,z)=>{
   for(const d of [-1,1])prop('plant',d*52,61,13,13,'a_planter');
   prop('shelf',-117,205,50,19,'a_book');prop('shelf',-65,205,50,19,'a_china');
   prop('barrel',-29,202,17,17,'a_bucket');
   prop('sofa',78,202,88,24);prop('round',130,201,16,16);
   prop('study',-91,153,51,27);
   for(const d of [-1,1])prop('chair',-91+39*d,154,14,14,d);
   prop('bed',-164,130,57,30,'low');prop('night',-183,92,20,24);prop('bench',-156,59,28,13);block(-180,65,14,23);
   prop('desk',156,84,20,65);prop('barrel',182,135,12,11,'a_pitcher')
  }),
 CLINIC:academyPlan('CLINIC',{title:'医务室',subtitle:'病房与药房',sight:'病床边',activity:'探望',exit:'回训练场',seed:28081,at:113,view:[108,-158,1.004,-.109]},
  30,29,15,14,[[5,11,5,9],[6,10,4,10],[10,10,11,18],[10,11,12,18],[12,12,13,17],[13,14,15,15],[7,9,15,15],[4,6,12,17],[5,6,18,18]],9,(prop,block,x,z)=>{
   for(const y of [5.55,8.55])for(const i of [5,7,9])prop('bed',x(i),z(y),27,53,'plain');
   for(const y of [6,9])prop('chair',x(4),z(y),15,15,-1);
   for(const i of [6,8])prop('barrel',x(i),z(5.15),16,17,'a_linen');
   prop('barrel',x(10),z(6.3),19,20,'a_pail');block(-154,243,20,13);
   prop('bed',x(18),z(5.53),26,52,'blue');
   prop('shelf',0,293,50,20,'a_book');prop('shelf',52,293,50,20,'a_china');prop('meds',-61,290,58,24);
   prop('plant',89,113,13,13,'a_bloom');
   prop('chair',-70,260,14,14,-1)
  }),
 SUPPER:academyPlan('SUPPER',{title:'学院食堂',subtitle:'四张木桌',sight:'食堂长桌',activity:'开饭',exit:'回训练场',seed:1911,at:202,view:[80,0,0,-.086]},
  24,26,17.5,16,[[4,13,11,24],[5,11,10,25],[14,14,16,19],[15,16,17,18],[5,10,4,7],[6,10,3,3],[11,11,4,6],[8,8,8,9]],18,(prop,block,x,z)=>{
   for(const d of [-1,1])for(const y of [6.5,9.5]){
     prop('table',d*84,z(y),73,39,y>8?'a_daisy':'a_vase');
     for(const i of [-1,1])for(const j of [-1,1])prop('stool',84*d+48*i,z(y)+j*13,14,13)
   }
   prop('oven',120,312,56,26);
   prop('shelf',0,315,46,18,'a_china');prop('shelf',-36,315,23,18,'a_bottles');
   prop('shelf',-153,315,22,18,'a_silver');prop('shelf',-311,278,24,19,'a_fruit');
   prop('shelf',-274,278,24,19,'a_bread');prop('kitchen',-288,246,87,21);
   prop('counter',-252,236,20,27);block(-284,278,92,40);
   prop('plant',-324,143,13,12,'a_bloom');block(-324,127,18,21);block(-184,288,18,19);block(-150,305,52,25);
   for(const [i,j,t]of [[10,5.43,'pail'],[10,6.4,'keg'],[10,11,'pot'],[11,12,'sack'],[11,13,'pot'],[12,13,'pot'],[23,13,'pot'],[24,13,'pot'],[24,12,'pot'],[25,11,'barrel'],[25,5.25,'barrel'],[24,4.3,'bucket'],[19,4.17,'barrel'],[11,5.1,'keg'],[6,10.8,'pail'],[5,11,'barrel'],[7,10,'barrel']])prop('barrel',x(i),z(j),18,18,'a_'+t);
   prop('grain',-96,309,60,26);
  }),
 BATH:academyPlan('BATH',{title:'学院浴场',subtitle:'更衣间与浴池',sight:'浴池边',activity:'选浴盐',exit:'回训练场',seed:905,at:145,view:[94,bathAxis,0,-.079]},
  22,24,5.5,22,[[14,22,5,6],[9,13,3,8],[10,12,2,9],[11,11,10,10],[10,12,11,22],[10,12,23,25],[4,18,25,43],[5,17,24,44],[7,14,23,23]],16,(prop,block,x,z)=>{
   for(const i of [3,4,7,8])prop('locker',x(i),311,21.8,21,i===4||i===7?'a_b_locker2':'a_b_locker');
   for(const i of [2,9])prop('locker',x(i),288,21.8,20,i===9?'a_b_locker2':'a_b_locker');
   prop('towel',0,304,43,20);
   for(const i of [4,7])prop('barrel',x(i),z(10.45),17,14,'a_b_basket');
   for(const j of [10.04,11.96])prop('plant',x(11),z(j),10,10,'a_b_petal');
   for(const i of [25,31,37,43])prop('marble',x(i),425,20,20);
   for(const i of [27,41])for(const y of [4.9,17.3])prop('pedestal',x(i),z(y),16,16);
   for(const i of [28,34,40])for(const y of [4.2,17.98])prop('bathseat',x(i)+(i===34&&y>10?56:0),z(y),13,13);
   for(const y of [6,9,12,15])prop('bathseat',x(44),z(y),14,13);
   prop('bird',bathAxis,381,23,18);
   prop('tea',bathAxis-46,140,32,23);
   block(bathAxis,264,326,147,8.5);block(bathAxis,264,272,188,8.5)
  })
};
// A local, bounded graph, built on demand from the same collision predicates as manual walking.
function schoolPath(g,clear,x,z,a,b){
 const src=[x,z],dst=[a,b],cache=g.schoolNav||(g.schoolNav=(()=>{const cells=new Map();
   for(let s=4;s<g.L-4;s+=9)for(let u=-Math.ceil(Math.abs(g.plan.start)/9)*9;u<g.plan.end;u+=9)
     if(g.pass(u,s))cells.set(u+s*4096,g.flat(u,s));
   return cells
 })());
 let best=new Map(),parent=new Map(),q=[],goal=-1;
 for(let [key,p] of cache){
   const d=Math.hypot(x-p[0],z-p[1]);
   if(d<25&&clear(x,z,...p)){best.set(key,d);q.push(key)}
 }
 while(q.length){
   let win=0,min=Infinity;
   for(let i=0;i<q.length;i++){
     const p=cache.get(q[i]),score=best.get(q[i])+Math.hypot(p[0]-a,p[1]-b);
     if(score<min){min=score;win=i}
   }
   const k=q[win];q[win]=q.at(-1);q.pop();const p=cache.get(k);
   if(Math.hypot(p[0]-a,p[1]-b)<25&&clear(...p,a,b)){goal=k;break}
   for(let i of [-9,0,9])for(let j of [-36864,0,36864]){
     if(!i&&!j)continue;
     const w=k+i+j,t=cache.get(w);if(!t)continue;
     let d=best.get(k)+(i&&j?12.727922:9);
     if(d>=(best.get(w)??Infinity)-.0001||!clear(...p,...t))continue;
     if(!best.has(w))q.push(w);best.set(w,d);parent.set(w,k)
   }
 }
 if(goal===-1)return [];
 const raw=[dst];for(let k=goal;k!==undefined;k=parent.get(k))raw.push(cache.get(k));
 let p=src,out=[];
 while(raw.length){
    const i=raw.findIndex(t=>clear(...p,...t));if(i<0)return [];
    p=raw[i];out.push(p);raw.length=i
 }
 return out
}

// Draw in the same units as the outdoor training yard. Walls only occur at
// exposed edges of the floor plan. A single top surface owns each floor cell.
function homeScene(m,g,env){
 if(g.openAir)return schoolGarden(m,g,env);
 const parlor=g.key==='PARLOR',drill=g.key==='DRILL',craft=g.key==='CRAFT',forge=g.key==='FORGE';
 const {at,quad,flat,face,cuboid:box,card,beam,cone,halo,lights,roll}=m;
 const {crowd,shade}=env,{X,Z,x0,y0,occupied,rows,u:U,s:S,items}=g.plan;
 const {min,max,sin,cos,abs,PI,ceil,round}=Math;
 const bath=g.key==='BATH',room=g.key==='ROOM',clinic=g.key==='CLINIC',hallway=g.key==='CORRIDOR',supper=g.key==='SUPPER';
 const wall=bath?'a_b_cold':parlor?'a_w_wall':drill?'a_w_beam':'a_wall',base=bath?'a_b_coldFoot':parlor?'a_w_base':drill?'a_w_brick':'a_foot',stone=bath?'a_b_white':'a_counter';
 const wood='a_grainwood',earth='#513b24',deep='#332b20',shadeWood='#684c2c',oak='#997243',paper='#d5c292',iron='#49463c',sides=[-1,1];
 const H=bath||drill?98:hallway?102:room?83:parlor?95:craft?94:86;
 const rad=(x,y,z,r,p,tint='#ffe4b4')=>lights.push([...at(x,y,z),r,p,tint]);
 const picture=(tex,x,y,z,w,h,v=1,kind=0)=>face(tex,x-w/2,x+w/2,z,y,h,v,0,kind);
 const turn=(tex,x,y,z,w,h,v=1,kind=0,dir=1)=>face(tex,x,x,z-dir*w*.5,y,h,v,dir*w,kind);
 const shadow=(x,z,w,d)=>shade(x,z,w*.73+4,d*.72+4,.64);
 const top=(tex,x,y,z,w,d,v=1)=>flat(tex,x-w*.5,x+w*.5,z-d*.5,z+d*.5,y,v,0);
 const walls=[],cells=new Set(),insideWidth=g.entry?.half||20,opening=g.entry?.height||64;
 function floorTile(x,y,a,b,l,r){
   let c=room?'a_bond':hallway?'a_flag':'a_tan',uv=null;
   if(room){
     const i=(x%2)*.5,j=(y%2)*.5;
     uv=[i+.001,j+.001,i+.499,j+.499]
   }
   if(bath){
     const changing=x<10&&y>=9&&y<14;
     c=changing?'a_b_aqua':x<=22?'a_b_tile':x<=25&&y>=10&&y<=12?'a_b_bridge':x>=26&&x<=42&&y>=6&&y<=17?'a_b_pooldeck':'a_b_white';
     if(x>=27&&x<=41&&y>=7&&y<=15)return;
   }
   if(drill||craft){
     if(x===x0&&y<(drill?5:6))return;
     c='a_w_rug';
     if(drill&&((x>=4&&x<=12||x>=16&&x<=24)&&y>=7&&y<=15||x>=13&&x<=15&&y>=10&&y<=12)){
       c='a_w_pine';const i=(x%2)*.5,j=(y%2)*.5;
       uv=[i+.001,j+.001,i+.499,j+.499]
     }
   }
   if(parlor){
     c='a_w_damask';
     if(x>=19&&x<=28&&y>=6&&y<=11){
       c='a_a0_pattern';const i=x-19,j=y-6;
       uv=[.001+.0998*i,.001+.998*j/6,.001+.0998*(i+1),.001+.998*(j+1)/6]
     }
     if(x>=10&&x<=16&&(y===7||y===11)||x>=31&&y>=7&&y<=11)c='a_w_pool';
     if(x<10&&y>=8&&y<=10){
       c='a_a0_carpet';const i=Math.max(0,x-2),j=y-8;
       uv=[.001+.998*i/8,.001+.998*j/3,.001+.998*(i+1)/8,.001+.998*(j+1)/3]
     }
   }
   if(room&&y>=11||hallway&&y<=3)return;
   const edge=(!occupied(x,y+1)?1:0)+(!occupied(x,y-1)?1:0)+(!occupied(x-1,y)?1:0)+(!occupied(x+1,y)?1:0);
   // Unpainted stone, slightly darker where daylight cannot get under the sill.
   const v=(bath?.93:room?1.09:hallway?1.045:1.02)*(1-min(.145,edge*.062))*(.986+roll()*.028);
   flat(c,a,b,l,r,0,v,0,uv)
 }
 function boundary(x1,x2,z1,z2,i,j,edge){
   walls.push([x1,x2,z1,z2,i,j,edge])
 }
 for(const [a,b,l,r] of rows)for(let y=a;y<=b;y++)for(let x=l;x<=r;x++){
   let hash=y*128+x;if(cells.has(hash))continue;cells.add(hash);
   let p=U(x-.5),q=U(x+.5),z=max(0,S(y+.5)),s=S(y-.5);
   if(s<=.01)continue;
   floorTile(x,y,p,q,z,s);
   const high=H+(hallway&&y<=3?30:0);
   // Keep ceiling grain running in one direction. The small UV inset keeps adjacent tiles out.
   const ceiling=bath?'a_b_white':hallway?'a_wall':'a_grainwood';
   flat(ceiling,p,q,z,s,high,bath?.61:hallway?.65:.574,0);
   if(!occupied(x,y-1))boundary(p,q,s,s,x,y,'N');
   if(!occupied(x,y+1)||z===0)boundary(q,p,z,z,x,y,'S');
   if(!occupied(x-1,y))boundary(p,p,z,s,x,y,'W');
   if(!occupied(x+1,y))boundary(q,q,s,z,x,y,'E');
 }
 function masonry(ax,bx,az,bz,y0,y1,tone){
    const n=ceil((y1-y0)/28);
    if(y0>0&&n===1){
      // The window head follows the same top course as the neighbouring masonry.
      const material=bath?'a_b_coldTop':parlor?'a_w_lip':drill?'a_w_timber':'a_lip';
      quad(material,at(ax,y1,az),at(bx,y1,bz),at(ax,y0,az),at(bx,y0,bz),tone,0,[.003,.003,.997,min(.997,(y1-y0)/27.6)]);return
    }
    for(let i=0;i<n;i++){
      const l=y0+(y1-y0)*i/n;
      face(i===0?base:i===n-1?(bath?'a_b_coldTop':parlor?'a_w_lip':drill?'a_w_timber':'a_lip'):wall,ax,bx,az,l,(y1-y0)/n,tone*(i===0?.99:1),bz-az)
    }
 }
 function lintel(ax,bx,z,h,d,c=wood){
   box(c,(ax+bx)*.5,h,z,abs(bx-ax),d,3.2,.92)
 }
 function door(x,z,w,y,h,dir=1){
    const za=z-dir*.39;
    picture(deep,x,y,za,w,h);
    for(let d of sides){
      let xx=x+d*w*.236;
      for(let i=-1;i<=1;i++){
        const mid=xx+i*w*.149;
        box(wood,mid,y+.85,za-dir*.58,w*.146,h-2.5,1,.69+(i+1)*.041);
      }
      for(let k of [.18,.805])box(iron,xx,y+h*k,za-dir*1.35,w*.445,2.05,.7);
      box(iron,x+d*4,y+h*.424,za-dir*1.38,3.1,6,.86);
      box('#ae8a4e',x+d*4,y+h*.45,za-dir*2.44,2.71,2.1,2.15)
    }
    for(let d of sides)box(wood,x+d*(w*.5+1.44),y,z,3.6,h+4.6,5,.84);
    lintel(x-.55*w,x+.55*w,z-dir*1.8,y+h,4);
    lintel(x-.55*w,x+.55*w,z-dir*2,y+h+3.6,1.2,stone)
 }
 for(const [ax,bx,az,bz,i,j,side]of walls){
    const high=H+(hallway&&j<=3?30:0);
    const tone=({N:1.16,E:.94,W:1.04,S:.88})[side]*(.978+roll()*.04);
    if(az===0&&bz===0&&g.threshold){
      if(min(ax,bx)< -insideWidth)masonry(-insideWidth,min(ax,bx),0,0,0,high,tone);
      if(max(ax,bx)>insideWidth)masonry(max(ax,bx),insideWidth,0,0,0,high,tone);
      const left=max(-insideWidth,min(ax,bx)),right=min(insideWidth,max(ax,bx));
      if(right>left)masonry(left,right,0,0,opening,high,tone);
    }else if(room&&side==='N'&&j===4&&abs(i-11)<=1){
      masonry(ax,bx,az,bz,0,14,tone);masonry(ax,bx,az,bz,68,H,tone);
      if(i===10)masonry(ax,-27,az,bz,14,68,tone);
      if(i===12)masonry(27,bx,az,bz,14,68,tone)
    }else{
      masonry(ax,bx,az,bz,room&&j>=11?-14:0,high,tone)
    }
    if(!bath&&!(room&&j>=11)){
       if(ax===bx)box(earth,ax,high-8,(az+bz)*.5,2.2,3.1,abs(az-bz));
       else box(earth,(ax+bx)*.5,high-8,az,abs(ax-bx),3.1,2.2)
    }
 }
 if(g.threshold){
    for(const d of sides){
       box(wood,d*(insideWidth+1.28),0,1.72,2.92,opening+.4,3.2,.78);
       box(stone,d*(insideWidth+1.28),0,2.39,4.02,7.25,4.66,.97)
    }
    box(wood,0,opening-.45,2.19,2*insideWidth+7.1,5.2,4.28,.83)
 }
 // Low oak beams frame the ceiling. Leave the main axis free above the player.
 function rafter(x1,x2,z,y=H,h=6){
    const len=x2-x1;
    box(wood,(x1+x2)/2,y-h-.32,z,len,h,5.4,.78);
    for(let i of sides){
       const x=i<0?x1+1:x2-1;
       box(earth,x,y-11,z,4.3,8.1,5.88);
       beam(wood,[x,y-19.1,z],[x-i*15,y-5,z],3.9,.89)
    }
 }
 function stairs(a,b,l,r,y,n,delta){
    for(let i=0;i<n;i++){
      const k=l+i*(r-l)/n,q=l+(i+1)*(r-l)/n,top=y+(i+1)*delta;
      flat('a_counter',a,b,k,q,top,1.12,0);face('a_stepedge',a,b,k,top-delta,delta,1.16);
      face('#504a3a',a,b,k-.02,top-.61,.61,1.08)
    }
 }
 function smallWindow(x,z,y=27,id='a_sash',w=27,h=45,dir=1){
   picture(id,x,y,z-dir*.36,w,h,1.16,11);
   box(stone,x,y+2,z-dir*1.39,w*.92,2,4.86,1.05);
   rad(x,y+h*.41,z-dir*14,76,.24)
 }
 function canopy(){
   // A view through a real opening. The courtyard, eaves and trees occlude each other as the player moves.
   const upper=68,lower=14;
   for(const d of sides){
      box(wood,d*26.74,lower-.27,214,3.12,upper-lower+1,6,.92);
      box('#56422d',d*24.81,lower,214.7,.85,upper-lower,4);
      box(wood,d*25.46,lower,218.1,2.1,upper-lower,2.2);
   }
   box(wood,0,upper-1,214.4,58,3.84,5,.91);
   box(wood,0,lower-1.6,213.4,61,3.47,8.5);
   box('#ad9261',0,lower+1.81,212.56,62,1.44,10.6);
   for(let i of [-1,1])box(wood,i*12.1,57.3,215.8,1.08,9.7,1.2,.82);
   box(wood,0,57.5,215.2,51,1.47,2.6,.96);
   for(let j=0;j<8;j++)for(let i=-4;i<4;i++)flat('grass',i*52,(i+1)*52,216+j*44,260+j*44,0,1.09,0);
   for(let j=0;j<6;j++)flat('dirt',-16,16,217+46*j,263+46*j,.17,1.11,0);
   for(const d of sides){
      for(let i=0;i<5;i++){
        const z=292+55*i,x=d*(66+i%2*45);
        env.grove(x,0,z,105+i%3*19,['oak','elm','pine'][i%3],.97);
        card('shrub',at(x*.52,0,z-8),44,30,.95)
      }
      box('wall',125*d,0,437,117,44,31);
      box('cap',125*d,43.1,437,118,3.4,34);
   }
   for(let i=-5;i<6;i++)box('wall',i*34,-1,501,34,39,19,.96);
   rad(0,39,189,126,.32,'#ffeac4')
 }
 function cloister(){
   stairs(-39,39,420,492,0,9,30/9);
   for(const d of sides){
      box('a_wall',d*39,100,420,1.2,32,1.1);
      for(let y of [1,2,3]){
        const h0=(y-1)*10;
        box('a_foot',d*37.1,h0,S(4-y),3.7,11,24,.86)
      }
      for(let i of [4,10,20,26]){
        // one pass, for both branch ends
        if(d===1)continue;
        smallWindow(U(i<15?i-1:i+1),S(13.5),26,'a_arch',26,39)
      }
      for(let step of [7,9])picture('a_cell',d*step*26,0,S(13.5)-.32,32,66,1.03);
      for(let z of [360,384,408]){
        const left=z===384?60:54,right=z===384?116:91;
        for(let i=0;i<2;i++)top('a_b_water',d*(left+(right-left)*(i+.5)/2),.048,z,(right-left)/2,24,.76)
      }
      for(const z of [360,408]){
         box('a_counter',d*54,.09,z,3.5,3.1,24,1.05);
      }
      box('a_counter',d*60,.14,384,3,3.1,24,1.06);
      for(const z of [371,397])box('a_counter',d*60,.17,z,14,3.17,2.8);
      smallWindow(d*78,420,31,'a_sash',33,47);
      rad(d*47,45,401,119,.29);
      const end=d*376.6;
      if(d<0)turn('a_cell',end,0,144,27,64,1,0,-1);
      else turn('a_cell',end,0,144,27,64,1);
      top('a_step',d*208,.111,96,26,24);
      picture('a_cell',d*208,0,84.31,25.8,63,.9)
   }
   for(let z of [52,229,319])rafter(-39,39,z);
   for(const d of sides)for(const x of [95,232,337]){
       const u=d*x;
       box(wood,u,H-5.31,144,5,5,72,.77);
       for(const side of sides){
         const z=144+35*side;
         box(earth,u,H-11,z,5.1,8,3.3);
         beam(wood,[u,H-18,z],[u,H-4.84,z-side*14],3.7,.9)
       }
   }
   for(let i=0;i<3;i++)face('a_wall',-39+i*26,-13+i*26,420,102,30,.86);
   door(0,491,62,30,69);
   flat('a_cross',-65,65,84,204,.13,1.02,0);
   flat('a_runner',-39,39,.2,14,.1,1.02,0);
   for(let j=0;j<4;j++){
      const x=j%2?-35:35,z=70+j*92;
      const y=59;
      if(j===1)continue;
      box(wood,x,63,z,3,2,4,.87);beam(iron,[x,64,z],[x,y,z],.58);
      cone('#b59253',x,y-4,z,2.21,.9,4.1,7);cone(earth,x,y-4.64,z,2.4,2.4,.66,7)
   }
   // The second chime hangs from the vault at the crossing.
   beam(iron,[-36,H,162],[-36,78,162],.48);
   cone('#ae8440',-36,73,162,2.7,.91,5,8);cone(earth,-36,72.51,162,2.92,2.92,.61,8);
   crowd.push([-72,144,114,0])
 }
 function chamber(){
   stairs(-39,39,0,48,-13.44,5,13.44/5);
   door(0,1,56,-13.36,68,-1);
   canopy();smallWindow(156,216,30,'a_window',31,35);
   smallWindow(-178,144,30,'a_window',30,35);
   for(const z of [63,135,199])rafter(z>144?-143:-195,z>119?195:169,z,H,4.86);
   top('a_matroom',0,.13,72,78,48);
   top('a_hide',76,.128,151,67,56,1.15);
   rad(-85,46,150,108,.142)
 }
 function ward(){
   top('a_rugmed',-11,.14,246,58,50,1.06);
   top('a_runner',0,.165,8,29,15);
   for(const z of [134,225])rafter(-345,-135,z);
   rafter(-105,75,270);rafter(-105,105,91);
   smallWindow(-60,304.5,38,'a_arch',31,43);
   for(let x of [-270,-210]){
     picture('a_window',x,40,275.13,27,29,1.05,11);rad(x,56,249,90,.28)
   }
   rad(-24,41,268,111,.21);rad(-175,51,153,143,.18);
 }
 function canteen(){
   for(const z of [83,195,289])rafter(-168,168,z);
   rafter(-360,-240,184);
   top('a_runner',0,.13,10,48,19);
   picture('a_produce',-248,47,297.91,66,27,1.16);
   picture('a_meal',-301,39,298.34,33,29,1.06);
   picture('a_rack',-251,20,298.12,26,25);
   picture('a_cloth',66,9,324.51,45,46);
   for(let x of [19,137,-126])rad(x,59,149,173,.116);
   for(let i of [-1,1]){
     const x=154*i;
     picture('a_lamp',x,5,324.6,29,72,1.062);
     rad(x,60,288,124,.29)
   }
   crowd.push([-16,190,88,0],[30,213,97,0])
 }
 if(room)chamber();
 if(hallway)cloister();
 if(clinic)ward();
 if(supper)canteen();
 if(bath)academyBath(m,g,env);
 if(forge||g.side)wingArt(m,g,env,{top,smallWindow,table,door,turn,stairs,picture,rad,rafter,shadow,prop,cup,H});

 // Volumetric furniture uses the original illustrated faces and the wood or
 // fabric from the same tiles. Narrow edges and feet stay solid from the side.
 function legs(x,z,w,d,H,t=3){
    for(let a of sides)for(let b of sides){
       const xx=x+a*(w/2-t*.78),zz=z+b*(d/2-t*.78);
       box(shadeWood,xx,0,zz,t,H,t);box(earth,xx,.05,zz,t+.5,2,t+.5)
    }
 }
 function table(x,z,w,d,h){
    legs(x,z,w-3,d-3,h-1.7);
    box(earth,x,h-6,z,w-2.7,3.6,d-2.6);
    box(wood,x,h-2.8,z,w,2.63,d,.92);
    for(let i=0;i<4;i++){
      const v=z-d/2+d/8+d*i/4;
      box(wood,x,h-.28,v,w+.15,1.07,d/4-.088,.87+.04*(i%3))
    }
 }
 function cylinder(x,z,y,r,h,c){
   cone(c,x,y,z,r,r,h,12);cone(earth,x,y+h-.16,z,r+.33,r+.33,1.05,12)
 }
 function crockery(x,z,h,y=1){
   cone('#887259',x,h,z,4.2*y,6.34*y,1.04*y,12);
   cone('#ddd1b8',x,h+1.04*y,z,6.49*y,6.87*y,.57*y,12);
   cone('#b8ad95',x,h+1.66*y,z,4.98*y,4.8*y,.1,12)
 }
 function cup(x,y,z,ink='#dfd6b7'){
   cone(ink,x,y,z,2.07,2.86,4.51,10);
   cone('#864922',x,y+4.54,z,2.44,2.44,.035,10)
 }
 function prop([name,x,z,w,d,k]){
   const front=z-d/2;
   if(name!=='bed')shadow(x,z,w,d);
   switch(name){
    case 'shelf':{
       const low=k==='a_china'||k==='a_bottles'||k==='a_bread'||k==='a_fruit';
       const h=low?47:57;
       box(wood,x,0,z+2,w-2,h-4,d-5,.74);
       box(earth,x,1,z-d*.5+1.11,w-3,h-3,1.6);
       picture(k,x,.42,front-.23,w,h+(low?10:1),1.13);
       for(let dir of sides)box(wood,x+dir*(w/2-1),0,z,2.14,h-3,d-.4,.85);
       box(wood,x,h-3,z,w+.6,2.6,d+.41,.82);
       box(earth,x,h-3.57,front+.14,w,.88,1.06);
       break
    }
    case 'study':case 'meds':{
       table(x,z,w,d,22);
       if(name==='study'){
         top('#bba275',x,22.84,z,30,13,.89);
         cone('#70552f',x-12,22.92,z,2.73,3.24,4.07,8);
         cone('#7bada6',x-12,27,z,2.13,2.31,4.2,5);cone('#a8c7bb',x-12,31.2,z,2.31,0,3.47,5);
         top('#eadbb4',x+3,22.94,z-1,10,7);cup(x+13,22.87,z+4)
       }else{
         card('a_b_bluebottle',at(x-12,17,z+6),19,26,1.14);
         picture('a_b_bottle',x+13,19,z+5,17,18);
         top(paper,x+1,22.91,z-2,13,7);
         box('#614a28',x+5,22.94,z-5,10,1.44,5)
       }
       break
    }
    case 'chair':{
       legs(x,z,w,d,13,2.33);box(wood,x,12,z,w,2.68,d);
       for(let a of sides)box(earth,x+k*6.21,14,z+5.92*a,2.3,14.7,2.1);
       for(let y of [19,24])box(wood,x+k*6.21,y,z,2.39,3.02,d-.5,.79);
       break
    }
    case 'sofa':{
       legs(x,z,w-3,d-2,5,3.6);
       box('#482c1e',x,3.7,z+.58,w-2,7.28,d-2.36);
       box('#5c351e',x,10.74,z+9.2,w-1.9,20.34,6.12);
       face('a_leather',x-w*.5+2,x+w*.5-2,z+5.81,14,16.49,1.03);
       for(let i=0;i<4;i++){
          const xx=x-w/2+6+(i+.5)*(w-12)/4;
          box('a_fabric',xx,10.2,z-2.98,(w-12)/4-.5,4.87,d-6.23,.96)
       }
       for(let a of sides){
         const xx=x+a*(w/2-2.98);
         box('#623921',xx,6.4,z-.29,6.7,13.4,d-.6);
         box('a_fabric',xx,19,z-.61,6.9,2,d-.34,.85)
       }
       break
    }
    case 'round':case 'stool':case 'bathseat':{
       if(name==='round'){
         cylinder(x,z,0,6,1,shadeWood);cylinder(x,z,1,2.5,15,earth);
       }else legs(x,z,w*.81,d*.81,11,2.4);
       const y=name==='round'?16:10;
       cone(earth,x,y,z,w*.41,w*.53,2.45,10);
       cone(name==='bathseat'?'#c3955e':'#9c7d4f',x,y+2.46,z,w*.5,w*.51,.81,10);
       cone('#b29363',x,y+3.28,z,w*.37,w*.37,.17,10);
       break
    }
    case 'bench':table(x,z,w,d,14);break;
    case 'bed':{
       const side=k==='low',blue=k==='blue';
       const cloth=side?'a_cover':blue?'a_navy':'a_sheet';
       shadow(x,z,w,d);
       legs(x,z,w,d,12,3.67);
       box(earth,x,7,z,w,4,d);
       box('#e0d6b6',x,11,z,w-1.66,4.33,d-1.57);
       if(side){
         box(wood,x-27,5,z,3.18,17,d+.2);
         box('a_cover',x+6,13.5,z,w-18,3.52,d+.4,1.07);
         box('#e1d9bd',x-15.86,15.4,z,13,3.3,22);
         box(wood,x+27,6,z,2.36,12.46,d);
         for(let dir of sides)box(earth,x-27,5,z+dir*14,3.24,18,3.43)
       }else{
         box(wood,x,6,z+d*.5-1, w+.31,17,3.38,.82);
         const c=blue?'#374e6c':'#bc955d';
         box(c,x,13.91,z-7.01,w+.41,2.19,d-14.3);
         top(cloth,x,16.16,z-7,w+.5,d-14.6,1.035);
         box('#ded5b8',x,16.17,z+10.66,w+.61,.99,3);
         box('#efe6ce',x,15.37,z+17.39,w-6,3.47,10);
         box(wood,x,6,front+.12,w,10,2.61,.89);
         for(let dir of sides)box(wood,x+dir*(w*.5-1.26),1,front,2.96,17.6,2.94);
       }
       break
    }
    case 'desk':case 'night':{
       const night=name==='night';
       box(wood,x,1,z,w-1,22,d-1,.77);
       for(let i of [0,1,2]){
          const xx=x+(night?1:-1)*w*.49;
          box(wood,xx,2.5+i*6,z,1.88,5.5,d-2.56,.84+i*.044);
          box('#ad8b51',xx+(night?1:-1)*1.38,4+i*6,z,1.6,1.71,3.04)
       }
       box(wood,x,22,z,w+1.5,2.1,d+1);
       if(night){
          card('a_vase',at(x,21,z-6),15,22,.99);
          for(let y of [37,55])box(wood,-190.1,y,88,9.5,1.56,42,.85);
          rad(-171,32,91,74,.22)
       }else{
          for(let i=0;i<3;i++)box(i%2?earth:'#715337',x,24.13+i*1.8,z+20,12,1.73,15);
          top('#e7d6b3',x,29.65,z+20,10,13);
          top('#ecdcab',x-1,24.22,z-.7,13.6,18);
          for(let j=0;j<5;j++)top('#907549',x-4+j*1.92,24.28,z, .42,6+j%3*2);
          box('#312c26',x+1,24.19,z-15,4.7,5,4.7);
          beam(paper,[x+1,28,z-15],[x-4,39,z-16],.83);
          rad(146,35,82,96,.2)
       }
       break
    }
    case 'guard':{
       box('a_counter',x,0,z,18,4.71,18,.82);
       card(k===-1?'a_knight':'a_guard',at(x,4.42,z),24,61,1.102);
       break
    }
    case 'column':case 'marble':{
       const white=name==='marble',h=H;
       for(let [y,r,R,d,k,v]of [[0,12,12,4,stone,.87],[4,11.2,9,5,stone,.91],[9,9,9,h-18,wall,1],[h-9,9,11,4,stone,.94],[h-5,12,12,5,stone,.87]]){
         if(d>20){
           // A continuous shaft with stone courses, no overlapping caps.
           const point=(j,h)=>at(x+cos(j*PI/6)*r,h,z+sin(j*PI/6)*r);
           for(let j=0;j<12;j++)for(let section=0;section<4;section++){
              const y0=y+d*section/4,y1=y0+d/4,l=.003+(j%4)*.248;
              quad(white?'a_b_white':'a_counter',point(j,y1),point(j+1,y1),point(j,y0),point(j+1,y0),v*(.85+.153*sin(.79+j*PI/6)),0,[l,.003,l+.248,.997])
           }
           if(white)for(let j=0;j<12;j++){
              const a=j*PI/6;
              box('#a3a5a6',x+8.99*cos(a),y,z+8.99*sin(a),1,d,1)
           }
         }else cone(k,x,y,z,r,R,d,12,v)
       }
       break
    }
    case 'plant':card(k,at(x,.23,z),23,k==='a_planter'?49:k==='a_b_petal'?17:35,1.09);break;
    case 'barrel':{
       const h=k==='a_b_basket'?21:k==='a_pitcher'?22:26;
       card(k,at(x,.24,z),w*1.42,h,1.11);break
    }
    case 'table':{
       table(x,z,w,d,25);
       card(k,at(x,24.29,z),19,21,1.15);
       for(let a of sides){
         crockery(x+23*a,z+3,25.88,.93);cup(x+19*a,25.93,z+13);
         if(a<0||x<0)card('a_meal',at(x+a*25,21,z+4),12.9,13.21)
       }
       break
    }
    case 'oven':{
       const left=x-w/2;
       box('a_wall',x,0,z+5,w,78,d-9,.78);
       picture('a_fireside',x,0,front-.25,w,54,1.09);
       box('a_counter',x,53,front+6,w+4,3.3,17,.92);
       box('a_foot',x,0,front-3,w-6,3,9,.87);
       rad(x,21,front-15,138,.63,'#ffa964');break
    }
    case 'grain':card('a_grain',at(x,0,z),w,40,1.08);break;
    case 'counter':case 'kitchen':{
       box('a_foot',x,.1,z,w,23,d,.95);box('a_counter',x,23,z,w+1.3,2.77,d+1.1);
       if(name==='kitchen'){card('a_pitcher',at(x-20,22,z),15,18,1.18);cup(x,25.85,z-4)}
       break
    }
    case 'locker':{
       box(wood,x,0,z,w-1.1,50,d-1.2,.78);
       picture(k,x,.22,front-.14,w+.08,51,1.02);
       break
    }
    case 'towel':{
       table(x,z,w,d,19);
       picture('a_b_towel',x,0,front-.51,44,41,.96);
       break
    }
    case 'pedestal':{
       box('a_b_cold',x,0,z,14.5,5,14.5,.9);
       box('#969996',x,5,z,11,25,11);
       for(let i of [-4,0,4])box('#6b6e70',x+i,6,z-5.58,1.34,23,1.03);
       box('a_b_white',x,30,z,16.5,5,16.5);
       if(z>260)card('a_b_salts',at(x,32,z),14,14);
       break
    }
    case 'bird':card('a_b_bird',at(x,0,z),31,62,1.08);break;
    case 'tea':table(x,140,w,23,18.2);break
   }
 }
 for(const item of items)prop(item);
 // Ambient occlusion is baked once per room. A sill facing the sun stays
 // bright, a corner where two stone walls meet keeps a shadow along its foot.
 const verts=m.active,nearCache=new Map();
 function shelter(u,s){
    const key=round(2*u)+8192*round(2*s);
    let cached=nearCache.get(key);if(cached!==undefined)return cached;
    const closed=(x,z)=>z<=0&&g.threshold&&abs(x)<insideWidth?false:!occupied(Math.floor(x/X+x0+.5),Math.floor(y0-z/Z+.5));
    let value=0;
    for(const d of [-1,1]){
      value+=(closed(u+d*6,s)+closed(u,s+d*6))*.65;
      value+=(closed(u+d*20,s)+closed(u,s+d*20))*.35
    }
    value=min(2.44,value);nearCache.set(key,value);return value
 }
 for(let i=0;i<verts.length;i+=12){
    if(verts[i+11]!==0)continue;
    const x=verts[i]-g.x,z=g.z-verts[i+2],y=verts[i+1]-g.y;
    if(z>g.L+1||y<-.21)continue;
    const amount=shelter(x,z),skirt=max(0,1-y/23),high=max(0,min(1,(y-H+24)/21));
    const tone=1-.027*amount-skirt*(.07*amount+.018)-high*(.1+.046*amount);
    for(let j=5;j<=7;j++)verts[i+j]*=tone
 }

 function roomObjects(ctx,t){
   const memo=ctx.memo,flags=memo.flags;
   // Empty frames only appear when a photograph has actually been hung up.
   const prints=ctx.photos.slice(0,4);
   if(!prints.length){
     turn('a_b_pic',168,46,87,45,24,1,0,-1);
   }
   for(let i=0;i<prints.length;i++){
      const x=167.64,y=prints.length<=2?54:i<2?63:43,z=prints.length===1?87:87+(i%2?14:-14);
      box(earth,x+.55,y-8.94,z,1.31,17.88,25.9);
      turn('homePhoto'+i,x-.33,y-7.52,z,22.8,15.04,.996,11,-1)
   }
   const gifts=Object.keys(memo.gifts||{}).filter(k=>k!=='homeBell'&&k!=='tealight').slice(-6);
   const inks=['#bd795a','#678f77','#bba153','#81759c','#b2944c'];
   for(let [j,k] of gifts.entries()){
     const z=88+(j%3-1)*13,y=(j<3?37:55)+1.63;
     if(k.startsWith('petal')){
       cone(inks[Number(k.slice(-1))%5]||oak,-188,y,z,3.55,2.69,5.61,8);
       cone(earth,-188,y+5.62,z,2,2,1.25,8)
     }else if(k==='homeGlass'){
       cone('#799cab',-188,y,z,0,3.3,4,5);cone('#d6e9e6',-188,y+4,z,3.3,0,4,5)
     }else card(['a_vase','a_b_salts','a_b_basket','a_daisy','a_meal','a_pitcher'][j],at(-187.1,y-1,z),10,11,1.12)
   }
   const lit=!!memo.gifts?.tealight;
   cone('#705532',-179,24.12,97,4.48,3.41,1.55,9);cone('#e9d08d',-179,25.68,97,1.77,1.73,5.21,7);
   if(lit){
      for(let i=0;i<5;i++){
       const a=i*PI*.4+t*.10472,b=a+.4*PI;
       const pane=(v,h)=>at(-179+cos(v)*4.1,h,97+sin(v)*4.1);
       quad(inks[i],pane(a,34),pane(b,34),pane(a,25.74),pane(b,25.74),1.24,11);
       m.line(earth,pane(a,25.73),pane(a,34),.49)
      }
      cone('#584632',-179,34,97,5,1.3,2.76,10)
   }else cone('#f7d083',-179,30.9,97,1.1,0,3.76,6,1.14,11);
   halo(at(-179,31.8,97),12,13,'#ffb459',lit?.115:.09+.025*sin(t*3.47));
   if(flags.homeBell){
      let tones=['#ae884e','#c4a25e','#9b7546','#b6925c'];
      const tune=flags.wildSong||'';
      for(let i=0;i<4;i++){
        const x=12+i*2.92,dim=2.6+1.4*(i%3),z=207.22;
        const now=m.homeMusic?(performance.now()-m.homeMusic.at)*.001-i*m.homeMusic.beat:0;
        const sway=!ctx.reduced&&now>0&&now<.89?sin(now*13)*2.3*(1-now/.89):0;
        const v=x+sway+.48*sin(t*1.4+i*.35);
        beam(earth,[x,66,z],[v,62-dim,z],.29);
        cone(tune?['#ac856f','#b99c61','#62959a'][+tune[i]]||oak:tones[i],v,59-dim,z,1.61,.48,3.41,7,1.07)
      }
   }
   if(flags.homeBoat){
     const x=flags.homeBoat===1?-16:157,z=x<0?211:97,y=x<0?16.5:24.36;
     foldedNote(m,at(x,y,z),t,.61,'#956644',.15,true)
   }
   if(ctx.wet&&!ctx.reduced)for(let i=0;i<21;i++){
      const x=(i*17.44)%44-22,y=57-43*((i*2.64+t*.32*(1.+i%3*.4))%1);
      beam('#a3b6bc',[x,y,218.8],[x,y+1.77,218.8],.27,1,11)
   }
 }
 function infirmary(ctx,t){
   const stage=ctx.memo.flags.homePrism||0;
   if(!ctx.pals.includes(119))ctx.locals(m,g,-210,177,119,0,t);
   if(!ctx.pals.includes(113))ctx.locals(m,g,-274,199,113,0,t);
   if(stage<2||stage===4){
     cone('#73899b',-56,24.67,285,0,2.85,3.17,5);
     cone('#b8d4cd',-56,27.86,285,2.85,0,3.42,5,1.09,11)
   }
   if(stage===2||stage===3){
     const x=-60,y=61,s=303;
     for(const a of [0,PI*.5]){
       const d=3.31+.27*sin(t*1.74);
       beam('#f1da91',[x-d*cos(a),y-d*sin(a),s],[x+d*cos(a),y+d*sin(a),s],1.18,1.17,11)
     }
     halo(at(x,y,s),9.32,9.32,'#ffe4a3',.29)
   }
   if(stage===3&&Number.isFinite(m.homeLight)&&!ctx.reduced){
     const a=t-m.homeLight;
     for(let j=0;j<3;j++){
       const k=a-j*.52;
       if(k<0||k>2.2)continue;
       const v=k/2.2;
       halo(at(-262+v*52,69-v*27,208+12*j),2.2,2.4,'#ffe3a0',.55*sin(PI*v))
     }
   }
 }
 m.dawnDraw=ctx=>{
    if(!ctx.active)return;
    const t=ctx.reduced?1:ctx.t;
    if(m.wingMotion)m.wingMotion(ctx,t);
    if(room)roomObjects(ctx,t);
    if(clinic)infirmary(ctx,t);
    if(supper){
      const h=sin(t*4.17);
      halo(at(120,18,296),21+h,16+h*1.52,'#ffa95d',.133+.033*h);
      for(let j=-1;j<=1;j++)halo(at(120+j*6,13,297),4.51,6+sin(t*4+j)*2,'#f99a44',.21)
    }
 }
}

;
// The four lateral exits of Map006. An entry, a return and a saved viewpoint
// are different things. Keep the same compass on both sides of each door.
// Each position is [north, east, yaw, pitch], in its own floor plan.
const schoolWings={
 GARDEN:{map:10,door:[144,-365,Math.PI/2],land:[253,296,Math.PI/2,-.026],back:[253,316,-Math.PI/2],returnAt:[144,-338,-Math.PI/2,-.018],name:'学院农场',direction:'西廊尽头'},
 PARLOR:{map:13,door:[144,365,-Math.PI/2],land:[103.5,23,-Math.PI/2,-.021],back:[103.5,1,Math.PI/2],returnAt:[144,338,Math.PI/2,-.018],name:'会客室',direction:'东廊尽头'},
 CRAFT:{map:110,door:[96,-208,Math.PI],land:[241,0,Math.PI,-.074],back:[285,0,0],returnAt:[144,-208,0,.006],name:'生产间',direction:'西廊南侧楼梯'},
 DRILL:{map:109,door:[96,208,Math.PI],land:[297,0,Math.PI,-.067],back:[361,0,0],returnAt:[144,208,0,.006],name:'强化训练间',direction:'东廊南侧楼梯'}
};
function wingPlan(key,meta,...args){
 const side=schoolWings[key];
 return academyPlan(key,{side,title:side.name,seed:side.map*100+4,exit:'回学院走廊',at:meta.view[0],...meta},...args)
}
Object.assign(homePlaces,{
 FORGE:academyPlan('FORGE',{title:'锻造间',subtitle:'广场东侧',sight:'炉台',activity:'到炉边看看',exit:'回训练场',seed:1505,at:191,view:[96,-35,-.43,-.107]},
  29,25,11,14.5,[[5,11,4,18],[4,12,5,7],[4,12,15,17],[12,14,11,11]],9,(prop,block,x,z)=>{
   for(const i of [5,17]){
      prop('barrel',x(i),z(12),19,18,i===5?'a_keg':'a_jar');
      prop('barrel',x(i-1),z(5),17,18,'a_w_crate')
   }
   for(const [u,v,id] of [[7,9,'w_logs'],[6,10,'bucket'],[7,11,'pail'],[4,10,'keg'],[4,11,'keg'],[18,11,'jar'],[5,4,'w_crate'],[6,4,'box']])prop('barrel',x(u),z(v),16,15,'a_'+id);
   for(const v of [5.69,8.3])block(x(5),z(v),16,14);
   prop('stool',x(17),z(7),14,14);prop('stool',x(5),z(11),14,14);
   for(const i of [8.5,13.5])block(x(i),z(10.6),46,30);
   block(x(16.49),z(4.78),52,36);
   block(x(15.49),z(7),31,17);
   block(x(15.6),z(11.48),40,23);block(x(15.84),z(12),55,20);
   block(x(6.5),z(12),43,21)
  }),
 PARLOR:wingPlan('PARLOR',{subtitle:'红毯与长椅',sight:'会客厅',activity:'穿过石柱长廊',view:[112,374,-1.34,-.088]},
  21,23,1,13.5,[[5,13,17,30],[6,12,16,16],[6,12,31,31],[6,7,32,32],[10,12,32,32],[7,11,3,4],[7,11,10,16],[8,10,2,9],[9,9,1,1]],9,(prop,block,x,z)=>{
   for(let v of [7,11]){
      block(x(3.5),z(v),35,17);
      block(x(13),z(v),143,21);
   }
   for(let v of [5,13]){
      for(let i of [17,30])block(x(i),z(v),17,18);
      for(let i of [18,29])prop('plant',x(i),z(v),11,10,'a_daisy');
      for(let i of [22,25])block(x(i),z(v),19,14)
   }
   for(let i of [20,27]){
      prop('sofa',x(i),z(5.16),59,16);
      block(x(i),z(12.91),59,16)
   }
   for(let i of [21,26]){
      for(let j of [7,10])prop('plant',x(i),z(j),12,11,'a_w_roses');
      block(x(i),z(8.5),14,41)
   }
   for(let i of [22,25])prop('stool',x(i),z(7),13,13);
   for(let i of [6.1,11.9])prop('plant',x(31),z(i),10,13,'a_planter');
   block(x(31.84),z(9),28,155);block(x(23.5),z(13),72,16);
  }),
 DRILL:wingPlan('DRILL',{subtitle:'两侧训练区',sight:'训练台',activity:'和伙伴合练',view:[302,0,Math.PI,-.112],level:s=>Math.max(0,(s-308)*.36)},
  21,22,14,18.5,[[5,17,2,26],[2,4,14,14]],8,(prop,block,x,z)=>{
    for(let v of [5,17])for(let i of [4,8,12,16,20,24])block(x(i),z(v),15,14);
    for(const i of [2,26])for(let v of [8,14])prop('chair',x(i),z(v),14,14,i<12?-1:1);
    for(let i of [13,15])block(x(i),z(11),16,16);
  }),
 CRAFT:wingPlan('CRAFT',{subtitle:'四张工作台',sight:'工作台',activity:'去看看进度',view:[241,14,3.27,-.106],level:s=>Math.max(0,(s-253)*.39)},
  24,23,11,16.5,[[6,15,3,19],[5,16,3,5],[5,16,17,19],[4,5,11,11]],8,(prop,block,x,z)=>{
    for(let i of [7,15])for(let v of [9.5,12.5])block(x(i),z(v),61,36);
    for(const d of [-1,1]){
       block(d*192,138,23,275);
       block(d*151,12,47,21);
       block(d*151,263,46,20);
       block(d*131,220,33,19);
    }
    prop('barrel',0,z(14),13,13,'a_bucket')
  }),
 GARDEN:wingPlan('GARDEN',{subtitle:'菜圃与牧栏',sight:'北菜圃',activity:'走到田埂旁',openAir:true,view:[253,237,1.52,-.093]},
  22,23,9.5,22.5,[[2,8,2,17],[9,14,9,10],[10,13,2,17],[11,12,18,24],[15,21,2,17]],14,(prop,block,x,z)=>{
    for(let y of [4.5,18.5]){
      block(0,z(y),125,86,4);block(x(2.5),z(y),39,37);
    }
    for(const [i,j]of [[3,3],[16,3],[3,20],[16,20],[5,2],[14,2],[5,21],[14,21]])block(x(i),z(j),9,10,4)
  })
});

// Discrete furniture placed from the events and tile coordinates in Map013/015/109/110.
function wingArt(m,g,env,kit){
 const {at,quad,card,beam,cuboid:box,cone,face,halo}=m;
 const {top,smallWindow,table,door,turn,stairs,picture,rad,rafter,shadow,prop,cup,H}=kit;
 const {u:X,s:Z,X:W,Z:D}=g.plan,{PI,sin,cos}=Math;
 const timber='a_grainwood',bronze='#906238',deep='#453122',stone='a_counter';
 function stand(tex,x,z,w,h,y=0,light=1.07){
    if(y<1)shadow(x,z,w*.72,10);
    card(tex,at(x,y,z),w,h,light)
 }
 function stack(x,z,w,d,h,k='a_w_crate'){
    box(timber,x,.26,z,w,h,d,.77);
    picture(k,x,.41,z-d*.5-.22,w,h,1.12);
    for(let y of [.81,h-1.5])box(deep,x,y,z,w+1.05,1.1,d+.88,.97);
    shadow(x,z,w,d)
 }
 function desk(x,z,w,d,h=21){
    shadow(x,z,w,d);table(x,z,w,d,h);
 }
 function anglePost(x,z,t=0){
    for(let a of [-1,1])for(let b of [-1,1])box(timber,x+6*a,.1,z+6*b,2.4,31,2.4,.83);
    box(timber,x,29.8,z,17,3.2,17,1.06);
    top(t?'#966645':'#dfc493',x,33.22,z,12,11);
    for(let a of [-3,-.4,1.6])top('#65472a',x,33.29,z+a,7,.49)
 }
 if(g.key==='FORGE'){
    for(let z of [90,167,227])rafter(-217.5,217.5,z,H,5.2);
    top('a_runner',0,.132,12,28,23);
    smallWindow(X(6),275,38,'a_window',25,32);
    for(let i of [5,7])picture(i===5?'a_w_curtainL':'a_w_curtainR',X(i),26,274.61,28,53,1.07);
    for(let i of [8.5,13.5]){
      const x=X(i);
      picture('a_w_cloth',x,12,249.49,53,45,1.08);
      desk(x,Z(10.5),51,22,20);
      for(const d of [-1,1])stack(x+d*13,Z(11.27),22,13,16);
      stand('a_w_bench',x,Z(10.67),38,17,19.6,1.14);
      stand('a_w_posts',x-14,Z(10.41),18,18,20.21)
    }
    picture('a_w_rack',X(11),36,249.54,133,37,1.1);
    picture('a_w_plan',X(11),0,249.23,30,44);
    top('a_w_whitehide',X(9.5),.15,Z(7.5),53,49,1.14);
    top('a_w_whitehide',X(12.5),.152,Z(7.5),53,49,1.14);
    top('a_hide',X(16.5),.151,Z(9.5),55,47,1.08);
    for(let v of [5.69,8.3])stand('a_w_plate',X(5),Z(v),31,57);
    stand('a_grain',X(15.6),Z(11.61),47,37);
    stack(X(15.78),Z(12.07),46,17,18);
    stack(X(6.5),Z(12),43,19,18);picture('a_w_chest',X(6.5),1,Z(12)+10,44,20,1.08);
    const x=X(16.5),z=Z(4.92);
    box('a_w_wall',x,0,z,53,H,42,.81);box('#31241a',x,6,z-21.33,37,29,1.6);
    picture('a_w_forge',x,0,z-22.33,56,46,1.15);
    picture('a_w_hood',x,44,z-22.35,57,44,.96);
    for(let a of [-1,1])box(stone,x+26*a,0,z-9,4.03,44,28,.93);
    box(stone,x,0,z-22.86,52,5.37,8,.96);
    picture('a_w_ash',X(15),29,274.63,28,54,1.09);
    box('#46423c',X(15.5),0,Z(7),16,15,11);
    box('#5b5650',X(15.5),14,Z(7),29,5.75,14);
    for(const dir of [-1,1])box('#71695a',X(15.5)+dir*9.1,16.32,Z(7),7.32,5.28,15.53);
    box('#393932',X(15.5),.27,Z(7),25,3.5,16.5);
    stand('a_w_smith',X(16),Z(6.07),31,46);
    rad(x,26,z-32,117,.59,'#ffb46e');rad(X(9),45,Z(9),162,.23);
    m.wingMotion=(ctx,t)=>{
       const r=.9+.06*sin(t*4.2)+.045*sin(t*7.41);
       halo(at(x,28,z-23.5),17,12,'#ff8c38',.31*r);
       for(const n of [-1,0,1])halo(at(x+n*7,26,z-23.76),3.8,5.21+sin(t*4+n),'#ffb737',.34*r)
    };
    return
 }
 if(g.key==='PARLOR'){
    // The entrance is in the west wall. The two ends of the room face each other.
    turn('a_cell',-10.21,0,Z(9),22,67,1,0,1);
    for(let v of [7,11]){
       const z=Z(v);
       box(stone,X(3.5),0,z,39,7.22,17);
       stand('a_w_lion',X(3.5),z,41,33,6.6,1.14);
       for(let i of [11,13,15]){
         const x=X(i);
         box(stone,x,0,z,16,5.2,16,.81);
         cone('a_w_wall',x,5,z,7.6,6.63,7.4,10);
         cone('a_counter',x,12.38,z,6.6,6.5,H-23,10,1.04);
         box(stone,x,H-10.71,z,15.5,10.7,15.5,1.07)
       }
       for(let i of [10,12,14,16])box(stone,X(i),0,z,20.92,3.1,13,.94)
    }
    for(let i of [6,8])picture('a_w_flag',X(i),13,Z(7.5)-.34,26,58,1.07);
    picture('a_w_drape',X(7),20,Z(7.5)-.41,26,52,1.12,11);
    for(let i of [12,14])picture('a_w_flag',X(i),17,Z(6.5)-.41,26,56,1.05);
    for(let i of [18,29])smallWindow(X(i),207,40,'a_w_brass',23,43);
    for(let v of [5,13]){
      for(let i of [17,30])stand('a_w_silver',X(i),Z(v),26,64);
      for(let i of [22,25])stand('a_w_crown',X(i),Z(v),23,53);
    }
    for(let i of [20,27]){
      picture('a_w_sconce',X(i),44,206.53,25,27,1.11);
      const x=X(i),z=Z(12.91);
      box('#512d1c',x,5,z,59,9,17);box('#66391f',x,11,z-6,58,20,5);
      face('a_leather',x+28,x-28,z-3.23,14,16,1.12);box('a_fabric',x,12,z+2.64,57,3.71,11,.92);
      for(let a of [-1,1])box('#623823',x+27*a,5,z,5.7,15,18.2);
      shadow(x,z,59,18)
    }
    picture('a_w_mural',X(23.5),35,206.4,46,39,1.11);
    desk(X(23.5),Z(13),74,16);top('a_grainwood',X(23.5),21.89,Z(13),73,15,.91);
    for(let i of [21,26]){
       const x=X(i);
       box('a_grainwood',x,3,Z(8.5),14.7,10,40);
       box('#cab182',x,12,Z(8.5),15,4,41);
       box('#855c34',x+(i===21?-6.4:6.4),12,Z(8.5),3,11,40.6);
       for(let a of [-1,1])turn('a_leather',x+(i===21?-6.4:6.4)+a*1.58,13.2,Z(8.5),40.21,9,1.09,0,a);
       top('a_w_shade',x,16.17,Z(8.5),13,39,1.12);shadow(x,Z(8.5),19,40)
    }
    top('a_w_whitehide',X(23.5),.145,Z(8.5),47,44,1.14);
    for(let i of [20,27])for(let v of [6,11]){
       const x=X(i),z=Z(v);
       cone(bronze,x,0,z,4.2,1.53,5,8);cone('#836239',x,5,z,1.5,1.19,26,8);
       cone(bronze,x,31,z,3,4,3,8);cone('#ead4a4',x,34,z,1.54,1.48,5.3,7);
       cone('#ffe19b',x,39.3,z,1.14,.07,3.9,6,1.14,11);
       rad(x,40,z,93,.28)
    }
    stand('a_w_host',X(25),Z(8),31,46);
    for(let i of [15,73,131,188])rafter(X(16.5),X(30.5),i,H,4.6);
    rad(X(23),45,Z(8),202,.235);rad(X(7),40,Z(9),129,.26);
    return
 }
 if(g.key==='DRILL'){
    stairs(-W*.5,W*.5,308,374,0,9,66*.36/9);
    door(0,373.7,W-3,23.4,62);
    for(let z of [64,164,264])rafter(-262.5,262.5,z,H,5.56);
    for(let v of [5,17]){
       for(let i of [4,8,12,16,20,24])stand('a_w_silver',X(i),Z(v),26,66);
       for(let i of [3,9,19,25]){
         const z=Z(v)+(v===5?8.84:-8.84);
         picture('a_w_fruit',X(i),12,z,35,19,1.12);
         box(timber,X(i),10,z,36,2,4);
         smallWindow(X(i),v===5?308:22,46,'a_sash',23,36,v===5?1:-1);
         rad(X(i),36,z,123,.155)
       }
    }
    for(const i of [13,15])anglePost(X(i),Z(11),i===13);
    // Map109 event coordinates. All use companion cards. Only supplied pages show the full-page action.
    const lineup=[[5,10,12],[5,8,25],[7,8,27],[7,12,16],[9,8,58],[9,10,44],[9,14,75],[19,8,52],[19,10,26],[19,12,99],[19,14,31],[21,8,78],[21,10,30],[21,12,23],[21,14,112],[11,8,85],[23,12,72]];
    for(const [x,y,id]of lineup)env.crowd.push([X(x),Z(y),id,0]);
    return
 }
 // Map110, tables and materials on the same four work surfaces.
 stairs(-W*.5,W*.5,253,299,0,7,46*.39/7);
 door(0,298.61,20,17.6,59);
 for(const z of [67,145,220])rafter(-204,204,z,H,4.95);
 for(let i of [7,15])for(let v of [9.5,12.5]){
     const x=X(i),z=Z(v);
     desk(x,z,64,37,20.6);
     top('#9a7446',x,21.53,z,38,23);
     top('#d4b47c',x+6,21.58,z,16,12,1.09);
     stand('a_w_sack',x-12,z+3,20,21,21.45);
     stand(i===7?'a_w_ingot':'a_w_posts',x+14,z-6,16,16,21.45);
     cup(x-2,21.47,z-6);rad(x,41,z,116,.18)
 }
 for(let a of [-1,1]){
    for(let k=0;k<6;k++){
       let z=37+38*k,x=192*a;
       box(timber,x,0,z,21,48,37.5,.78);
       turn(['a_cabinet','a_frame','a_w_stand2','a_book','a_china','a_cabinet'][k],x-a*10.82,0,z,36.7,50,1.08,0,-a);
       box(timber,x,47.5,z,22,2.9,37.52)
    }
    for(let i=0;i<3;i++)stack(a*(145+24*i),Z(16),22,20,17+i%2*6);
    stand('a_grain',a*131,220,43,36);
    stand('a_sack',a*152,263,24,29);
    stand('a_pot',a*192,263,24,31);
    smallWindow(X(a<0?6:16),253,36,'a_window',22,31);
    for(let i of [0,1])picture(a<0?'a_w_curtainL':'a_w_curtainR',a*(154+23*i),33,275.58,23,50,1.1)
 }
 stand('a_w_smith',X(11),Z(13),31,46);
 stand('a_w_chief',X(11)+19,Z(15),31,46)
}

// Map010 is the school farm. It is not Map045, the separate country estate.
function schoolGarden(m,g,env){
 const {at,card,flat,face,beam,cuboid:box,roll}=m,{grove,shade}=env;
 const {u:X,s:Z,X:W,Z:D}=g.plan;
 const wood='a_grainwood';
 // A continuous field around the paths; the fence is the walking boundary.
 for(let j=-6;j<=30;j++)for(let i=-8;i<=31;i++){
    const x=X(i),z=Z(j);
    const track=(j===11||j===12||i>=9&&i<=10&&j>6&&j<17||i>6&&i<13&&(j===7||j===16))&&i<25;
    const v=.91+.12*roll();
    flat(track?'dirt':'grass',x-W*.5,x+W*.5,z-D*.5,z+D*.5,0,track?1.09:v,3);
    if(!track&&i>=2&&i<=17&&j>=2&&j<=21&&roll()>.79){
      if(i>=6&&i<=13)continue;
      card(roll()>.44?'a_w_pot':'a_w_stone',at(x+roll()*12-6,.28,z+roll()*7),14,13,1.1)
    }
 }
 const post=new Set();
 function fence(i,j,a,b){
    const steps=Math.ceil(Math.hypot(i-a,j-b)*1.07);
    for(let n=0;n<=steps;n++){
       const x=X(i+(a-i)*n/steps),z=Z(j+(b-j)*n/steps),k=Math.round(x)*1000+Math.round(z);
       if(post.has(k))continue;post.add(k);
       box(wood,x,0,z,5.6,21.3,5.6,.97);box('plank',x,20.6,z,5.8,1.7,5.8,.92);
       shade(x,z,7.6,5.7,.38)
    }
    for(let y of [6,15])beam(wood,[X(i),y,Z(j)],[X(a),y,Z(b)],3.4,.87)
 }
 for(let d of [-1,1]){
   const f=(a,b,c,e)=>fence(a,11.5+d*b,c,11.5+d*e);
   f(1.5,10,17.5,10);f(1.5,3,1.5,10);f(17.5,10,17.5,3);
   f(1.5,3,8.5,3);f(10.5,3,17.5,3);
   f(1.5,2,8.5,2);f(10.5,2,17.5,2);f(17.5,2,17.5,1);
   f(8.5,2,8.5,3);f(10.5,2,10.5,3);f(17.5,1,24.5,1);
   for(let x of [3,16])for(let j of [3,4]){
     let u=X(x),z=Z(11.5+d*(11.5-j));
     card('a_w_tree',at(u,0,z),39,77,1.01);shade(u,z,19,13,.47)
   }
   for(let x of [5,14]){
      const u=X(x),z=Z(11.5+d*9.5);
      card('a_w_tree',at(u,0,z),38,76,1.04);shade(u,z,19,13,.48)
   }
   const z=Z(11.5+d*7);
   box('dirt',0,-.9,z,130,2.4,90);
   flat('a_a0_crop',-63,63,z-43,z+43,1.58,1.01,3);
   for(let j=0;j<4;j++)for(let i=0;i<6;i++){
      const u=X(7+i),s=z+21.4*(1.5-j),t=['a_w_beans','a_w_lettuce','a_w_sprout','a_w_onion'][(i+j*3)%4];
      card(t,at(u,1.74,s),18,11+4*roll(),.964+.109*roll())
   }
   const u=X(2.5);
   box(wood,u,0,z,39,26,32,.82);
   for(let t of [-1,1])face(d===-1?'a_w_stand':'a_w_stand2',u+19.8*t,u-19.8*t,z+16.22*t,0,34,1.08);
   shade(u,z,32,26,.48);
   for(let x of [7,12])card('a_w_cart',at(X(x),.2,Z(11.5+d*3.5)),21,22,1.17);
 }
 fence(1.5,9.5,1.5,13.5);
 for(const a of [-1,1]){
    const u=X(24.5),z=Z(11.5+a);
    box('wall',u+6,0,z,17,67,19,.92);box('cap',u+6,65,z,22,4,22);
    for(let i=0;i<18;i++){
       const h=78+roll()*95,k=roll()>.4?'oak':'pine',x=-309+i*37;
       grove(x,0,253+a*(278+51*roll()),h,k,.86+.15*roll());
       const r=roll();
       if(a>0&&Math.abs(i-8)<2)continue;
       grove(a>0?396+r*79:-210-r*68,0,-43+i*37,h*.91,k,.96)
    }
 }
 box('wall',354,-9,253,31,72,571,.94);
 box('cap',354,62,253,35,4,572,1.03);
 face('a_cell',337.99,337.99,233,0,59,1.01,40);
 const cast=[['animalA',4,17,19],['animalA',15,4,18],['animalB',14,16,22],['animalC',2.62,10.7,20],['animalA',5,5,18]];
 const farmer=at(X(9),.27,Z(7));card('a_w_farmer',farmer,31,46,1.08);shade(X(9),Z(7),14,7,.5);
 m.dawnDraw=({active,reduced,t})=>{
    if(!active)return;
    for(let [i,[id,x,y,w]]of cast.entries()){
       const s=reduced?0:t,u=X(x)+4.8*Math.sin(i*2+s*.49),z=Z(y)+3*Math.cos(i+s*.34);
       m.ao(at(u,0,z),8,4.24,.49);
       card('a_w_'+id,at(u,.23+.3*Math.abs(Math.sin(3.1*s)),z),w,w,1.09)
    }
 }
}

;
// Map009. The locker wall, east gallery and stone bath occupy one walkable room.
function academyBath(m,g,env){
 const {at,box:unused,cuboid:box,card,face,beam,flat,lights,roll}=m;
 const {u:X,s:Z}=g.plan,B=bathAxis;
 const x0=X(22.5),x1=X(25.5);
 for(const y of [228,300]){
   for(const x of [x0+1,(x0+x1)/2,x1-1]){
     box('a_grainwood',x,0,y,3.8,24,3.8,.84);
     box('#52371f',x,22.8,y,4.6,1.72,4.6)
   }
   for(const h of [10,19])box('a_grainwood',.5*(x0+x1),h,y,x1-x0,3.1,2.9,.97)
 }
 for(const x of [13,16,19]){
   for(const dir of [1,-1]){
     const z=264+dir*35.67;
     face('a_b_tall',X(x)-12,X(x)+12,z,21,52,1.14);
     box('a_b_white',X(x),20,z,26,2,4);
     lights.push([...at(X(x),44,z-dir*12),72,.13,'#cce8ff'])
   }
 }
 face('a_b_pic',-24,24,323,54,24,1.07);
 flat('a_b_threshold',-21.71,21.71,0,14,.11,.94,0);
 for(const x of [28,34,40])for(const d of [-1,1]){
   const z=d>0?443.75:84.23;
   const Xc=X(x);
   face('a_b_tall',Xc-13,Xc+13,z,27,57,1.28);
   box('a_b_white',Xc,26,z-d*2,31,2.1,6,.91);
   for(let a of [-1,1]){
     let p=Xc+a*22;
     face(a*d<0?'a_b_bottle':'a_b_bluebottle',p-10,p+10,z-d*.27,22,22,1.02);
     box('a_b_white',p,21.3,z-d*2.38,21,1.1,5.3);
     const r=Xc+a*42;
     face('a_b_drape',r-11,r+11,z-d*.44,20,63,.95);
   }
   lights.push([...at(Xc,47,z-23*d),124,.29,'#c7e3fa'])
 }
 for(const x of [25,31,37,43])face('a_b_pale',X(x)-14,X(x)+14,85,0,94,.951);
 for(let x of [x0+1,x1-1,110,330]){
    for(let a of [-1,1])box('a_b_cold',x,0,264+35*a,5.1,90,4.1);
 }
 // A slightly recessed pool with a stepped rim. No deck polygons under the water.
 const tile=(key,l,r,a,b,h=0,v=.93)=>flat(key,B+l,B+r,a,b,h,v,0);
 tile('a_b_pooldeck',-165,165,156,170);
 tile('a_b_pooldeck',-165,165,358,372);
 for(const [l,r]of [[-165,-136],[136,165]]){
    tile('a_b_pooldeck',l,r,170,191);tile('a_b_pooldeck',l,r,337,358)
 }
 const points=[[-136,170],[136,170],[136,191],[165,191],[165,337],[136,337],[136,358],[-136,358],[-136,337],[-165,337],[-165,191],[-136,191]];
 for(let i=0;i<points.length;i++){
   const [x,z]=points[i],[a,b]=points[(i+1)%points.length];
   const p=B+(x+a)/2,q=(z+b)/2,w=Math.abs(a-x),d=Math.abs(z-b);
   const n=Math.max(1,Math.round((w+d)/26));
   for(let j=0;j<n;j++){
     const v=(j+.5)/n;
     const ux=B+x+(a-x)*v,uz=z+(b-z)*v;
     box('a_b_cold',ux,-5,uz,w?w/n:5.1,5.48,d?d/n:5.1,.9);
     box('a_b_white',ux,.5,uz,w?w/n-.14:5.7,.92,d?d/n-.14:5.7,.88)
   }
 }
 for(const [left,right,near,far]of [[-136,136,170,191],[-165,165,191,337],[-136,136,337,358]]){
   const n=Math.ceil((right-left)/32),p=Math.ceil((far-near)/32);
   for(let j=0;j<p;j++)for(let i=0;i<n;i++){
     flat('a_b_water',B+left+i*(right-left)/n,B+left+(i+1)*(right-left)/n,near+j*(far-near)/p,near+(j+1)*(far-near)/p,-3,1,7)
   }
 }
 m.vapor=Array.from({length:21},()=>[B-123+roll()*246,185+155*roll(),roll(),12+roll()*14,.75+roll()*.46]);
 m.pollen=Array.from({length:43},()=>[B-127+roll()*254,180+roll()*161,roll()*6.28,.7+roll()*.74,.57+roll()*.64])
}

;
// The top document owns the decks. A warmed renderer can never start a second mix.
// Two streaming media elements per audible stem. Web Audio controls the envelope
// without keeping a six-minute PCM buffer in memory.
function makeWalkScore(isCurrent=()=>true){
 const {sqrt,min,max,sin,cos,PI}=Math;
 let ctx=null,out=null,tone=null,media=null,target=null,unlocked=false,off=false,skip=false,loadCount=0,hidden=false;
 let prior=performance.now(),savedAt=0,silentAt=0,clockId=0,failures=0,lastStamp=0;
 const stems=new Map(),memo=new Map(),visits=new Map();
 const gate=()=>off||document.hidden||!target||!target.enabled;
 const read=()=>{try{
   const previous=JSON.parse(sessionStorage.getItem('elias.score.v3')||'{}');
   if(Date.now()-previous.time<21600000)for(const [k,n] of Object.entries(previous.heads||{}))if(typeof n==='number'&&n>=0&&n<400)memo.set(k,n)
 }catch{}};
 read();
 function write(){
   try{
    const heads=Object.fromEntries(memo);
    for(const p of stems.values())if(p.a?.el.currentTime>0)heads[p.a.key]=+p.a.el.currentTime.toFixed(3);
    sessionStorage.setItem('elias.score.v3',JSON.stringify({time:Date.now(),heads}))
   }catch{}
 }
 function create(){
   if(ctx||skip)return;
   try{
     const Context=window.AudioContext||window.webkitAudioContext;
     ctx=new Context({latencyHint:'playback'});out=ctx.createGain();out.gain.value=.00001;
     tone=ctx.createBiquadFilter();tone.type='lowpass';tone.frequency.value=min(20200,ctx.sampleRate*.48);tone.Q.value=-3;
     out.connect(tone);tone.connect(ctx.destination);
     ctx.onstatechange=()=>{if(ctx?.state==='running'){unlocked=true;wake()}}
   }catch{ctx=null;skip=true}
 }
 function curve(node,level,time=.055){
    const value=max(0,min(1,level));
    if(!node?.gain||!ctx)return;
    try{node.gain.setTargetAtTime(value,ctx.currentTime,time)}catch{node.gain.value=value}
 }
 function stopDeck(a,remember=false){
   if(!a)return;
   a.dead=true;
   if(remember&&a.el.currentTime>.13)memo.set(a.key,a.el.currentTime);
   a.el.onplaying=a.el.onerror=a.el.onloadedmetadata=null;
   a.el.pause();a.node?.disconnect();a.bus?.disconnect();
   a.el.removeAttribute('src');a.el.load()
 }
 function volume(a,value){
   if(!a||a.dead)return;
   const g=min(.9,max(0,value*a.ratio));
   if(Math.abs(a.gain-g)<.00017)return;
   a.gain=g;
   if(a.bus)curve(a.bus,g,.041);
   else try{a.el.volume=g}catch{}
 }
 function play(a,gesture=false){
   if(!a||a.dead||a.failed||a.running||gate()||a.pending&&!gesture||a.locked&&!gesture)return;
   if(ctx&&ctx.state!=='running'&&!gesture)return;
   if(!a.el.paused&&!a.el.ended)return;
   a.pending=true;a.locked=false;
   const task=a.el.play();if(!task){a.pending=false;return}
   task.then(()=>{a.pending=false;if(!a.dead){a.running=true;unlocked=true}}).catch(e=>{
    a.pending=false;if(a.dead||gate()||e?.name==='AbortError')return;
    if(e?.name==='NotAllowedError'){a.locked=true;return}a.failed=true;failures++
   })
 }
 function deck(key,resume,gesture){
   const [path,length,ratio]=media[key];
   const el=new Audio();el.preload='auto';el.setAttribute('playsinline','');el.loop=false;
   const start=resume?memo.get(key)||0:0;
   const a={key,el,ratio,length,dead:false,failed:false,running:false,gain:-1,token:++loadCount};
   if(ctx){
     try{
       a.bus=ctx.createGain();a.bus.gain.value=0;
       a.node=ctx.createMediaElementSource(el);a.node.connect(a.bus);a.bus.connect(out)
     }catch{a.bus?.disconnect();a.bus=null}
   }
   if(!a.bus)try{el.volume=0}catch{}
   el.onerror=()=>{if(!a.dead){a.failed=true;failures++}};
   el.onloadedmetadata=()=>{
    if(a.dead)return;
    if(Number.isFinite(el.duration)&&el.duration>5)a.length=el.duration;
    if(start>.47&&start<a.length-8.3)try{el.currentTime=start}catch{}
   };
   el.onplaying=()=>{if(!a.dead){a.running=true;unlocked=true}};
   el.onpause=()=>{a.running=false};
   el.src=path;volume(a,0);play(a,gesture);return a
 }
 function ensureStem(key){
  if(!stems.has(key))stems.set(key,{a:null,b:null,mix:0,len:0,sleep:0,gain:0,key,phase:'',gainAt:0});
  return stems.get(key)
 }
 function finish(p,looping){
    const prev=p.a;
    if(prev)stopDeck(prev,!looping&&prev.key!==p.b.key);
    p.a=p.b;p.b=null;p.mix=0;
    if(looping){
      if(p.key==='song')visits.set(p.phase,p.a.key);
      memo.delete(p.a.key)
    }
 }
 function replace(p,key,looping,duration,gesture){
    if(p.b){
      if(p.mix>=.51)finish(p,p.looping);
      else{stopDeck(p.b);p.b=null}
    }
    if(p.a?.key===key&&!looping&&!p.a?.failed)return;
    p.b=deck(key,!looping,gesture);p.len=duration;p.looping=looping;p.mix=0;
    if(!p.a){finish(p,false);p.gain=0}
 }
 // Stay in the mood of the current place but let a second melody breathe.
 const turns={EDGE:'HARVEST',STAR:'LAKE',HARVEST:'INN',INN:'HARVEST',LAKE:'STAR',
   HALL:'GLOW',SUPPER:'GLOW',BATH:'DROPS',FARM:'BROOK',PINES:'MIST',MIST:'PINES',TIDE:'GLOW',BROOK:'FARM',
   GLOW:'SUPPER',DROPS:'GLOW'};
 function areaLoop(zone,which){
   if(zone!==which)return zone;
   const other=turns[zone];return other&&media?.[other]?other:zone
 }
 function step(p,name,amount,dt,gesture){
   if(amount<.0006&&!p.a)return;
   if(amount<.0006){
     p.sleep+=dt;
     if(p.sleep>2.62){
       stopDeck(p.a,true);stopDeck(p.b);p.a=p.b=null;p.gain=0;p.phase='';return
     }
   }else p.sleep=0;
   const changed=p.phase!==name;
   if(changed||!p.a||p.a.failed&&performance.now()-p.gainAt>6800){
      if(p.a?.failed){stopDeck(p.a);p.a=null}
      const selected=visits.get(name)||name;
      if(!media?.[selected])return;
      p.phase=name;p.gainAt=performance.now();
      replace(p,selected,false,p.key==='song'?2.66:1.73,gesture)
   }
   if(!p.a)return;
   if(gesture){play(p.a,true);play(p.b,true)}
   p.gain+=(amount-p.gain)*(1-Math.exp(-dt/(amount>p.gain?.58:.47)));
   let left=p.a.length-p.a.el.currentTime;
   let span=p.key!=='song'?3.6:p.a.key==='EDGE'?5.28:p.a.key==='HARVEST'?6.68:4.5;
   if(amount>.0006&&!p.b&&(left<=span||p.a.el.ended)&&!p.a.failed){
      let next=p.key==='song'?areaLoop(p.phase,p.a.key):p.a.key;
      replace(p,media[next]?next:p.a.key,true,max(.48,left-.093),gesture)
   }
   if(!p.b){play(p.a);volume(p.a,p.gain);return}
   if(p.b.failed){
     stopDeck(p.b);p.b=null;p.mix=0;volume(p.a,p.gain);
     if(left<.28){p.a.el.currentTime=.05;p.a.running=false;play(p.a)}
     return
   }
   play(p.b);
   if(p.b.running&&!p.b.el.paused&&p.b.el.readyState>=2){
      const dur=p.looping?max(.124,min(p.len*(1-p.mix),left-.07)):max(.01,p.len*(1-p.mix));
      p.mix=min(1,p.mix+dt*max(.002,1-p.mix)/dur);
      if(p.a.el.ended)p.mix=1
   }
   const x=p.mix*PI*.5;
   volume(p.a,cos(x)*p.gain);volume(p.b,sin(x)*p.gain);
   if(p.mix>=.99995)finish(p,p.looping)
 }
 function tick(gesture=false){
   const now=performance.now(),dt=min(.37,max(0,(now-prior)/1000));prior=now;
   if(!target||!media)return;
   if(gate()){
    if(silentAt&&now-silentAt<149&&!document.hidden)return;
    if(clockId){clearInterval(clockId);clockId=0}
    for(const p of stems.values())for(const a of [p.a,p.b])if(a){a.el.pause();a.running=false}
    if(ctx?.state==='running')ctx.suspend().catch(()=>{});
    silentAt=0;return
   }
   if(ctx&&ctx.state!=='running'&&!gesture)return;
   const {zone,master,music,Rain,Fire,River}=target;
   const level=out?1:master;
   step(ensureStem('song'),zone,music*level,dt,gesture);
   for(let k of ['Rain','River','Fire']){
     const bed=k==='River'&&zone==='TIDE'?'Sea':k==='Rain'&&zone==='MIST'?'Drip':k;
     step(ensureStem(k),media[bed]?bed:k,target[k]*level,dt,gesture)
   }
   if(now-savedAt>8000){write();savedAt=now}
 }
 function wake(gesture=false){
   if(gate()){
    if(clockId&&!silentAt){
      silentAt=performance.now();curve(out,0,.024);
      if(document.hidden||off)tick()
    }
    return
   }
   create();
   if(ctx&&ctx.state!=='running'&&(gesture||!clockId))ctx.resume().catch(()=>{});
   silentAt=0;
   curve(out,target.master,.066);
   if(!clockId){prior=performance.now()-35;clockId=setInterval(tick,81)}
   tick(gesture)
 }
 function update(source,conf,registry,gesture){
   if(!isCurrent(source))return;
   const oldTone=target?.soften;
   target=conf;media=registry;
   if(tone&&oldTone!==conf.soften)try{
     tone.frequency.setTargetAtTime(min(20200,ctx.sampleRate*.48)*Math.pow(.027,1-(conf.soften??1)),ctx.currentTime,.101)
   }catch{}
   const now=performance.now();
   if(target.enabled||clockId||gesture)wake(gesture);
   lastStamp=now
 }
 addEventListener('pagehide',()=>{off=true;write();wake()});
 addEventListener('pageshow',()=>{off=false;wake()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)write();wake()});
 const report=()=>({enabled:!!target?.enabled,master:target?.master,ctx:ctx?.state||'',zone:target?.zone,failures,tracks:Object.fromEntries(Array.from(stems,([k,p])=>[k,[p.a,p.b].filter(Boolean).map(a=>({key:a.key,seconds:a.el.currentTime,gain:a.gain,playing:!a.el.paused,token:a.token}))]))});
 return {update,report,get unlocked(){return unlocked}}
}

;
// Original lines for the night walk. The first sixteen dishes follow the existing profile events.
const NIGHT_DISHES={97:'香喷肉',88:'蜜莓',92:'黑椒牛排',68:'椒盐肉排',125:'中华肉包',111:'椒盐肉排',42:'苹果',50:'糖果',98:'糖果',115:'奶酪',44:'黑椒牛排',120:'什锦百珍锅',63:'桂花糕',122:'蜜饯',112:'盐烤香鱼',85:'饭团'};
const NIGHT_LINES={
88:['你猜猜我哪只手里有蜜莓？','两只都有！左手这把是给你的。','等下，它落到我鼻子上了！千万别笑……阿嚏！','哇！它的尾巴比咱们的船还大！','嘿嘿，最甜的那颗给你留着。'],
97:['俺闻到了！那边有香喷肉！','哈唔，跟好俺。走丢了就喊一声，俺跑得快！','小小的灯，会飞！俺摊开手，它就肯过来了。','唔……它也在找人一起走吗？','哈唔！慢一点吃，就可以多坐一会儿。'],
68:['往我这边站。那片叶子上还挂着雨。','听见没有？溪水下面，还有一只小青蛙在唱。','等风停一会儿。看，树根底下也亮了。','带你过这座桥，原来是它的主意。','椒盐留在外头，里头还是嫩的。好手艺。'],
63:['跟上。过了桥，我有样东西想让你看看。','别光顾着看风景。嗯……有风，站我身后。','连萤火也认识你。它们一路都跟在后面。','记住它转身的样子。下次我画给你。','这么香的桂花，隔着油纸就闻到了。'],
85:['我的饭团包得很结实。翻过两座山也不会散。','啊，你说米粒？……刚才分明擦过了。','嘘。手放平，让它自己选。','这么高的地方也有鱼。今天可长见识了。','嗯。再捏一个小的，路上你饿了就吃。'],
92:['今天的训练到此为止。陪我消消食？','平时从这儿过总是天不亮。原来有这么多灯。','有一只落在你肩上。先别动，我帮你记下来。','头一次见你仰着头，笑这么久。','火候正好。黑胡椒再多一点也行。'],
120:['……怎么？连我也有份？','那就走吧。今晚，谁也不催你回去。','这么短的夏夜，还要费劲发光。真好。','它走过头了。看，又回来接你了。','汤还热着。两只碗，刚好。'],
111:['你要是想走远些，我就把明早的事推一推。','看过第一场雪的人，还想赶一场萤火。贪心吧？','袖口都沾了光。你也来试试。','它在云里翻了个身。像不像游泳时的我？','我的这块肉，边上脆的地方归你。'],
125:['说好了，今晚不比谁先到。','等、等等！刚刚是脚自己跑起来的。','来，数到三一起松手！一、二……哎，跑了。','这声响，比训练场上所有人一起喊都响。','烫烫烫……可就是趁热才好吃啊！'],
112:['嘘，水里那点白光也在跟我们走。','我试过倒着走。它也跟着倒退呢。','闪两下，是不是在跟我打招呼？','我看见了！它游过去的时候，星星都让了让。','鱼刺我都挑出来了。你试一下这边。'],
122:['来，把手借我。不是算命，路滑。','要是走到天亮，就说我们把月亮送回家了。','把灯熄一盏，才能看清这么小的光。','嘿，它甩的那点星光，刚好落在你眼里。','这颗蜜饯真酸……你怎么先笑了？'],
42:['我藏了个苹果。你能猜出它在哪儿吗？','就在你的背包里。我早上偷偷放的。','给它取个名字吧。我想叫它小太阳。','它要是打个喷嚏，咱俩是不是得撑伞？','咔嚓！这口声音好脆，你也咬一口。'],
50:['离我近点。夜里河边冷得快。','我把手心的火压小了。现在，暖和了吧？','原来一点都不烫……倒是挺有精神。','好家伙。居然能从我的火光里游过去。','糖要慢慢含着吃。我尽量。'],
98:['放心。只冻住了路旁的露水。','伸手。给你留了一朵不会化的霜花。','让它在冰面上照照自己。看，变成两只了。','它游过的云，比雪还轻。','把糖放到冰上，会多出一种清甜。'],
115:['把礼节都留在门口。今晚叫我的名字就好。','我知道一条近路。可今天，想陪你绕远。','这样的迎宾礼，我还是第一次见。','别急着许愿。先把这一刻看清楚。','奶酪切得刚好。替我向主厨道谢。'],
44:['练了一整天。现在只想找张靠窗的桌子。','你选路，我记路。回去的时候换我领你。','光落在拳头上了。摊开手，它还在。','好，就把这当作今天最后一次抬头伸展。','牛排滋啦响的时候，肚子也跟着叫了。'],
201:['草帽借你戴。牧场这会儿风大。','小猪瞧见咱俩走，准得把鼻子挤出栅栏。'],
202:['我带了一壶果茶，等你挑个树荫。','今年第一批果子熟了。回庄园时挑一篮吧。'],
118:['我把灯提高些，你看脚下。','那边石头上刻了个太阳。天黑了才看得清。'],
114:['这座桥回声很好。要不要听我哼两句？','你踩的木板，刚好比我那块高半个音。'],
123:['猜猜我从哪儿追上你的？','树上。你抬头那下，我已经下来了。'],
31:['今天不走大路，挑凉快的那条。','别把我落在树荫里，我会真睡着的。'],
126:['你看桥上的倒影。风一来，像不像翅膀？','我拿一片叶子试过，从上游飘到这儿得唱两遍歌。'],
25:['先说好，你负责看风景。','我负责在你差点踩进水里之前拉住你。'],
58:['明明说散步，你怎么还带了张地图？','折起来吧。走错的路，说不定更好玩。'],
75:['刚从草里穿过去的是只兔子。','它往树根底下钻了。咱们走轻些。'],
49:['肩膀松一点。跟我走四步，吐一次气。','不错。你已经比早上轻快多了。'],
108:['这块圆石头，拿来压地图正合适。','你怎么总把好看的那面朝下放？给，翻过来了。'],
84:['今天这里很安静。趁没人，多待一会儿。','我认得你的脚步声。隔着雨也听得出来。'],
80:['我赌一杯热茶，前面会有岔路。','好吧，你赢了。到酒馆我来付。'],
91:['要不要往水边去？我带了条干毛巾。','上次谁说只踩一下水，结果整双鞋都湿了？'],
73:['我在等晚钟。你来得正是时候。','第一声给出门的人，第二声留给回家的人。'],
121:['蜡烛刚好还剩半截，够走一趟。','风吹灭了也好。这样就有理由靠近点了。'],
105:['水上的月亮碎了。','别急，等水静下来，它自己就拼好了。'],
69:['替我瞧瞧，头发上是不是有片叶子？','算了。难得有人说我这样好看。'],
93:['走前面吧，我替你照着影子。','再快点，它就追不上你了。'],
103:['河水有点儿甜。到了海边就咸了。','等哪天得空，我带你去看潮水。'],
89:['顺着水走，准能找到好玩的。','刚才那滴水？咳，肯定是鱼干的。'],
27:['别惊动水底的鳞光。','你瞧，它们从桥这边一路亮到对岸去了。'],
26:['早知道要出门，就把披风换厚一点。','手借我暖暖。一下就好。'],
30:['来，挑一颗最圆的石子。','打水漂的诀窍？我先看你扔一次。'],
51:['今晚的沙子都变成银色了。','鞋尖沾了一点。留着吧，带一小截月光回去。'],
52:['远处那道青线，看见没？','天再亮些，那儿就是山了。'],
24:['跑过去？不跑？那我陪你慢慢挪。','这样走倒也不错。连虫叫都听得清。'],
104:['留个座给我。我去添两块柴。','坐这边。火星飘不到你衣服上。'],
99:['你也看见我耳边那团亮光了？','还以为是我刚刚唱的音符没收好。'],
102:['给这趟旅行取个曲名吧。','我想好了，就叫《再绕一圈》。'],
78:['别说话，听你的脚步。','把它记住，回去咱们给它配段和声。'],
54:['东边要亮得早一些。','今晚我带你往西走，能多看会儿星星。'],
67:['我数过了，从上个路灯到这儿刚好一百步。','你的步子小一点。回头我再慢点走。'],
39:['我找了块能坐两个人的石头。','放心，苔藓我都扫干净了。'],
37:['这盏灯的颜色，真像刚切开的石榴。','下回我用这个颜色写张请柬给你。'],
18:['近路我有三条，你挑哪条？','最长那条？哈哈，我也爱走那条。'],
28:['碰下拳，今晚就算约好了。','别太用力，留点劲拍照。'],
35:['听，树梢上有风。','我小时候管这声音叫夏天的尾巴。'],
19:['想知道我为什么老走在你右边？','风从右边来。替你挡一挡。'],
90:['我放轻脚步了。这样小家伙们就不怕了。','居然有一只敢蹲在我鞋上。你看！'],
12:['太阳一下山，人就精神了。','别老看着钟。天亮还早。'],
72:['红叶夹进书里，过了冬天还能看。','给你找一片没有缺口的。'],
36:['水车转到第七圈的时候，我叫你。','转到第几圈了？……好吧，刚才只顾着看你。'],
62:['看着脚下。月光把青苔照得跟石板一样。','往左半步。这个位置正好能看见整条河。'],
82:['夜风吹得挺舒服。你还想去哪儿？','那就往前。等你说累了再停。'],
95:['这根绳结我打了两遍，够牢。','装了什么？两人份的点心。'],
96:['刚刚有根羽毛从我眼前飘过去。','要不要追一下？说不定能捡到第二根。'],
113:['我跟波吕克斯约好，谁先看见流星谁就赢。','你得替我作证。看见了可别眨眼。'],
119:['卡斯托尔肯定又在到处找星星。','咱们先去占个好位置，等他来找。'],
65:['捧一口溪水，手心立刻就凉了。','来。我给你折片叶子当杯子。'],
16:['高处风大，我倒是喜欢。','从这儿往下看，走过的路像根金线。'],
106:['两边都想去？那就抛枚硬币。','硬币落下之前，你心里已经选好了吧。'],
74:['有点渴了。果茶分我一口？','这口有果肉。你先挑的那杯真甜。'],
43:['我在口袋里留了点面包屑。','给那些总跟着我们的小鸟。今天它们也有份。'],
55:['这里没人叫我回去。挺好。','你说再走一会儿，那就再走一会儿。'],
48:['走路的时候，数着灯就不觉得远。','数到你身边那一盏，我就忘了数到几。'],
77:['风来得刚好，火苗都朝同一边歪了。','顺着它们指的方向走吧。'],
110:['你说星星会不会也有休息日？','那今晚它们可算全都出门了。'],
23:['灯亮了，街边一定有人摆摊。','去挑两只纸灯。你画左边，我画右边。'],
117:['路窄？我侧着身子就能过。','你先过。我得收一收肩膀。'],
'-1':['今天没有点名。你们都放假。','嗯，教练也是。带我逛一圈吧。'],
'-2':['好难得，没人来敲办公室的门。','接下来去哪儿？这次你来做主。']
};

;
// A path has one physical centreline. Its two ends use opposite bases.
// u is lateral distance and s is distance along the path in scene pixels.
const WALKWAYS={
 PINES:{title:'磐林间道',subtitle:'溪谷与萤火',length:1240,sight:'萤火水车',activity:'唤萤',spawn:398,at:545,seed:1641,
  ends:[['FARM','pasture',560,786,0,1,-48,45,'南牧场'],['INN','fork',914,320,1,0,0,27,'东边岔路']]},
 VOW:{title:'朝圣者之道',subtitle:'云海上的风铃',length:1360,sight:'祈风台',activity:'和鸣',spawn:466,at:626,seed:7261,
  ends:[['LAKE','east',1740,1344,1,0,0,29,'东岸长桥'],['EDGE','west',57,272,-1,0,0,44,'村西门']]},
 COURT:{vistaOnly:true,title:'月桂回廊',subtitle:'独立漫游 · 灯市',length:1020,sight:'流光灯市',activity:'放天灯',spawn:340,at:502,seed:247,
  ends:scenicOrigins('visitCourt',-3560,35,-1600)},
 ASTRA:{vistaOnly:true,title:'观星长阶',subtitle:'独立观景',length:1170,sight:'观星台',activity:'望星',spawn:410,at:582,seed:527,
  ends:scenicOrigins('visitSky',-2110,26)}
};
// A view is local to the map that opened it. These origins are never roads.
function scenicOrigins(label,x,w,z=-1900){
 return ['HALL','FARM','INN','EDGE','LAKE'].map(k=>[k,label,x,z,0,-1,0,w,'结束漫步'])
}
// Detached walks cannot register as an exit at another map's door.
for(const [ix,key]of ['MIST','TIDE','BROOK'].entries()){
 const def=typeof wildPlaces!=='undefined'&&wildPlaces[key];
 if(def)WALKWAYS[key]={...def,dawn:true,room:false,ends:[['FARM','visit'+key,2400+1190*ix,-1600,0,-1,0,18,def.exit]]}
}
const schoolDoors={CORRIDOR:['hallway','学院正门'],CLINIC:['clinic','医务室门前'],BATH:['baths','浴场门前'],SUPPER:['dining','食堂门前'],FORGE:['smith','锻造间门前']};
if(typeof homePlaces!=='undefined')for(const [key,def] of Object.entries(homePlaces)){
 const gate=schoolDoors[key],entry=academyEntry[key],dawn=key!=='SUPPER'&&key!=='BATH';
 const idx=def.side?Object.keys(schoolWings).indexOf(key):-1;
 const end=gate?[gate[0],entry.x,entry.z,def.plan.edge,gate[1]]:['visit'+key,idx>=0?520+idx*1080:3590,idx>=0?-3200:-1600,def.plan.edge,'学院走廊'];
 WALKWAYS[key]={...def,dawn,entry,threshold:!!gate,walkOut:entry?.steps?84:49,ends:[['HALL',end[0],end[1],end[2],0,-1,entry?.y||0,end[3],end[4]]]}
}
function walkingGates(id){
 const {cos,sin,abs,min,max,PI,atan2,hypot}=Math,cap=t=>min(1,max(0,t)),
   smooth=(a,b,v)=>{const t=cap((v-a)/(b-a));return t*t*(3-2*t)};
 const list=[];
 for(let [key,def] of Object.entries(WALKWAYS)){
  if(def.vistaOnly)def={...def,ends:def.ends.filter(e=>e[0]===id)};
  const idx=def.ends.findIndex(e=>e[0]===id);
  if(idx<0)continue;
  const [,road,x,z,dx,dz,y,width,gateName]=def.ends[idx],sign=idx?-1:1,L=def.length,
   next=def.ends[1-idx],angle=atan2(-dx,-dz),heading=atan2(-sign*dx,-sign*dz);
  const forward=(X,Z)=>(X-x)*dx+(Z-z)*dz;
  const local=(X,Z)=>[sign*((Z-z)*dx-(X-x)*dz),(idx?L:0)+sign*forward(X,Z)];
  const point=(u,s,h=0)=>{let d=idx?L-s:s;return[x+dx*d-sign*dz*u,y+h,z+dz*d+sign*dx*u]};
  const flat=(u,s)=>{let [a,b,c]=point(u,s);return[a,c]};
  const along=(s,u=0)=>flat(sign*u,idx?L-s:s);
  const lane=def.lane||((u,s)=>{
    const d=min(s,L-s),w=def.ends[next&&s>L*.5?1:0][7];
    let span=w+(60-w)*smooth(6,105,d);
    if(key==='PINES'){
       span+=66*smooth(130,230,d);
       if(s>623&&s<932)span=31+95*(1-smooth(623,676,s)*smooth(932,876,s));
    }
    if(key==='VOW'||key==='ASTRA'){
       const mid=key==='ASTRA'?L*.5:644;
       span=span+(36-span)*smooth(94,177,d);
       span+=100*smooth(202,104,abs(s-mid))
    }
    if(key==='COURT')span+=54*smooth(191,320,d);
    return span
  });
  const level=def.level||(s=>{
   if(s<=0||s>=L)return 0;
   let rise=0;
   if(key==='PINES')rise=14*smooth(200,493,s)-14*smooth(975,1196,s)+(s>=660&&s<=900?13*sin((s-660)/240*PI)**2:0);
   if(key==='VOW')rise=54*smooth(149,450,s)*smooth(L-147,L-492,s);
   if(key==='ASTRA')rise=92*smooth(72,472,s)*smooth(L-72,L-472,s);
   if(key==='COURT')rise=-28*smooth(15,128,s)*smooth(L-15,L-128,s);
   return rise
  });
  const pass=(u,s)=>{
    if(def.campus)return def.pass(u,s);
    if(def.dawn)return s>=0&&s<=L-8&&abs(u)<=lane(u,s)&&(!def.pass||def.pass(u,s));
    if(def.vistaOnly&&s<0||s>L-(next?0:16)||abs(u)>lane(u,s))return false;
    if(key==='PINES'&&s>410&&s<634&&u< -60)return false;
    if(key==='COURT'&&s>238&&s<L-238&&abs(u)>71)return false;
    return true
  };
  // Clearances inside the *existing* map. The east lake bridge has a
  // bollard on one side, and the tavern path is narrower than its arch.
  // Both room entrances have staggered practice posts. The two rows are
  // mirrored, so the closest post is on the outside of each doorway.
  const apron=def.entry?.steps?d=>d<16?def.entry.edge+3+d*.83:d<68?def.entry.span-2:Infinity:def.dawn||def.vistaOnly?null:def.room?(d,v)=>{
      d-=14; // The practice posts stayed in place when the curtain moved back to the wall.
      if(v===(key==='BATH'?-1:1)){
        if(d>74&&d<123)return 17.5;
        if(d>=123&&d<157)return 42
      }else if(d>42&&d<91)return 42;
      return Infinity
    }:road==='fork'?(d,v)=>d<144?19:Infinity:
      road==='west'?(d,v)=>d<104?29:Infinity:
      road==='east'?(d,v)=>d<214?(v>0&&d>23&&d<59?4.1:17):Infinity:
      road==='north'?(d,v)=>d<144?Infinity:d<181?73:d<214?44:Infinity:
      road==='pasture'?(d,v)=>d>=91&&d<=182?13.5:Infinity:null;
  const leadOut=road==='pasture'||road==='east'||road==='north'||road==='hallway'?214:143;
  const g={...def,apron,leadOut,key,idx,sign,x,z,y,width,L,dx,dz,gateName,road,next,angle,heading,forward,point,along,flat,local,lane,level,pass,smooth};
  list.push(g)
 }
 return list
}
function roadGrid(old,gates){
 const {hypot,abs,sin,cos,max,min}=Math;
 // The north-wing rooms have a shared courtyard plane. Keep collision and
 // picking in the entered room until the camera crosses back over its own sill.
 let room=null;
 const lock=g=>{room=g?.threshold?g:null};
 function gateAt(x,z,margin=0){
  if(room&&room.forward(x,z)>=0&&z>-1200)return room;
  let candidate=null,gap=Infinity;
  for(const g of gates){
   const d=g.forward(x,z);
   if(d< -margin||d>g.L+1||g.vistaOnly&&d<0)continue;
   if(g.threshold&&d>=0&&room&&room!==g)continue;
   const [u,t]=g.local(x,z),w=d<0?g.width:g.lane(u,t);
   // An adjoining room's outside margin must never mask a walkable corridor.
   if(abs(u)<=w&&(d<0||g.pass(u,t)))return g;
   const dist=abs(u)-w;
   if(dist<gap&&abs(u)<=max(g.width+min(36,margin*.45),w)+min(58,max(0,d)*.62)){candidate=g;gap=dist}
  }
  return candidate
 }
 const branch=(x,z)=>{
   const g=gateAt(x,z,30);if(!g)return null;
   const [u,s]=g.local(x,z);
   if(g.forward(x,z)<0&&abs(u)>g.width)return null;
   return {g,u,s}
 };
 function walk(x,z){
   const b=branch(x,z);
   if(!b)return old.walk(x,z);
   const {g,u,s}=b;
   if(g.entry?.steps&&s<0)return old.walk(x,z);
   return g.forward(x,z)<0?(!g.dawn||g.threshold)&&!g.vistaOnly:g.pass(u,s)
 }
 function stepLevel(x,z){
    const b=branch(x,z);
    return b&&b.g.forward(x,z)>=0?b.g.level(b.s)+b.g.y:old.stepLevel(x,z)
 }
 function nearest(x,z,r=90){
   if(walk(x,z))return [x,z];
   if(!gateAt(x,z,78))return old.nearest(x,z,r);
   for(let i=2;i<r;i+=2)for(let j=0,n=Math.ceil(i*1.86);j<n;j++){
    let a=j*6.283185/n,X=x+i*sin(a),Z=z+i*cos(a);
    if(walk(X,Z))return [X,Z]
   }
   return null
 }
 function clear(x,z,a,b){
   const count=Math.ceil(hypot(a-x,b-z)/2);
   for(let j=1;j<=count;j++)if(!walk(x+(a-x)*j/count,z+(b-z)*j/count))return false;
   return true
 }
 // The middle of each trail is always open. Use it as the spine for click navigation.
 function lanePath(g,x,z,a,b){
   if(clear(x,z,a,b))return[[a,b]];
   let [u,s]=g.local(x,z),[U,S]=g.local(a,b);
   if(g.campus){
     if(s<0||S<0){
       const to=s<0,land=to?[x,z]:[a,b],inner=to?[a,b]:[x,z],door=g.flat(0,9),apron=g.flat(0,-(g.walkOut||33));
       const path=old.path(...land,...apron);
       if((!path.length&&hypot(land[0]-apron[0],land[1]-apron[1])>2)||!clear(...apron,...door))return [];
       const steps=clear(...door,...inner)?[inner]:schoolPath(g,clear,...door,...inner);
       if(!steps.length)return [];
       const v=[land,...path,door,...steps];
       return (to?v:v.reverse()).slice(1)
     }
     return schoolPath(g,clear,x,z,a,b)
   }
   let candidates=[g.flat(0,s),g.flat(0,S),[a,b]];
   let path=[];
   for(let p of candidates){
    if(!clear(x,z,...p))return [];
    if(hypot(x-p[0],z-p[1])>=.2)path.push(p);[x,z]=p
   }
   return path
 }
 function path(x,z,a,b){
   let end=nearest(a,b,58);if(!end)return [];
   [a,b]=end;
   if(clear(x,z,a,b))return[end];
   let g=gateAt(x,z,22),dest=gateAt(a,b,22);
   if(g&&g===dest){
      if(g.threshold&&g.forward(x,z)<0&&g.forward(a,b)<0)return old.path(x,z,a,b);
      return lanePath(g,x,z,a,b)
   }
   if(!g&&!dest)return old.path(x,z,a,b);
   const out=g?old.nearest(...g.along(-(g.walkOut||39)),38):[x,z],inn=dest?old.nearest(...dest.along(-(dest.walkOut||39)),38):end;
   if(!out||!inn)return [];
   let start=g?lanePath(g,x,z,...out):[],finish=dest?lanePath(dest,...inn,a,b):[];
   if(g&&!start.length||dest&&!finish.length)return [];
   const middle=old.path(...out,...inn);
   if(!middle.length&&hypot(out[0]-inn[0],out[1]-inn[1])>2)return [];
   return [...start,...middle,...finish]
 }
 return {walk,clear,nearest,stepLevel,path,gateAt,old,lock,get room(){return room}}
}

;
// Mesh commands use the same twelve-float format as the five panoramas.
// All lamps, rails, bridges and creatures are in world space, including their reflections.
function starMesh(book,gate){
 const {PI,max,min,abs,hypot,sin,cos,sqrt,floor}=Math,T=PI*2;
 const uvCache={},colors=new Map();
 let seed=gate?.seed||153;
 const roll=()=>((seed=seed*16807%2147483647)/2147483647),rand=(a,b)=>a+(b-a)*roll(),pick=list=>list[floor(roll()*list.length)];
 let batch=[],lights=[],shines=[],mark=[],fx=[],scenery=[],objects=[];
 const at=(u,h,s)=>gate.point(u,s,h);
 const rgb=k=>{
   if(Array.isArray(k))return k;
   if(!colors.has(k)){let v=parseInt(k.slice(1),16);colors.set(k,[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255])}
   return colors.get(k)
 };
 function uv(key,u,v){
   const q=book.tex[key];
   if(!q)throw Error('缺少旅途贴图 '+key);
   return [(q[0]+q[2]*u)/book.width,(q[1]+q[3]*v)/book.height]
 }
 function vertex(p,t,c,a,k,dx=0,dy=0){
   batch.push(p[0],p[1],p[2],t[0],t[1],c[0],c[1],c[2],a,dx,dy,k)
 }
 const tone=(k,s)=>typeof s==='number'?(k[0]==='#'?rgb(k).map(v=>v*s):[s,s,s]):s;
 const sample=(k,q)=>k[0]==='#'?'white':k;
 const coords=(k,q)=>{
   let id=sample(k),r=q||[.003,.003,.997,.997];
   if(!q&&uvCache[id])return uvCache[id];
   let a=[uv(id,r[0],r[1]),uv(id,r[2],r[1]),uv(id,r[0],r[3]),uv(id,r[2],r[3])];
   if(!q)uvCache[id]=a;return a
 };
 function quad(k,p,q,r,s,shade=1,kind=0,region=null,a=1){
   const tx=coords(k,region),c=tone(k,shade);
   vertex(p,tx[0],c,a,kind);vertex(q,tx[1],c,a,kind);vertex(r,tx[2],c,a,kind);
   vertex(r,tx[2],c,a,kind);vertex(q,tx[1],c,a,kind);vertex(s,tx[3],c,a,kind)
 }
 function tri(p,q,r,c,kind=0){
   let t=coords('#fff')[0],v=rgb(c);
   vertex(p,t,v,1,kind);vertex(q,t,v,1,kind);vertex(r,t,v,1,kind)
 }
 function card(k,p,w,h,shade=1,kind=1,region=null,b=0,a=1){
   // At the lower left both atlas rectangles include a piece of the adjacent plant.
   // Crop the lower section only. Keep branch width, stem scale, and anchor intact.
   if(!region&&kind===1&&(k==='large'||k==='oak')){
     const cut=k==='large'?.66:.695,y=.003+.994*cut,margin=.205;
     card(k,p,w,h*cut,shade,kind,[.003,.003,.997,y],b+h*(1-cut),a);
     card(k,p,w*(1-2*margin),h*(1-cut),shade,kind,[.003+.994*margin,y,.997-.994*margin,.997],b,a);
     return
   }
   const tex=coords(k,region),c=tone(k,shade);
   for(let i of [0,1,2,2,1,3])vertex(p,tex[i],c,a,kind,(i%2-.5)*w,b+(i<2?h:0))
 }
 function flat(k,l,r,s,t,y,shade=1,kind=3,region=null,a=1){
   quad(k,at(l,y,t),at(r,y,t),at(l,y,s),at(r,y,s),shade,kind,region,a)
 }
 function face(k,l,r,s,y,h,v=1,d=0,kind=0){
   quad(k,at(l,y+h,s),at(r,y+h,s+d),at(l,y,s),at(r,y,s+d),v,kind)
 }
 function cuboid(k,x,y,z,w,h,d,v=1,kind=0){
   const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;
   const shade=f=>typeof v==='number'?v*f:v.map(n=>n*f);
   face(k,a,b,c,y,h,v,0,kind);face(k,b,a,e,y,h,shade(.86),0,kind);
   face(k,a,a,c,y,h,shade(.72),d,kind);face(k,b,b,e,y,h,shade(.94),-d,kind);
   flat(k,a,b,c,e,y+h,shade(1.16),kind);
   if(h>3)flat(k,a,b,c,e,y,shade(.58),kind)
 }
 const unit=v=>{let d=hypot(...v)||1;return v.map(n=>n/d)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function line(k,a,b,w,v=1,kind=0){
   const D=unit(b.map((n,i)=>n-a[i])),R=unit(cross(D,abs(D[1])>.94?[0,0,1]:[0,1,0])),U=cross(D,R);
   const square=p=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([x,y])=>p.map((n,i)=>n+.5*w*(R[i]*x+U[i]*y)));
   const A=square(a),B=square(b);
   for(let i=0;i<4;i++){
     let j=(i+1)%4,t=.88+[U[1],-R[1],-U[1],R[1]][i]*.16;
     quad(k,A[i],B[i],A[j],B[j],typeof v==='number'?v*t:v,kind)
   }
 }
 function beam(k,A,B,w,s=1,kind=0){line(k,at(...A),at(...B),w,s,kind)}
 function cone(k,u,y,s,r,R,h,n=10,v=1,kind=0){
   let a=i=>i*T/n,q=(i,level,w)=>at(u+cos(a(i))*w,level,s+sin(a(i))*w);
   for(let i=0;i<n;i++){
     let p=q(i,y+h,R),b=q(i+1,y+h,R);
     quad(k,p,b,q(i,y,r),q(i+1,y,r),v*(.86+.17*sin(.79+a(i))),kind);
     if(R>0)quad(k,p,b,at(u,y+h,s),at(u,y+h,s),v,kind)
   }
 }
 function halo(p,r,g,c,a){
   const prev=batch;batch=fx;
   card('orb',p,2*r,2*g,rgb(c),4,null,-g,a);batch=prev
 }
 function ao(p,w=20,d=8,v=.59){
   let [x,y,z]=p,Y=y+.27,prev=batch;batch=mark;
   quad('aos',[x-w,Y,z-d],[x+w,Y,z-d],[x-w,Y,z+d],[x+w,Y,z+d],1,5,null,v);batch=prev
 }
 function lamp(u,h,s,r=1,c='#ffac4b',hanging=false){
   const glow=at(u,h,s);
   if(!hanging){
     cuboid('wood',u,h-58*r,s,4*r,57*r,4*r,.85);
     cuboid('cap',u,h-58*r,s,10*r,8*r,10*r);
     cuboid('cap',u,h-52*r,s,13*r,2*r,13*r);
     cuboid('#44232a',u,h-10*r,s,14*r,4*r,14*r,1.12);
   }
   cone(c,u,h-9*r,s,6.7*r,6.7*r,17*r,8,1.32,11);
   for(let j of [-1,1])cone('#7a4120',u,h+(j>0?7.1:-9.7)*r,s,7.5*r,7.5*r,2.45*r,8,1.15);
   cone('#323039',u,h+9*r,s,11*r,3*r,4*r,8,1.19);
   cone('#f2c164',u,h+12.5*r,s,2*r,0,4.5*r,6,1,11);
   if(hanging){
    beam('#923a20',[u,h-10*r,s],[u,h-19*r,s],1.8*r);
    cuboid('#ffd784',u,h-11*r,s,3*r,2*r,3*r,1,11)
   }
   lights.push([...glow,111*r,.94,c]);shines.push([glow,r,c])
 }
 function capture(kind){
   const a=batch;
   if(kind==='static'){scenery=new Float32Array(batch);batch=[]}
   return a
 }
 function reset(){batch.length=0;fx.length=0;mark.length=0}
 function run(array,fn){let was=batch;batch=array;fn();batch=was}
 return {at,rgb,rand,roll,pick,quad,tri,card,flat,face,cuboid,cone,line,beam,halo,ao,lamp,lights,shines,objects,capture,reset,run,
    get land(){return scenery},get active(){return batch},get marks(){return mark},get fx(){return fx}}
}

;
// The five walkable additions. All meshes are built in a common coordinate frame
// so entering from the other end produces exactly the same stones, trees and lanterns.
function scenery(book,g){
 const m=starMesh(book,g),{at,rgb,rand,roll,pick,quad,tri,card,flat,face,cuboid:box,cone,line,beam,halo,lamp,shines,lights}=m;
 const {max,min,floor,sin,cos,abs,PI,sqrt,hypot}=Math,T=PI*2,L=g.L,h=g.level,center=g.at;
 const wood='wood',trim='#c58c44',dark='#432831',ink='#273847',gold='#ffd58a',jade='#54fbea',rose='#fe8472';
 const pines=g.key==='PINES',vow=g.key==='VOW',court=g.key==='COURT',astra=g.key==='ASTRA',air=vow||astra;
 const lum=vow?jade:astra?'#ffe5aa':court?'#ff8047':'#ffbc63';
 const stars=[],moons=[],petals=[],fire=[],skyLamps=[],aoList=[],crowd=[],meals=[];
 function shade(u,s,w=25,d=14,a=.42){aoList.push([at(u,h(s),s),w,d,a])}
 function run(k,u,y,s,w,height,depth,light=1,kind=0){box(k,u,y,s,w,height,depth,light,kind)}
 function path(k,l,r,a,b,off=0,v=1,kind=3){
   quad(k,at(l,h(b)+off,b),at(r,h(b)+off,b),at(l,h(a)+off,a),at(r,h(a)+off,a),v,kind)
 }
 function row(k,left,right,a,b,w,off=.1,val=1,kind=3){
  let n=Math.ceil((right-left)/w);
  for(let i=0;i<n;i++)path(k,left+(right-left)*i/n,left+(right-left)*(i+1)/n,a,b,off,val*(.955+roll()*.09),kind)
 }
 function grove(u,y,s,height,key=pick(['pine','oak','large','elm']),color=1){
   let tex=book.tex[key];card(key,at(u,y,s),height*tex[2]/tex[3],height,color);
 }
 function banner(u,y,s,size,col='#81312d'){
   const a=1.3*size,b=.6*size;
   beam(wood,[u-b,y+a,s],[u+b,y+a,s],2.7);
   face(col,u-b*.86,u+b*.86,s,y,a,1,0,0);
   for(let b1 of [-1,1]){
    beam(trim,[u+b1*b*.8,y+2,s-.4],[u+b1*b*.8,y+a,s-.4],1.1);
    for(let k of [-1,1])beam(gold,[u,y+a*.53+k*.22*a,s-.43],[u+b1*.58*b,y+.53*a,s-.43],1.4,1,11);
    tri(at(u+b1*b*.87,y,s),at(u,y-7,s),at(u,y+1,s),col)
   }
 }
 function arch(s,w=48,style=0){
   const y=h(s),t=style===1?122:93,v=style===1?'wall':'wood';
   for(let d of [-1,1]){
    const u=d*w;
    run('wall',u,y-5,s,20,18,20,.94);run('cap',u,y+10,s,23,3,23);
    run(v,u,y+13,s,11,t-9,12,1.07);
    for(let j of [0,1])run('#b17632',u,y+(j?t-9:19),s,13,4,14,1.16);
    run(v,u,y+t-16,s,19,7,16);run(trim,u,y+t-10,s,23,3,20);
    beam(v,[u,y+t-31,s],[u-d*28,y+t-4,s],5.5);
    beam(wood,[u-d*16,y+t-3,s],[u-d*16,y+t-23,s],1.4);
    lamp(u-d*16,y+t-35,s,.79,style===1?lum:gold,true);
    if(w>64)banner(u+d*18,y+22,s,27,style===1?'#2e6575':'#98372a')
   }
   run(v,0,y+t-6,s,2*w+41,9,17);run(trim,0,y+t+2,s,2*w+49,3,22,1.19);
   for(let dir of [-1,1]){
    quad(style===1?'cap':'tile',at(-w-22,y+t+19,s),at(w+22,y+t+19,s),at(-w-22,y+t+6,s+18*dir),at(w+22,y+t+6,s+18*dir),1.02);
    beam(ink,[-w-23,y+t+5,s+18*dir],[w+23,y+t+5,s+18*dir],3.2)
   }
   beam(trim,[-w-28,y+t+20,s],[w+28,y+t+20,s],4.4);
   if(style===1){
    cone('wall',0,y+t+14,s,14,6,15);cone(gold,0,y+t+27,s,4,0,12,8,1.2,11);
   }
 }
 function balustrade(U,s0,s1,style='wood',step=48){
   let count=Math.ceil((s1-s0)/step);
   for(let j=0;j<=count;j++){
    let s=s0+j/count*(s1-s0),next=s0+(j+1)/count*(s1-s0),y=h(s),u=typeof U==='function'?U(s):U;
    let u1=typeof U==='function'?U(next):U;
    run(style,u,y-6,s,6,32,6,1.05);run(trim,u,y+23,s,7,2.5,7,1.19);
    run(style,u,y+26,s,8,2,8);
    if(j<count)for(let lift of [8,21]){
     if(style===wood){
       let mid=(s+next)/2,drop=lift===8?2:4;
       beam('#af895d',[u,y+lift,s],[(u+u1)/2,h(mid)+lift-drop,mid],2);
       beam('#af895d',[(u+u1)/2,h(mid)+lift-drop,mid],[u1,h(next)+lift,next],2)
     }else beam(lift===8?style:trim,[u,y+lift,s],[u1,h(next)+lift,next],lift===8?7:4)
    }
   }
 }
 function wheelHouse(){
   // A timber mill at the bend. The race runs under the footbridge.
   const u=-155,y=h(527),s=529;
   box('wall',u,y-25,s,106,47,134,1.03);
   box('#dcc098',u,y+19,s,102,73,133,.94);
   for(let k of [-1,1]){
     let x=u+49*k;
     box(wood,x,y+15,s,6,82,139);
     for(let p of [-64,-29,29,64])box(wood,x,y+16,s+p,7,79,6);
     for(let p of [-44,46]){
      box('#ffa958',x+3*k,y+45,s+p,2,31,20,1.2,11);box(wood,x+5*k,y+60,s+p,2,2,21);
      box(wood,x+5*k,y+44,s+p,2,32,2.8)
     }
     for(let p of [-1,1])beam(wood,[u,y+137,s+78*p],[u+k*69,y+90,s+78*p],5);
     for(let p=0;p<5;p++){
       let z=s-80+p*32;
       quad('tile',at(u,y+138,z),at(u+69*k,y+91,z),at(u,y+138,z+32),at(u+69*k,y+91,z+32),1.04);
     }
     for(let c of [-1,1])box(wood,u+32*k,y+11,s+67*c,5,85,5);
     tri(at(u-53,y+90,s+k*67),at(u+53,y+90,s+k*67),at(u,y+138,s+k*67),'#ae8055');
     face('#ffcd72',u-16,u+16,s+k*68,y+49,23,1.3,0,11);
     box(wood,u,y+45,s+k*69,3,30,3);
     lamp(u+55,y+62,s+65*k,.8,'#ffbf68',true)
   }
   box(wood,u,y+91,s,142,6,155);box(wood,u,y+136,s,6,6,165);
   box('wall',u-23,y+113,s+31,18,54,17);
   box('cap',u-23,y+163,s+31,23,5,21);
   beam(wood,[-140,y+22,522],[-54,y+22,522],9);
   box('wood',-84,y+19,523,7,5,35);
   for(let v of [-1,1])beam('logs',[-63,y-20,523+v*39],[-72,y+22,523],6);
   // Natural ledges and falling sheets of foam.
   for(let i=0;i<17;i++){
    let x=137+i*20,q=rand(68,196),d=rand(53,105);
    for(let z of [682,852]){
     box('cliff',x,-39,z,31,q,d,.84);box('grass',x,q-39,z,33,7,d+4,1.04);
     grove(x,q-33,z,rand(83,166),'pine');
    }
   }
   for(let i=0;i<9;i++){
    let z=707+i*15,top=110+16*sin(i*.7),x=231+8*cos(i*7);
    box('cliff',x+83,-33,z,153,top+34,26,.84);
    quad('#84dcee',at(x,top,z-8),at(x,top,z+8),at(x-39,-15,z-8),at(x-39,-15,z+8),1,17)
   }
   // A suspended bridge with independent planks and sagging ropes.
   for(let i=0;i<30;i++){
    let s=630+i*10;
    for(let j=-2;j<=2;j++)path('boards',j*15-7.5,j*15+7.5,s,s+9.92,.12,rand(1.04,1.35));
    for(let d of [-1,1])beam(wood,[d*29,h(s)-2,s],[d*29,h(s+10)-2,s+10],6);
   }
   for(let d of [-1,1]){
    balustrade(d*35,634,927,wood,41);
    for(let z of [641,919])lamp(d*37,h(z)+58,z,.91);
   }
 }
 function valley(){
   flat('white',-860,865,636,923,-12,1,7);
   flat('white',-115,-46,438,636,-12,1,7);
   for(let s=0;s<L;s+=20){
    const t=min(L,s+20);
    if(s>=640&&t<=920)continue;
    let left=s>=440&&s<640?-48:-620;
    row('grass',left,624,s,t,43,-.31,1.03);
    if(left===-48)row('grass',-620,-114,s,t,47,-.31,1.06);
    if(s<100||s>=L-100){
     const bounds=(f,d)=>d*(f<100?8.8+26.2*g.smooth(0,96,f):26+9*g.smooth(0,100,L-f))+2.1*sin(f*.059);
     for(let i of [-1,1]){
       let b=(v,r)=>at(bounds(v,r),h(v)+.21,v);
       quad('dirt',b(t,i),b(t,0),b(s,i),b(s,0),.98,3)
     }
    }else row('dirt',-35+sin(s*.06)*3,35+sin(s*.08)*2,s,t,35,.24,1.08);
    if(s>=620&&s<640||s>=920&&s<940){
     for(let d of [-1,1])for(let u=38;u<591;u+=32)face('bank',u*d,(u+32)*d,s>900?920:640,-21,h(s)+21.1,1.1)
    }
   }
   for(let u of [-113,-48])for(let z=441;z<641;z+=20)face('bank',u,u,z,-18,h(z)+18.2,1.09,20);
   for(let i=0;i<213;i++){
    let side=pick([-1,1]),u=side*rand(106,543),z=rand(14,L-14);
    if(z>615&&z<943||u<0&&z>371&&z<631&&u>-248||u>0&&u<254&&z>531&&z<990)continue;
    grove(u,h(z)-3,z,rand(104,242),pick(['oak','pine','pine','large','elm']),rand(.84,1.18))
   }
   for(let i=0;i<515;i++){
     let u=pick([-1,1])*rand(40,204),s=rand(36,L-31);
     if(s>625&&s<941||s>402&&s<651&&u<-45)continue;
     let z=pick(['blue','flowers','fern0','whitebell','shrub','peach','blossom','scrub','weed','fern1','fern1']);
     let w=rand(10,32),gloss=rand(.97,1.38);if(u>32&&s>943&&s<999&&u<139)continue;
     card(z,at(u,h(s)-.9,s),w,w,gloss,1);
     if(i%6===0)shade(u,s,18,13,.39)
   }
   for(let d of [-1,1]){
    for(let z of [133,321,445,594,1001,1146])if(d===1||z<420||z>950)lamp(d*47,h(z)+49,z,.84);
    for(let s of [256,1019]){
     card('boulder',at(d*85,h(s),s),55,61,1.11,1);
     grove(d*104,h(s),s+12,151,'large')
    }
   }
   for(let end of [0,L])for(let d of [-1,1])for(let j=0;j<23;j++){
     let z=5+j*2.94,s=end?L-z:z,x=d*((end?28:11)+.26*z+18*abs(sin(j*.73)));
     let w=9+(j*19%12);
     card(['weed','whitebell','scrub','fern0','leaf','blue','peach'][j%7],at(x,h(s)-.65,s),w,w,.91+(j%4)*.074);
   }
   // A real fork at the downstream end of the suspension bridge.
   // The path joins a small wedge of bare earth to the existing centreline.
   for(let j=0;j<6;j++){
     const x=32+j*20;
     const p=(u,d)=>{const s=974+sin((u-31)*.035)*3+d*(13+3*cos(u*.079));return at(u,h(s)+.59,s)};
     quad('dirt',p(x,1),p(x+20,1),p(x,-1),p(x+20,-1),1.05,3);
     if(j%2)for(let d of [-1,1]){
       let v=p(x,1.24*d);card('whitebell',v,13,12,1.36)
     }
   }
   const post=53,F=951,Y=h(F);
   box('logs',post,Y-.3,F,3,48,3,1.14);
   box('#9a542e',post+1,Y+25,F,23,11,3.65);
   box('#ffd48b',post+1,Y+34.59,F,23,.76,4.08,1.13,11);
   for(let dz of [-1,1]){
     const q=(u,l)=>at(post+u,Y+l,F+2.02*dz);
     tri(q(12.49,23),q(19.5,30.5),q(12.49,38),'#b66231');
     for(let side of [-1,1])line('#fff2bc',q(8,30.5+side*2.6),q(13,30.5),1.27,1.05,11);
     line('#fff2bc',q(1,30.5),q(12,30.5),1.15,1,11);
     for(let j=0;j<5;j++){
       const w=PI*j*.35+.47;
       tri(q(-5,27),q(-4.8+cos(w-.59)*2,29.6+sin(w-.59)*2),q(-5+cos(w)*4.76,29.7+sin(w)*4.4),'#ff8b38',11)
     }
   }
   cone('#ffda75',post,Y+46.7,F,3.4,0,5,6,1.33,11);
   shines.push([at(post,Y+47,F),.25,'#ff913c']);
   wheelHouse();arch(93,59);arch(L-82,57);
   for(let i=0;i<265;i++)stars.push([rand(-100,115),rand(4,78),rand(29,L-29),rand(.84,1.56),rand(0,7)])
   for(let j=0;j<44;j++)moons.push([rand(170,219),rand(0,18),rand(692,845),rand(5,22),rand(0,7)]);
   crowd.push([41,311,201,2],[-39,563,68,6],[56,975,88,1])
 }
 // A quiet, optional terrace. Use the normal night sky, oak silhouettes and stonework.
 function overlook(){
   const terrace='a_counter',flag='a_flag',stone='a_w_wall';
   const width=s=>g.lane(0,s)+7;
   for(let s=0;s<L;s+=15){
      const t=min(s+15,L),a=width(s),b=width(t),n=Math.ceil(max(a,b)/28);
      const high=h(s)+.21,top=h(t)+.21;
      for(let i=-n;i<n;i++){
         const m=i/n,k=(i+1)/n;
         quad(flag,at(m*b,top,t),at(k*b,top,t),at(m*a,high,s),at(k*a,high,s),rand(.99,1.073),3)
      }
      for(let d of [-1,1]){
         quad(stone,at(d*a,high,s),at(d*b,top,t),at(d*a,-21,s),at(d*b,-21,t),.96);
         const edge=(u,y,z)=>at(d*u,y,z);
         quad(stone,edge(a,high+14,s),edge(b,top+14,t),edge(a,high,s),edge(b,top,t),1.01);
         beam(terrace,[d*a,high+14.4,s],[d*b,top+14.4,t],4.02,1.06);
         if(s%60===0){
            box(terrace,d*a,high-3,s,9,23,9,1.06);
            box('cap',d*a,high+19.87,s,11,2.99,11)
         }
         if(s%240===180){
            box('wood',d*a,high+22,s,4.52,18,4.52,.87);
            box('a_w_brass',d*a,high+39.1,s,10,17,10,1.12,11);
            box('cap',d*a,high+55.48,s,11.56,2.36,11.56);
            lights.push([...at(d*a,high+46,s),115,.54,'#ffca84'])
         }
      }
   }
   for(let d of [-1,1])for(let j=-3;j<24;j++){
      const s=j*58+rand(-10,10),x=d*(max(width(s),95)+rand(39,95));
      const y=rand(-9,14);
      grove(x,y-29,s,rand(107,176),pick(['oak','pine','elm']),1);
      grove(x+111*d,y-28,s-17,rand(125,193),pick(['pine','oak']),.83)
   }
   flat('grass',-440,440,-340,L+320,-23,.79,3);
   // A small brass telescope rests on a wooden tripod at the lookout.
   const z=624,u=-59,y=h(z);
   for(let j=0;j<3;j++){
     let a=j*T/3;
     beam('wood',[u+13*cos(a),y,z+13*sin(a)],[u,y+37,z],2.45);
   }
   cone('a_counter',u,y+35.4,z,4.63,3.54,6.51,9);
   const along=d=>[u-d*.797,y+41+d*.44,z+d*.47];
   for(let [a,b,w,c]of [[-14,17,5.02,'#8a7244'],[-17,-14,3.3,'#382f24'],[15.8,20,7.63,'#a9874c'],[19.92,20.4,6.31,'#313c46']])beam(c,along(a),along(b),w,1.1);
   shade(u,z,16,9,.39);crowd.push([34,center+12,120,0])
 }
 function floating(){
   // A causeway high above layered islands. The central platform is octagonal.
   const mid=644;
   for(let s=0;s<L;){
     let t=min(L,s+16);
     let w1=g.lane(0,s)+7,w2=g.lane(0,t)+7,n=Math.ceil(max(w1,w2)/28);
     for(let j=-n;j<n;j++){
      let l=j/n,r=(j+1)/n;
      quad('cap',at(l*w2,h(t)+.26,t),at(r*w2,h(t)+.26,t),at(l*w1,h(s)+.26,s),at(r*w1,h(s)+.26,s),rand(.92,1.1),3)
     }
     for(let d of [-1,1]){
      const a=w1*d,b=w2*d;
      quad('wall',at(a,h(s)+.3,s),at(b,h(t)+.3,t),at(a,h(s)-28,s),at(b,h(t)-28,t),.81);
      const c=abs(s-mid)>180?26:24;
      path('#facc81',d*(c-.65),d*(c+.65),s,t,.42,.95,11)
     }
     s=t
   }
   for(let d of [-1,1]){
    balustrade(t=>d*(g.lane(0,t)+2),21,L-21,'wall',37);
    for(let s of [93,187,301,420,L-111,L-235,L-364,L-454]){
     const u=d*(g.lane(0,s)+3);
     lamp(u,h(s)+43,s,.76,lum);
    }
    for(let s of [mid-85,mid+86]){
     const u=d*112;
     run('wall',u,h(s)-4,s,25,21,25,1.05);
     cone('cap',u,h(s)+14,s,18,11,24);
     lamp(u,h(s)+71,s,.91,astra?gold:'#ffd080')
    }
   }
   for(let s of [143,L-132])arch(s,61,1);
   if(vow){
    for(let s of [mid-67,mid+61]){
     arch(s,74,1);
     for(let j=-3;j<=3;j++){
       const z=s+3,x=j*14;
       line(trim,at(x,h(z)+104,z),at(x,h(z)+85-abs(j)*3,z),.91);
       cone(trim,x,h(z)+75-abs(j)*3,z,5.4,2.2,11,8,1.74,11);
       face(j%2?'#f48885':'#69d5dd',x-1.9,x+1.9,z,h(z)+54-abs(j)*3,20,1,0,11);
     }
    }
    crowd.push([-39,center-16,112,0],[46,center+60,63,2]);
   }
   for(let i=0;i<81;i++){
    const sign=pick([-1,1]),u=sign*rand(162,915),z=rand(-145,L+167),y=rand(-171,44),w=rand(30,147);
    if(abs(u)<292&&abs(z-mid)<208)continue;
    cone('cliff',u,y-2.91*w,z,w*.12,w,w*2.91,8,.72);
    cone('grass',u,y,z,w*1.01,w*.96,12,8,1.1);
    if(i%5===0){
     for(let d of [-1,1])box('wall',u+d*16,y+9,z,14,w*.62+36,14);
     box('cap',u,y+w*.62+45,z,61,7,20);cone(gold,u,y+55+w*.62,z,6,0,22,8,1.1,11)
    }
    for(let j=0;j<3;j++)grove(u+rand(-w*.43,w*.43),y+8,z+rand(-w*.37,w*.37),w*rand(.54,1.32),pick(['large','slim','oak','poplar']),vow?[1.43,.66,1.37]:[.81,1.17,1.27])
   }
   // The clouds use a dedicated material and never occlude the playable bridge.
   flat('white',-2200,2200,-1200,L+1200,-220,1,18);
   for(let i=0;i<210;i++)petals.push([rand(-174,182),rand(-51,160),rand(46,L-46),rand(.7,2.2),rand(0,7)]);
   for(let i=0;i<65;i++)skyLamps.push([rand(83,490)*pick([-1,1]),rand(0,352),rand(40,L-40),rand(.38,1.14),rand(0,7)])
 }
 function arcade(){
    for(let s=0;s<L;s+=20){
      let b=min(L,s+20);
      row('cap',-160,160,s,b,36,.1,1.08);
      for(let sign of [-1,1])path('tile',sign*55,sign*66,s,b,.27,1.44)
    }
    for(let d of [-1,1]){
     for(let s=74;s<L-67;s+=87){
      const x=d*96,b=h(s);
      box('wall',x+d*41,b-23,s,65,154,87,.96);
      box('tile',x+d*42,b+125,s,71,12,89);
      box(wood,x,b-12,s,12,118,13);
      box(trim,x,b+6,s,16,4,18);
      box('cap',x,b+86,s,18,12,23);
      if(s>160&&s<L-162){
       box(wood,x,b+18,s,44,11,64);box('plank',x,b+29,s,48,2,71,1.27);
       for(let j=-2;j<=2;j++)card(pick(['sack','basket','tea','jar','berry','pumpkin','paper']),at(x-d*11,b+30,s+j*14),19,19,1.2,1);
       for(let k=0;k<7;k++){
        let z=s-36+10*k;
        quad(k%2?'#cf4939':'#ffcf86',at(x-31*d,b+69,z),at(x-31*d,b+69,z+10),at(x+26*d,b+94,z),at(x+26*d,b+94,z+10),1.05);
        face(k%2?'#cf4939':'#ffcf86',x-31*d,x-31*d,z,b+61,8,1,10)
       }
       lamp(x-32*d,b+51,s+24,.71,'#ff883f',true)
      }else lamp(x-20*d,b+58,s,.92)
     }
     for(let j=0;j<25;j++){
       let x=d*rand(193,528),z=rand(46,L-46);grove(x,-47,z,rand(135,278),'oak')
     }
    }
    for(let s of [112,271,386,572,712,846,L-87]){
      const y=h(s);
      for(let j=-4;j<=4;j++){
       const x=j*20,H=y+100+j*j*.96,Z=s+j*3;
       if(j!==4)beam('#4b3530',[x,H,Z],[x+20,y+100+(j+1)**2*.96,Z+3],1.32);
       beam(wood,[x,H,Z],[x,H-12,Z],1.6);
       lamp(x,H-21,Z,.57,j%2?'#ff6a45':'#ffc057',true)
      }
    }
    for(let i=0;i<127;i++)skyLamps.push([rand(-355,355),rand(87,381),rand(41,L-41),rand(.58,1.24),rand(0,7)]);
    for(let z of [115,L-117])arch(z,63);
    for(let j=0;j<10;j++)crowd.push([(j%2?1:-1)*rand(33,53),201+j*67,book.roster[~~rand(0,73)].id,~~rand(0,8)]);
 }

 // Carry the approach beyond the playable end. A bend between hedges hides the seam.
 function gardenPath(){
   for(const dir of [-1,1]){
     const z=d=>(dir===1?L:0)+dir*d, width=court?47:33, base=court?.09:.19;
     const bend=i=>dir*max(0,i-1)**2*1.62;
     const flank=i=>width-.99*i;
     // The narrow pavers meet the edge of the existing walk at the same height.
     if(court)flat('grass',-345,345,min(z(0),z(540)),max(z(0),z(540)),-2.82,.85);
     for(let i=0;i<10;i++){
       for(let j=-1;j<1;j++){
          const P=(k,s)=>at(bend(k)+s*flank(k),base-k*.14,z(k*23));
          quad(court?'cap':'a_flag',P(i+1,j),P(i+1,j+1),P(i,j),P(i,j+1),.95-.018*i,3)
       }
       for(let d of [-1,1]){
         const x=bend(i)+d*(flank(i)+3),y=base-i*.14;
         if(i<5){
           const n=bend(i+1)+d*(flank(i+1)+3);
           quad('a_w_wall',at(x,y+15,z(23*i)),at(n,y+14.86,z(23*i+23)),at(x,-24,z(23*i)),at(n,-24,z(23*i+23)),.88);
           beam('a_counter',[x,y+15,z(23*i)],[n,y+14.86,z(23*i+23)],4,.87)
         }
         if(i%2===0){
           grove(x+d*47,y-15,z(i*23+18),113+i*6,i%4?'pine':'oak',.8);
           grove(x+d*104,y-22,z(i*23+29),145+i*4,i%4?'large':'elm',.74)
         }
       }
     }
     // Low, warm gate lights. No particle layer.
     for(let d of [-1,1]){
       const u=d*(width+3);
       box('a_counter',u,-2,z(13),10,27,10,.98);
       box('cap',u,25,z(13),13,3,13,1.09);
       box('wood',u,28,z(13),5,14,5,.88);
       box('a_w_brass',u,42,z(13),10,15,10,1,11);
       box('cap',u,57,z(13),13,3,13,1.01);
       lights.push([...at(u,48,z(13)),95,.45,'#ffd6a3'])
     }
     for(let i=-5;i<=5;i++){
       grove(i*51,-9,z(246+abs(i)*9),126+(i*i%4)*17,i%2?'oak':'pine',.69)
     }
   }
 }
 if(g.campus||g.dawn)(g.campus?homeScene:wildScene)(m,g,{stars,moons,petals,fire,skyLamps,aoList,crowd,grove,shade,path,row,arch});
 else if(pines)valley();else if(astra)overlook();else if(vow)floating();else arcade();
 if(g.vistaOnly)gardenPath();
 // Keep the generation sequence stable for NPCs. The sky opens up only after ringing the chimes.
 if(vow){petals.length=Math.min(48,petals.length);skyLamps.length=Math.min(21,skyLamps.length)}
 if(court)skyLamps.length=Math.min(36,skyLamps.length);
 m.capture('static');
 return Object.assign(m,{g,stars,petals,skyLamps,moons,fire,aoList,crowd})
}

;
// A migrating star whale. The spine flexes in a travelling wave. The two flukes,
// ventral pleats and long pectoral fins follow their own attachment frames.
function starWhale(m,g,t,side,call,reduced){
 const {sin,cos,min,max,PI,abs,pow}=Math,T=2*PI;
 const {tri,quad,halo,line}=m;
 const clock=reduced?16.28:t,phase=clock*.135;
 // One orbit lies to either side of the middle arch. A call brings it over the platform.
 const a=phase*.52+.41;
 let x=384*sin(a),s=652+324*cos(a),y=206+43*sin(a*2-.35),size=.98;
 let vx=cos(a)*384,vz=-sin(a)*324;
 if(call>0){
   let life=min(1,call/3.4)*min(1,(26-call)/3.7);life=max(0,life);life=life*life*(3-2*life);
   const b=call*.191-1.62;
   x+=life*(303+34*cos(b)-x);s+=life*(642+103*sin(b)-s);y+=life*(206+37*sin(.29*call)-y);
   vx+=life*(-34*sin(b)-vx);vz+=life*(103*cos(b)-vz);size+=life*.23
 }
 const f=Math.atan2(vx,vz),A=sin(f),B=cos(f),wiggle=clock*1.39;
 function point(v,u=0,k=0){
   const l=(57-180*v)*size;
   const q=pow(v,2.26),p=wiggle-4.96*v;
   let d=(u+q*6*cos(p*.55))*size;
   const height=y+size*(k+q*22*sin(p)+3*cos(wiggle*.63-v*1.7)-3.5*v);
   return g.point(x+A*l+B*d,s+B*l-A*d,height)
 }
 const C=14,colors=['#357297','#316791','#204775','#203564','#263766','#274784','#3777a1','#5aabca','#87d7e5','#b8f3eb','#e3ffff','#b4ede8','#7bcbdf','#4c9eb8'];
 const profile=[[0,3.4,3.1],[.02,12,8],[.07,19,14],[.15,24,18],[.25,25,20],[.34,23,19],[.46,19,16],[.61,13,12],[.73,8,8],[.86,4,4],[.97,3,3],[1,1.1,1]];
 function ring(section,k){
    let [v,r,h]=section,q=k*T/C;
    return point(v,r*cos(q),h*sin(q))
 }
 for(let j=0;j<profile.length-1;j++){
   let p=profile[j],q=profile[j+1];
   for(let k=0;k<C;k++){
    let f1=ring(p,k),f2=ring(p,k+1),b1=ring(q,k),b2=ring(q,k+1);
    quad(colors[k],f1,f2,b1,b2,1,16);
    if(k>=7&&k<=12&&j<6)line('#75b5c9',f1,b1,.47,1.13,16);
    if(j===0)tri(f1,f2,point(0),colors[k],16)
   }
 }
 for(let d of [-1,1]){
   let a=point(.29,d*23,-2),b=point(.48,d*18,-3);
   let p=point(.44,d*45,-7+sin(wiggle*.76)*8),q=point(.63,d*43,-8+sin(wiggle*.76)*8);
   let tip=point(.81,d*63,-10+sin(wiggle*.76)*18);
   quad('#327398',a,b,p,q,1,16);tri(p,q,tip,'#4797b6',16);
   for(let [u,v] of [[a,p],[p,tip],[q,tip]])line('#aafffc',u,v,1.24,1.13,16);
   const flap=Math.cos(wiggle-5)*8;
   const tail=point(.9,d*2,0),o=point(1,0,1),i=point(.993,15*d,flap*.36),k=point(1.13,d*37,flap);
   tri(tail,o,i,'#306695',16);tri(tail,i,k,'#347299',16);
   tri(i,k,point(1.16,d*18,flap*.58),'#70c4d1',16);
   tri(i,o,point(1.16,d*18,flap*.58),'#4185a7',16);
   line('#aefff4',tail,k,1.4,1,16);
   let eye=point(.105,d*22,-1.4);
   m.card('#fff1aa',eye,3,3,1.28,4,null,-1.5,.96);halo(eye,8,7,'#58e7ff',.78);
   for(let j=0;j<28;j++){
     let k=j%7+2,v=profile[k],phi=.03+.78*(.5+.5*sin(j*41));
     let p=point(v[0]-.004,d*(v[1]+.54)*cos(phi),v[2]*sin(phi)),h=.68+.35*sin(j+clock);
     halo(p,3*h,3*h,'#8afaff',.79);halo(p,h,h,'#ffffff',.84);
   }
   for(let j=0;j<54;j++){
    let w=(j*.073+clock*.19)%1;
    let p=point(1.03+w*.71,d*(19+sin(w*T*1.4+j)*12),-w*21+4*cos(j+w*8));
    halo(p,1.15,1.1,'#a2ffff',.85*(1-w));halo(p,3.7,3.7,'#6ecbff',.39*(1-w))
   }
 }
 tri(point(.44,0,15),point(.64,0,9),point(.61,0,29),'#24567c',16)
}
function moveScenery(m,time,pose,visitors,show,reduced,opening=false){
 const {g,at,quad,card,cuboid,beam,cone,line,halo,ao,shines,stars,petals,moons,fire,skyLamps,aoList,crowd}=m;
 const {PI,sin,cos,abs,max,min,hypot,exp}=Math,T=2*PI,t=reduced?4:time;
 const [u,s]=g.local(pose.x,pose.z),P=g.level,age=show?.age||0;
 m.reset();
 for(let [p,r,c]of shines){
    const d=hypot(p[0]-pose.x,p[2]-pose.z);
    if(d>720)continue;
    let f=(.38+.036*sin(t*3.1+p[2])+.026*sin(t*4.68+p[0]))*min(1,94/max(1,d)*2+.15);
    halo(p,39*r,43*r,c,f);halo(p,15*r,15*r,'#ffefae',.55)
 }
 for(let item of aoList)ao(...item);
 for(let [x,z,actor,angle]of crowd)visitors(m,g,x,z,actor,angle,t);
 for(let [x,y,z,r,o]of stars){
   if(abs(z-s)>493&&!age)continue;
   let a=x+10*sin(t*.72+o),b=z+9*sin(t*.438+x),v=y+7*sin(o+t*.771),intensity=.42+.58*(.5+.5*cos(t*1.9+o*7));
   let f=0;
   if(age>0&&g.key==='PINES'){
     f=min(1,age/3.1)*min(1,max(0,(24-age)/4));
     let q=o*5.1+t*.62,dist=19+abs(x)*.32;
     a+=f*(u-84*sin(pose.yaw-g.heading)+cos(q)*dist-x);b+=f*(s+84*cos(pose.yaw-g.heading)+dist*sin(q)-z);
     v+=f*(17+52*(.5+.5*sin(o*1.5+t*1.4))+cos(q*4)*5-y)
   }
   const p=at(a,P(b)+v,b);
   halo(p,6*r,6*r,'#7afe7c',intensity*(.52+f*.29));halo(p,r*1.6,r*1.6,'#ffffac',intensity)
 }
 for(let [x,y,z,r,o]of petals){
    let a=x+17*cos(t*.27+o),b=z+13*sin(o+t*.35),p=at(a,((y+260-t*3.9)%212+212)%212-40,b);
    if(abs(z-s)<460){halo(p,r*3,r*3,'#63ffdb',.26);halo(p,r,r,'#ffeac2',.92)}
 }
 for(let [x,y,z,r,o] of moons){
   let b=at(x+sin(o+t*.76)*8,-12+abs(11*sin(t*.67+o)),z+cos(t*.33+o)*9);
   halo(b,r,r*.58,'#8ffaff',.44)
 }
 for(let [x,y,z]of fire){
   for(let j=0;j<6;j++){
     const big=g.key==='SUPPER'&&y-g.y<19,f=big?1:.21;
     let b=[x+f*(3*cos(j*4+t*3)),y+f*(.44+.56*sin(j+t*5.1))*18,z+f*4*sin(j*7.6)];
     halo(b,7*f,17*f,'#ff7526',.82);halo(b,3*f,10*f,'#fff57a',.72)
   }
   halo([x,y+2,z],34,32,'#ff9224',.21)
 }
 for(let [x,y,z,r,o]of skyLamps){
   let v=(y+t*(2.5+r))%414;
   if(g.key==='COURT')v=89+v*.84;
   let a=x+14*cos(t*.23+o),s=z+19*sin(o+t*.22);
   if(g.key==='COURT'&&age>0&&o<4){
     let f=min(1,age*2);
     a=(x*.18)*f+(1-f)*25*cos(o)+15*cos(o+age*.25);
     s=g.at+37*cos(o*6)+age*3;
     v=27+max(0,age-o*.4)*(12+o*2)
   }
   let p=at(a,v,s);
   card('#ffa339',p,8*r,12*r,1.03,1,null,-6*r);
   halo(p,15*r,20*r,'#ff6a23',.99);halo(p,5*r,6*r,'#ffe67c',.97)
 }
 if(g.key==='PINES'){
   let y=P(527)+22,z=522,angle=t*.276;
   const position=(q,d,x)=>[x,y+cos(q)*d,z+sin(q)*d];
   for(let i=0;i<18;i++){
    let a=angle+i*T/18,b=a+T/18;
    for(let x of [-80,-64]){
     if(i%2===0)beam('wood',[x,y,z],position(a,38,x),3.3,1.15);
     beam('#774829',position(a,38,x),position(b,38,x),4.1,1.18)
    }
    quad('plank',at(...position(a,34,-81)),at(...position(a,34,-63)),at(...position(a,43,-81)),at(...position(a,43,-63)),1.2)
   }
   for(let k=0;k<30;k++){
     let a=(t*.52+k*.171)%1;
     halo(at(-72+8*cos(k),-11+12*sin(PI*a),496-a*37+sin(k)*7),2,3,'#aeffff',.74*(1-a))
   }
 }
 if(g.key==='VOW')starWhale(m,g,opening?16.28+1.18*Math.sin((time-16.28)*.39):time,Math.cos(pose.yaw-g.heading)>0?1:-1,age,reduced);
 if(age&&g.key==='VOW'){
  for(let j=0;j<3;j++){
    let u=0,r=((age-.43*j+10)%3.7)/3.7;
    for(let i=0;i<42;i++){
     let q=i*T/42;halo(at(130*r*cos(q),P(626)+3+34*r,626+130*r*sin(q)),2.4,2.4,'#79ffde',(1-r)*.97)
    }
  }
 }
}

;
// Empty by default. Register a scene explicitly on this window when its assets are ready.
// Skin is the original wardrobe key; saltId is the Map009 switch, 35–39.
// An entry never changes a profile, a save file, the party or travel controls.
(function(){
 const slots=new Map();
 const makeKey=(actor,skin,salt)=>String(actor)+'/'+String(skin)+'/'+String(salt);
 const api=Object.freeze({
  register({actorId,skin='*',saltId='*'},play){
   if(!Number.isInteger(+actorId)||typeof play!=='function'||(saltId!=='*'&&!(Number.isInteger(+saltId)&&+saltId>=35&&+saltId<=39)))throw new TypeError('Invalid spring scene');
   const key=makeKey(actorId,skin,saltId);
   slots.set(key,play);return ()=>{if(slots.get(key)===play)slots.delete(key)}
  },
  find(k,s,n){
   for(const [look,salt]of [[s,n],[s,'*'],['*',n],['*','*']]){
    const clip=slots.get(makeKey(k,look,salt));if(clip)return clip
   }
  }
 });
 Object.defineProperty(window,'SpringScene',{value:api,enumerable:false,configurable:true})
})();

;
// A folded note has an actual hull. The lake and the spring use the same paper model.
function foldedNote(m,p,t,f,ink='#ab4940',yaw=.21,quiet=false){
 const {tri,quad,halo}=m,{cos,sin}=Math;
 const [X,Y,Z]=p;
 const ang=yaw+.062*sin(t*.369),rock=.069*sin(t*1.33+1.7),c=cos(ang),s=sin(ang);
 const w=(x,y,z)=>[X+(c*x-s*z)*f,Y+f*(y+rock*x*.33+.24*sin(t*1.6)),Z+(s*x+c*z)*f];
 const a=w(-9,3.9,0),b=w(9,3.9,0),peak=w(.7,9.6,0),bow=w(-4,0,0),stern=w(4,0,0);
 for(let i of [-1,1]){
   let left=w(-3.85,0,1.75*i),right=w(3.85,0,1.75*i),low=w(0,3,3.22*i),base=w(0,.4,1.61*i);
   tri(a,left,low,i>0?'#fff0bd':'#f5b863',11);tri(low,right,b,i>0?'#ffe4a9':'#e69e42',11);
   tri(left,right,low,'#f8ae63',11);tri(w(-4.17,2.43,0),peak,w(4.6,2.43,0),'#ffe9aa',11);
   tri(a,low,base,'#ae6146',11);tri(low,b,base,'#bf663f',11);
   tri(a,base,w(-3.83,2.9,0),'#f1bb74');tri(b,base,w(4.17,2.4,0),'#fff597');
   tri(w(.67,7.92,.23*i),w(-.61,5.91,.23*i),w(1.82,5.91,.23*i),ink,11);
   tri(w(.67,4.74,.23*i),w(-.61,5.91,.23*i),w(1.82,5.91,.23*i),ink,11);
   quad('#c47546',w(-5.6,1.3,2.43*i),w(5.6,1.3,2.43*i),w(-5.3,1.,2.4*i),w(5.3,1.,2.4*i),1,11)
 }
 if(quiet)return;
 const core=w(0,4.8,0);
 halo(core,17*f,14*f,'#ffa348',.51);
 for(let j=0;j<7;j++){
   let a=(t*.26+j*.143)%1;
   halo(w(3.8*sin(j*6.7+t*.62),5+a*13,1.3*cos(j)),f*(.87+a),1.16*f,'#ffdd8a',.89*sin(a*3.14159))
 }
}
function springWater(m,time,pose,state,reduced){
 const {halo,at,tri}=m,{sin,cos,PI,hypot}=Math;
 const [kind,age,boat]=state,t=reduced?2.1:time;
 const hue=['#cbdce4','#db939e','#88b995','#dfc17c','#aaa0cc','#e8d494'][kind];
 for(const [x,z,life,size,r] of m.vapor){
    const f=(life+t*.093*r)%1;
    const p=at(x+sin(life*4+t*.24)*4,1+f*18*r,z+3*cos(t*.33+life));
    halo(p,size*(1+f*.65),size*(.75+f*.4),'#e2e6e7',sin(f*PI)*.038*r)
 }
 if(kind)for(const [x,z,a,w,r] of m.pollen){
    const u=x+3*sin(a+t*.178*r),s=z+3*cos(a+t*.113*r);
    if(hypot(u-bathAxis,s-260)>age*66)continue;
    const y=-2.42+.13*sin(r*t+a),phase=a+sin(r*t*.15)*.28;
    const pt=(b,d,h=0)=>at(u+w*d*cos(b),y+h,s+w*d*sin(b));
    const n=kind===5?5:kind===1?3:1;
    for(let i=0;i<n;i++){
       const b=phase+2*PI*i/n;
       tri(pt(b,kind===2?3.14:1.7,.1),pt(b+1.66,.81),pt(b-1.62,.81),kind===5?'#f2edd7':hue,11)
    }
    if(kind===5)tri(pt(0,.54,.21),pt(2,.52,.21),pt(4,.52,.21),'#c9a148',11)
 }
 if(boat>=0){
    const f=Math.max(0,Math.min(1,boat/12)),q=f*f*(3-2*f);
    foldedNote(m,at(bathAxis-9+26*q+6*sin(PI*q),-2.4,194+144*q),t,1.13,hue,.11+q*.86,true)
 }
}

;
// 原作的事件位置，坐标按当前三维场景的路牌、门、桥和角色对齐。
// [标识，地点，触发中心 x/z，范围，导航终点 x/z，面向，目的地，方式，行路说明]
function localRoads(id){
 const paths={
  // Map002 EV017 → 公共事件 121，马车落在 Map045 南端。
  // Map002 EV005 → 006, EV013 → 008, EV026 → 009, EV014 → 012.
  HALL:[
    ['academy','东南马车站',1024,626,85,1051,681,.44,['FARM'],'车','学院马车'],
    ['clinic','医务室门前',304,207,48,304,240,0,['CLINIC'],'步','去探望朋友'],
    ['baths','浴场门前',432,207,49,432,243,0,['BATH'],'步','经更衣间到浴池'],
    ['dining','食堂门前',880,207,49,880,243,0,['SUPPER'],'步','跟伙伴一起吃饭'],
    ['smith','锻造间门前',1008,207,48,1008,241,0,['FORGE'],'步','去东侧炉台'],
    ['hallway','学院正门',656,204,57,656,242,0,['CORRIDOR'],'步','上石阶，进学院走廊'],
    // Map002 EV007–009 are an outing menu, not a path to Map097.
    ['out','学院南门',656,711,48,656,687,Math.PI,['OUT'],'步','外出']
  ],
  // Map045 EV019 与 EV004–006 → 050 → 049 → 052 → 059 → 097。
  FARM:[
    ['estate','庄园马车站',496,510,77,541,566,.68,['INN','HALL','TIDE'],'车','庄园马车'],
    ['pasture','南牧场出口',560,788,58,560,758,Math.PI,['INN'],'步','经磐林间道']
  ],
  // Map097 EV005、EV006、EV001、EV002。场景的东路缩短到林间小径。
  INN:[
    ['tavern','门廊东侧马车站',652,316,74,697,365,.742,['FARM','HALL'],'车','酒馆马车'],
    ['kook','林东路口',741,257,69,715,313,-.435,['EDGE'],'车','搭库克的车'],
    ['south','南边小径',443,700,65,443,648,3.13,['HALL'],'步','返回学院南门'],
    ['fork','东边岔路',910,319,67,860,320,-1.57,['FARM'],'步','经磐林间道']
  ],
  // Map101 西门 EV006/013/014 → Map104 东西两端 → Map111 东桥。
  EDGE:[
    ['west','村西门',74,272,67,104,273,1.57,['LAKE'],'步','经朝圣者之道'],
    ['village','村口马车站',176,246,39,176,278,0,['HALL'],'车','村口马车']
  ],
  // Map111 EV002/003、EV011–013。篝火边的木牌保留为全图入口。
  LAKE:[
    ['east','东岸长桥',1732,1344,77,1690,1344,-1.57,['EDGE'],'步','经朝圣者之道'],
    ['north','北岸小径',976,39,83,976,86,0,['HALL'],'步','返回学院南门']
  ]
 };
 return paths[id].map(([key,title,x,z,r,ax,az,angle,to,type,via])=>({key,title,x,z,r,ax,az,angle,to,type,via}));
}
// 不开放的中途地图只在过场中标明。到达后朝向场景内部，先让开车站和门槛。
function roadLanding(id,from,key){
 const points={
  HALL:[656,676,0,.027,'学院南门'],
  FARM:[560,727,0,.114,'南牧场'],
  INN:key==='pasture'?[895,320,1.54,.04,'东边岔路']:[705,432,1.097,.126,'酒馆马车站'],
  EDGE:key==='east'?[67,273,-Math.PI/2,-.014,'村西门']:[336,213,-2.47,-.018,'杂货铺前'],
  LAKE:key==='west'?[1704,1344,Math.PI/2,-.046,'东岸长桥']:[688,1264,Math.PI,-.079,'篝火旁']
 };
 return points[id]
}

;
function localPassage(venue,stops,markup,noise){
 const lake=venue==='LAKE',edge=venue==='EDGE',farm=edge||lake||venue==='FARM',extra=edge||lake||venue==='INN',inn=venue==='INN',school=venue==='HALL',q=new URLSearchParams(location.hash.slice(1));
 const tray=document.createElement('div');tray.id='trip';const root=tray.attachShadow({mode:'open'});root.innerHTML=markup;document.body.append(tray);
 if(window!==parent&&q.has('shell'))addEventListener('message',e=>{
   if(e.source!==parent||e.data?.star!=='loom-v1'||e.data.type!=='edges')return;
   const edges=e.data.edges;
   if(!Array.isArray(edges)||edges.length!==4||!edges.every(Number.isFinite))return;
   for(const [i,k]of ['top','right','bottom','left'].entries())document.documentElement.style.setProperty('--outer-'+k,Math.min(162,Math.max(0,edges[i]))+'px')
 });
 const find=k=>root.getElementById(k),trigger=find('map'),modal=find('road'),hint=find('hover'),curtain=find('pass');
 const slow=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const kSound='elias.panorama.sound.v1',all=Object.keys(stops),station=stops[venue];
 let escort=false,previous=null,opening=false,expanded=false,leaving=false,waitFor=0,origin,again,voice=false;
 let pendingAudio=false,pref=true,prefGiven=false;
 function getPref(){
   try{const s=localStorage.getItem(kSound);if(s==='0'||s==='1'){pref=s==='1';prefGiven=true}}catch{}
   if(q.has('music')){pref=q.get('music')==='1';prefGiven=true;save(pref)}
 }
 function save(on){pref=on;prefGiven=true;try{localStorage.setItem(kSound,on?'1':'0')}catch{}}
 getPref();
 const hasAudio=()=>farm||extra?band.on:school?(audioOn||pref&&!prefGiven||pendingAudio&&pref):pref;
 function hidden(){
   if(extra&&(tales.busy||document.body.classList.contains('hiddenUI')||!$('help').hidden||document.body.classList.contains('entering')))return true;
   return school?!!visiting||uiHidden||!$('book').hidden||!$('help').hidden:farm?inRoom()||document.body.classList.contains('hiddenUI')||!$('help').hidden:false
 }
 function syncMap(){
  tray.classList.toggle('quiet',document.body.classList.contains('quiet'));
  const disabled=hidden();trigger.hidden=!loaded||opening||expanded||leaving||disabled;
  find('trail').hidden=trigger.hidden||street.disabled;
  if(disabled||trigger.hidden)hint.hidden=true
 }
 function position(){
  if(lake)return project(772,22,1311);
  if(inn)return move(652,25,316);
  if(edge)return project(176,26,252);
  return farm?project(496,28,510):project(1024,25,626)
 }
 function board(x,y){
   if(street.active||!loaded||hidden()||expanded||opening||leaving||!W||!H)return false;
   let [a,b]=position(),u=S*innerWidth/W,v=S*innerHeight/H;
   if(inn&&Math.hypot(x-a*innerWidth/W,y-b*innerHeight/H)>13*u&&innUI.find(x,y))return false;
   let pad=matchMedia('(pointer:coarse)').matches?10:4;
   let w=inn?27:farm?29:33,h=farm?27:23;
   return Math.abs(x-a*innerWidth/W)<=u*(w*abs(cy)+10*abs(sy))+pad&&Math.abs(y-b*innerHeight/H)<=v*(h*cp+(11+w*abs(sy))*sp)+pad
 }
 function hover(e){
   if(farm||e.buttons||e.pointerType!=='mouse'||!board(e.clientX,e.clientY)){
    if(!hint.hidden){hint.hidden=true;V.style.removeProperty('cursor');if(school)stage.style.removeProperty('cursor')}return
   }
   hint.style.left=Math.min(innerWidth-102,e.clientX+14)+'px';hint.style.top=Math.max(4,e.clientY-37)+'px';hint.hidden=false;
   V.style.cursor='pointer';if(school)stage.style.cursor='pointer'
 }
 function resetMap(){
   clearTimeout(waitFor);escort=false;opening=false;expanded=false;leaving=false;
   document.body.classList.remove('travelling');curtain.classList.remove('go');curtain.hidden=true;modal.hidden=true;
   if(previous){
     Object.assign(to,previous);if(slow)Object.assign(cur,to);previous=null;needs=true;
     if(school){orbiting=again;sync()}
     if(farm){orbit=again;sync()}
     if(!street.active&&!inn&&origin>=0&&selected<0){
       if(farm)select(origin,false);else selectPerson(origin,false)
     }
   }
   last=performance.now();syncMap();wake()
 }
 function close(){
   if(leaving)return;
   resetMap();if(trigger.hidden===false){trigger.focus({preventScroll:true});trigger.blur()}
 }
 function present(){
   if(!opening||leaving)return;
   opening=false;expanded=true;modal.hidden=false;requestAnimationFrame(()=>{mapStops.scrollTop=0;atlasBounds()});find('leave').focus({preventScroll:true});
   find('leave').blur();syncMap()
 }
 function show(push=false){
  if(street.active)street.hidePanel?.();
  if(expanded||opening||leaving||!loaded||hidden())return false;
  pinMap();
  if(extra)tales.hidePop();
  previous={...to};origin=inn?-1:selected;again=inn?false:farm?orbit:orbiting;
  opening=true;hint.hidden=true;V.style.removeProperty('cursor');document.body.classList.add('travelling');
  if(farm&&!street.active){stopFollow();orbit=false;clearHover();$('help').hidden=true;$('notice').hidden=true}
  if(school&&!street.active){stage.style.removeProperty('cursor');stopFollow();orbiting=false;clearHover();dismissIntro();closeBook();$('help').hidden=true}
  if(push&&!slow){
    if(inn){
      Object.assign(to,{yaw:.27+2*PI*Math.round((cur.yaw-.27)/(2*PI)),pitch:.58,zoom:1.6,focus:.5,f:1,road:1})
    }else{
      let [x,y,z]=lake?[772,22,1311]:edge?[176,26,252]:farm?[496,27,510]:[1024,25,626];
      Object.assign(to,{x,y,z,yaw:nearYaw(farm?-.19:.145),pitch:.596,focus:.5,f:1,zoom:Math.min(3.15,Math.max(1.61,Math.min(W/233,H/277)/sizeFor(W,H,1)))})
    }
  }
  changed();syncMap();if(push&&!slow)waitFor=setTimeout(present,640);else present();return true
 }
 function pick(x,y){if(board(x,y))return show(true);return false}
 function travel(target,scenic=false,entry=null,extraTrail=null,detail=''){
   if(!expanded||leaving||!stops[target]||target===venue)return;
   leaving=true;let next=stops[target],on=hasAudio(),u=new URL(next.file,location.href);
   const qs=new URLSearchParams({from:venue,music:on?'1':'0',sky:wet?'1':'0',time:String(street.worldHour)});
   if(street.active||target==='LAKE')qs.set('eye','1');
   if(entry)qs.set('entry',entry.key);
   else if(!scenic&&street.active&&edge&&target==='LAKE')qs.set('entry','ghost');
   else if(!scenic&&street.active&&inn&&target==='EDGE')qs.set('entry','kook');
   if(lake)qs.set('lotus',lakeWorld.serial());else if(q.has('lotus'))qs.set('lotus',q.get('lotus'));
   if(target==='LAKE'&&!entry){qs.set('returnTime',qs.get('time'));qs.set('time','2')}
   if(lake&&!entry&&q.has('returnTime')&&lightStage===2)qs.set('time',q.get('returnTime'));
   if(venue==='FARM'){
    qs.set('tea',farmState.tea||'');qs.set('cup',farmState.cup||'');qs.set('reply',farmState.reply?'1':'0');qs.set('visits',String(farmState.teaGiven||0));qs.set('pose',['nap','rest'].includes(farmState.pose)?farmState.pose:'')
   }else for(let k of ['tea','cup','reply','visits','pose'])if(q.has(k))qs.set(k,q.get(k));
   if(extra){
    qs.set('mix',band.levels.join('-'));if(band.only&&wet)qs.set('solo','1');qs.set('walk',tales.serialize())
   }else{
      for(let k of ['walk','solo'])if(q.has(k))qs.set(k,q.get(k));
      qs.set('mix',street.mixState.levels.join('-'))
   }
   if(scenic){qs.set('eye','1');qs.set('nightwalk','1');qs.set('time',target==='EDGE'?'1':'2');qs.set('sky',target==='INN'?'1':'0');qs.delete('solo')}
   if(escort&&target==='EDGE')qs.set('with','kook');
   if(q.has('shell'))qs.set('shell','1');
   if(extraTrail){qs.set('eye','1');if(extraTrail==='skyink'){qs.set('spark',detail||'paint');qs.set('time',2);qs.set('sky',0)}else if(extraTrail==='mail'){qs.set('letter',detail||'1');qs.set('time','2');qs.set('sky','0')}else if(extraTrail==='finale'){qs.set('finale','1');qs.set('time','2')}else qs.set('trail',extraTrail);if(!q.has('time')&&!street.active)qs.set('time','2')}
   if(extraTrail==='BATH'&&detail)qs.set('visitor',detail);
   if(street?.party)qs.set('pals',street.party.join(','));
   if(street.atDawn)qs.set('morning','1');
   if(detail?.meet){qs.set('meet',detail.meet);qs.set('time',detail.time);qs.set('sky',detail.rain);qs.set('eye','1')}
   u.hash=qs.toString();
   curtain.firstElementChild.textContent=(entry?.via.startsWith('经')?entry.via+'　·　':'')+'前往'+(WALKWAYS[extraTrail]?.title||next.name);curtain.hidden=false;requestAnimationFrame(()=>curtain.classList.add('go'));
   if(on&&!scenic&&entry?.type!=='步'&&!(extra&&band.only)){
    try{voice=new Audio(noise);voice.volume=Math.min(.55,street.mixState.levels[1]*.0036);voice.play().catch(()=>{})}catch{}
   }
   const ms=slow?50:entry?.type==='步'?625:805,start=performance.now();
   function fade(t){
     if(!leaving)return;
     let k=Math.max(0,1-(t-start)/ms);
     if(farm||extra)band.duck(k);
     if(school&&audioOn){$('bgm').volume=.35*k;$('shower').volume=rain*.2*k}
     if(k>.002)requestAnimationFrame(fade)
   }
   requestAnimationFrame(fade);setTimeout(()=>{if(!leaving)return;if(scenic&&street.onTour)location.replace(u.href);else location.assign(u.href)},ms);
   waitFor=setTimeout(()=>{if(!document.hidden&&leaving){resetMap();if(farm||extra)band.duck(1);if(school)adjustAudio()}},8500)
 }
 function ready(){
   if(!loaded)return
   if(q.has('sky'))wet=q.get('sky')==='1';
   if(!inn&&q.has('time')){lightStage=Math.max(0,Math.min(2,Math.round(Number(q.get('time'))||0)));night=+(lightStage===2);dusk=+(lightStage===1)}
   if(q.has('sky'))rain=Number(wet);
   if(school){
     audioOn=pref;sync();
     const btn=$('sound');btn.addEventListener('click',()=>queueMicrotask(()=>{save(audioOn);walkMusic.update(true,true)}))
   }
   walkMusic.start();
   if(venue==='FARM'){
    const flavor=s=>['蜜饯果茶','清香果茶'].includes(s)?s:'';
    if(q.has('tea')||q.has('cup')){
      farmState.tea=flavor(q.get('tea'));farmState.cup=flavor(q.get('cup'));farmState.reply=q.get('reply')==='1';farmState.teaGiven=Math.max(0,Math.min(10000,Number(q.get('visits'))||Number(!!farmState.cup)))
    }
    if(['nap','rest'].includes(q.get('pose'))){gesture(q.get('pose'),-1);folk[0].y=LOW+12;folk[0].z=676}
    if(q.get('focus')==='farmer')select(0);if(q.get('focus')==='host')select(1);if(q.get('focus')==='pig')pokePig()
   }
   if(extra){band.weather(rain);band.listen()}
   if(q.has('sky')||q.has('time')||q.has('tea')||q.has('pose')){sync();if(farm)dayLabel();draw();needs=true}
   syncMap();street.ready();
   if(q.get('eye')!=='1'&&!q.has('trail')&&window!==parent&&q.has('shell'))parent.postMessage({star:'loom-v1',type:'sleep'},'*');
   if(q.get('eye')==='1'||q.has('from')&&Object.hasOwn(stops,q.get('from'))){
    curtain.firstElementChild.textContent=WALKWAYS[q.get('trail')]?.title||station.name;curtain.hidden=false;curtain.classList.add('go');
    let end=performance.now()+5100;
    function fadeIn(){
      if(leaving)return;
      if(q.get('eye')==='1'&&!street.active&&!street.disabled&&performance.now()<end){requestAnimationFrame(fadeIn);return}
      document.documentElement.classList.remove('onRoad');curtain.classList.remove('go');setTimeout(()=>{if(!leaving)curtain.hidden=true},slow?0:470)
    }
    requestAnimationFrame(()=>requestAnimationFrame(fadeIn))
   }
 }
 function keys(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||street.inDialog)return;
  if(expanded||opening||leaving){
    e.stopImmediatePropagation();
    if(e.code==='Escape'||e.code==='KeyG'){e.preventDefault();close()}
    else if(e.code==='Tab'||e.code.startsWith('Arrow')){
     e.preventDefault();let tabs=[find('leave'),find('evening'),...(flipMap.hidden?[]:[flipMap]),...root.querySelectorAll('#routeList button:not(:disabled)')],i=tabs.indexOf(root.activeElement);
     tabs[(i+(e.shiftKey||e.code==='ArrowLeft'||e.code==='ArrowUp'?-1:1)+tabs.length)%tabs.length].focus()
    }
  }else if(loaded&&e.code==='KeyG'&&!hidden()&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){
    e.preventDefault();e.stopImmediatePropagation();show()
  }
 }
 const routes=localRoads(venue);
  // Draw the school as one neighbourhood. Side trips still return to their trailheads.
 const mapStops=find('routeList'),campus=find('academyPlaces'),rooms=find('insidePlaces'),lands=find('furtherPlaces'),lanes=find('alltrails');
 const legends={
   HALL:'训练场',FARM:'欧卡涅的庄园',INN:'林间酒馆',EDGE:'边境村落',LAKE:'木莲湖',
   BATH:'浴场',SUPPER:'食堂',ROOM:'自室',CLINIC:'医务室',CORRIDOR:'学院走廊',FORGE:'锻造间',PARLOR:'会客室',CRAFT:'生产间',DRILL:'强化训练间',GARDEN:'学院农场'
 };
 const details={HALL:'广场 · 全员名册',FARM:'石阶与牧场',INN:'炉火与热茶',EDGE:'村巷与集市',LAKE:'莲灯 · 画烟花',SUPPER:'广场东侧 · 木桌',BATH:'广场西侧 · 更衣间',ROOM:'走廊尽头上楼',CLINIC:'广场西侧 · 病房',CORRIDOR:'广场正门',FORGE:'广场东侧 · 炉台',PARLOR:'东廊尽头',GARDEN:'西廊尽头 · 菜圃',DRILL:'东廊南侧楼梯',CRAFT:'西廊南侧楼梯'};
 const connections={
   MIST:'从泉水营地出发',TIDE:'沿海拾贝',BROOK:'磐林间道的岔路',PINES:'庄园 ↔ 酒馆',VOW:'村落 ↔ 木莲湖',
   COURT:'独立漫步 · 灯市',ASTRA:'独立观景 · 望星'
 };
 function viewTile(key,title,caption,src,kind){
   const b=document.createElement('button');b.type='button';b.className='wayTile '+kind;
   b.setAttribute('aria-label','前往'+title+'，'+caption);
   b.innerHTML='<span class="vista"><img alt="" draggable="false"></span><span class="placeLabel"><strong>'+title+'</strong><small>'+caption+'</small></span><em></em>';
   showMapPreview(b,src);return b
 }
 for(const key of ['HALL','FARM','INN','EDGE','LAKE']){
    let t=stops[key],here=key===venue,b=viewTile(key,legends[key],details[key],t.picture,'station');
    b.dataset.stop=key;if(key==='HALL')b.querySelector('strong').textContent='训练广场';
    b.onclick=()=>{if(here){close();if(street.active)street.jump(0,true);else street.enter(0)}else travel(key)};
    (key==='HALL'?campus:lands).append(b)
 }
 for(const key of ['CORRIDOR','ROOM','CLINIC','BATH','SUPPER','FORGE','GARDEN','CRAFT','DRILL','PARLOR','MIST','TIDE','BROOK','COURT','PINES','VOW','ASTRA']){
   if(!WALKWAYS[key])continue;
   const g=WALKWAYS[key],b=viewTile(key,legends[key]||g.title,g.room?details[key]:connections[key],THUMBS[key],g.room?'annex':'trailTile');
   b.dataset.lane=key;b.onclick=()=>{
    if(leaving)return;
    if(g.ends.some(e=>e[0]===venue)){
      close();const start=()=>street.launchWay(key);
      if(street.active)start();else street.enter(0,start);
    }else travel(g.ends[0][0],false,null,key)
   };
   (g.room?rooms:g.dawn?find('getaways'):lanes).append(b)
 }
 find('mapHead').insertBefore(find('evening'),find('leave'));
 const flipMap=find('turnAtlas');
 const atlasBounds=()=>{
    const delta=mapStops.scrollHeight-mapStops.clientHeight;
    if(mapStops.clientHeight<5)return;
    if(flipMap.hidden!==(delta<6))flipMap.hidden=delta<6;
    if(flipMap.hidden)return;
    const back=mapStops.scrollTop>Math.min(delta*.75,find('country').offsetTop-54);
    if(flipMap.classList.contains('turned')===back&&flipMap.hasAttribute('aria-label'))return;
    flipMap.classList.toggle('turned',back);
    flipMap.firstElementChild.textContent=back?'回到训练场':'去校外';
    flipMap.setAttribute('aria-label',back?'回到训练场分类':'查看校外地点和沿途风景')
 };
 flipMap.onclick=()=>{
   const back=flipMap.classList.contains('turned');
   mapStops.scrollTo({top:back?0:find('country').offsetTop,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 };
 // The switch can resize the header. Wait until the current observer delivery
 // finishes before touching layout. Coalesce scroll notifications into that frame.
 let atlasFrame=0;
 function updateAtlas(){
   if(!atlasFrame)atlasFrame=requestAnimationFrame(()=>{atlasFrame=0;atlasBounds()})
 }
 mapStops.addEventListener('scroll',updateAtlas,{passive:true});
 if(window.ResizeObserver){const meter=new ResizeObserver(updateAtlas);meter.observe(mapStops)}
 else addEventListener('resize',updateAtlas,{passive:true});
 function pinMap(){
   const here=street.region&&WALKWAYS[street.region];
   const pos=here?(here.room?'训练场 · '+legends[street.region]:here.title):legends[venue];
   find('rsubtitle').textContent='现在在 '+pos;
   const stamped=street.stamps;
   for(let b of mapStops.querySelectorAll('button')){
     const key=b.dataset.stop||b.dataset.lane,place=legends[key]||WALKWAYS[key].title;
     const active=here?key===street.region:key===venue,inside=here?.room&&key==='HALL';
     const note=active?'当前':inside?'回广场':stamped.includes(key)?'已留印':'';
     b.classList.toggle('current',!!active);b.classList.toggle('in',!!active);
     b.classList.toggle('visited',!!note&&!active&&!inside);
     b.setAttribute('aria-current',String(!!active));
     b.querySelector('em').textContent=note;
     b.setAttribute('aria-label',(active?'正在':'前往')+place+'，'+b.querySelector('small').textContent)
   }
   mapStops.scrollTop=0;find('scroll').scrollTop=0
 }

 trigger.onclick=()=>show(false);find('leave').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
 addEventListener('keydown',keys,true);addEventListener('pointermove',hover,{passive:true});addEventListener('blur',()=>hint.hidden=true);
 addEventListener('pagehide',()=>{if(voice)voice.pause()});
 addEventListener('pageshow',e=>{if(e.persisted){street.cancelTour();resetMap();if(farm||extra){band.duck(1);band.listen()}if(school)adjustAudio()}});
 function onward(to){
   if(!expanded&&!show())return false;
   modal.hidden=true;travel(to,true);return leaving
 }
 find('evening').onclick=()=>{
    if(leaving)return;
    if(edge){close();street.playTour()}else onward('EDGE')
 };
 function leave(k,entry){
   if(!street.active||expanded||opening||leaving||hidden())return;
   if(extra)tales.hidePop();
   expanded=true;syncMap();document.body.classList.add('travelling');
   travel(k,false,entry)
 }
 const street=makeStroll(venue,{names:stops,leave,visit:(to,lane,plan)=>{expanded=true;travel(to,false,null,lane,plan)},skyLetter:v=>{expanded=true;travel('LAKE',false,null,'skyink',v)},bathe:()=>{expanded=true;travel('HALL',false,null,'BATH')},travel:k=>{expanded=true;travel(k)},readMail:s=>travel('LAKE',false,null,'mail',s),finale:()=>travel('LAKE',false,null,'finale'),openLane:(key,who)=>key==='BATH'&&who&&venue!=='HALL'?travel('HALL',false,null,key,who):root.querySelector('[data-lane="'+key+'"]')?.click(),name:station.name,find,onward,sync:syncMap,map:outside=>{if(show()&&outside)requestAnimationFrame(()=>{mapStops.scrollTop=find('country').offsetTop;atlasBounds()})},busy:()=>expanded||opening||leaving},streetPack());
  // Synchronize with the active shell. Opaque file:// documents use a local deck.
 const walkMusic=(()=>{
   let mixer=null,shared=false,ago='',last=0,started=false;
   let awaiting=q.get('eye')==='1'||q.has('trail'),deadline=0;
   if(q.has('shell')&&window.parent!==window){
     try{mixer=parent.StarScorePlayer;shared=!!mixer}catch{}
   }
   if(!mixer)mixer=makeWalkScore();
   function update(gesture=false,force=false){
     if(!started)return;
     const loc=street.mixState;
     if(loc.dormant)return;
     if(awaiting){if(!(street.active||street.disabled)&&performance.now()<deadline)return;awaiting=false}
     const on=school?audioOn:band.on,env=school?{}:band.soundscape||{};
     let master=loc.reading||school&&visiting?0:1;
     const wetness=Math.max(0,Math.min(1,rain||0));
     let zone=venue,music=school?.317-.079*wetness:env.music??.29;
     let Rain=env.Rain??(.211*wetness),River=env.River||0,Fire=env.Fire||0;
     const [song,air]=loc.levels,lev=song/66,amb=air/76,soft=extra&&band.only;
     if(!extra){music*=lev;Rain*=amb;River*=amb;Fire*=amb}
     if(['ROOM','CLINIC','CORRIDOR','PARLOR','CRAFT','FORGE','DRILL'].includes(loc.lane)){
       zone=['ROOM','PARLOR'].includes(loc.lane)?'SUPPER':['CLINIC','DRILL','FORGE'].includes(loc.lane)?'HALL':'GLOW';
       music=.236*lev;Rain=.148*amb*wetness;River=0;Fire=loc.lane==='FORGE'?.136*amb:0
     }else if(loc.lane==='GARDEN'){
       zone='FARM';music=.224*lev;Rain=.205*wetness*amb;River=0;Fire=0
     }else if(['MIST','TIDE','BROOK'].includes(loc.lane)){
       zone=loc.lane;music=(zone==='TIDE'?.224:zone==='BROOK'?.249:.207)*lev;
       Rain=(zone==='MIST'?.285:.198)*wetness*amb;
       River=amb*(zone==='MIST'?.112:zone==='TIDE'?.266:.316);Fire=0
     }else if(loc.lane==='BATH'){
       zone='BATH';music=.249*lev;Rain=0;River=.234*amb;Fire=.045*amb
     }else if(loc.lane==='SUPPER'){
       zone='SUPPER';music=.269*lev;Rain*=.11;River=0;Fire=.378*amb
     }else if(loc.lane==='PINES'){
       zone='PINES';music=(.283-.056*wetness)*lev;
       River=(.21+.28*loc.stream)*amb;Fire=0
     }else if(loc.lane==='ASTRA'||loc.lane==='VOW'){
       zone='STAR';music=.258*lev;Fire=0;River=0
     }else if(loc.lane==='COURT'){
       zone='HARVEST';music=.258*lev;Fire=.127*amb;River=0
     }
     if(loc.playing)music*=.79;
     if(loc.menu)music*=.82;
     if(loc.only||soft){
       const stem=loc.only||'Rain';music=0;
       Rain=stem==='Rain'?Math.max(.315*amb,Rain):0;
       Fire=stem==='Fire'?Math.max(.343*amb,Fire):0;
       River=stem==='River'?Math.max(.318*amb,River):0
     }
     const soften=loc.soften??1;
     master*=.51+.49*soften;
     const state={zone,enabled:on,master,music,Rain,Fire,River,soften};
     const str=[zone,+on,master,...[music,Rain,Fire,River].map(n=>Math.round(230*n))].join('_');
     if(!force&&!gesture&&str===ago&&performance.now()-last<2900)return;
     ago=str;last=performance.now();
     try{mixer.update(window,state,STAR_TRACKS,gesture)}catch(e){if(gesture)console.warn('未能起播',e?.name)}
   }
   function start(){
      if(started)return;started=true;deadline=performance.now()+12600;update(false,true);
      const next=()=>update(true,true);
      for(let name of ['pointerdown','click','touchend','keydown'])addEventListener(name,next,{capture:true,passive:true});
      addEventListener('soundready',()=>update(false,true));
      addEventListener('pageshow',()=>update(false,true));addEventListener('pagehide',()=>{ago=''});
      addEventListener('message',e=>{if(e.source===parent&&e.data?.star==='loom-v1'&&e.data.type==='activate')update(false,true)});
      document.addEventListener('visibilitychange',()=>update(false,true));
      setInterval(()=>{if(!document.hidden)update()},154);
      window.updateWalkAudio=()=>update(false,true)
   }
   return {start,update,report:()=>mixer.report(),shared}
 })();

 const watch=new MutationObserver(syncMap);
 watch.observe(document.body,{attributes:true,attributeFilter:['class']});
 for(let n of ['status','book','help','hud','bar','dock','profiles']){
  let a=document.getElementById(n);if(a)watch.observe(a,{attributes:true,attributeFilter:['hidden']})
 }
 return{street,score:walkMusic.report,ready,pick,show,board,close,go(target,withCook=false){if(show()){escort=withCook;travel(target)}},get opened(){return expanded||street.active},get busy(){return expanded||opening||leaving}}
}

;
// 街景与原环景共用世界网格、图集和角色动画。视平线由镜头位置和仰角决定。
function footView(target,name,code,dome,extraAtlas){
 const g=target.getContext('webgl2',{alpha:false,antialias:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 if(!g)return null;
 const number=['HALL','FARM','INN','EDGE','LAKE'].indexOf(name),wood=name==='INN',lake=name==='LAKE';
 const focus=[[656,1035,440],[432,785,406],[480,846,260],[522,813,344],[880,1312,800]][number];
 const lightBudget=matchMedia('(pointer:coarse)').matches,mirror=lightBudget?.46:.56;
 const size=Math.min(g.getParameter(g.MAX_TEXTURE_SIZE),lightBudget?1536:2048),clock=new Float32Array(4),sun=new Float32Array(4),skycolor=new Float32Array(3),spot=new Float32Array(64),lit=new Float32Array(48),rd=new Float32Array(4);
 let w=0,h=0,F=null,R=null,room=null;
 function shader(t,src){
   const p=g.createShader(t);g.shaderSource(p,src);g.compileShader(p);
   if(!g.getShaderParameter(p,g.COMPILE_STATUS))throw Error('街景着色器 '+g.getShaderInfoLog(p));
   return p
 }
 const full=`#version 300 es
 out vec2 v;
 void main(){
  v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*v-1.,.998,1.);
 }`;
 const depth=`#version 300 es
 precision highp float;
 uniform highp sampler2D book;
 in vec2 uv;
 void main(){if(textureLod(book,uv,0.).a<.39)discard;}`;
 function program(vs,fs){
   const p=g.createProgram(),a=shader(g.VERTEX_SHADER,vs),b=shader(g.FRAGMENT_SHADER,fs);
   g.attachShader(p,a);g.attachShader(p,b);g.linkProgram(p);g.deleteShader(a);g.deleteShader(b);
   if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('街景程序 '+g.getProgramInfoLog(p));
   const u={p};for(let n of 'dawnTone roadGate roadState doorTop skyShift album cabin festival greeting screen book sky shade reflection viewMap irradiance rot eye lens light pass origin weather moon which fire[0] glow[0]'.split(' '))u[n.split('[')[0]]=g.getUniformLocation(p,n);
   g.useProgram(p);
   for(let [i,k]of ['book','sky','shade','reflection','viewMap','irradiance'].entries())g.uniform1i(u[k],i);
   g.uniform1i(u.which,number);g.uniform3fv(u.origin,focus);
   return u
 }
 const main=program(code.vert,code.frag),skyProg=program(full,code.sky),post=program(full,code.post),shadow=program(code.vert,depth);
 const bind=(i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)};
 function makeTex(i,level=true){
  const t=g.createTexture();bind(i,t);
  for(let d of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,d,g.CLAMP_TO_EDGE);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,level?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return t
 }
 const maps=[];
 for(let [i,source]of [atlas,dome].entries()){
  maps[i]=makeTex(i);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,source);g.generateMipmap(g.TEXTURE_2D)
 }
 const hiking=makeTex(0);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,extraAtlas);g.generateMipmap(g.TEXTURE_2D);bind(0,maps[0]);
 let lastRoad=null;
 function mesh(data){
  let o={b:g.createBuffer(),v:g.createVertexArray(),n:0};
  g.bindVertexArray(o.v);g.bindBuffer(g.ARRAY_BUFFER,o.b);
  for(let [i,count,start]of [[0,3,0],[1,2,3],[2,4,5],[3,3,9]]){g.vertexAttribPointer(i,count,g.FLOAT,false,48,start*4);g.enableVertexAttribArray(i)}
  if(data)send(o,data,g.STATIC_DRAW);g.bindVertexArray(null);return o
 }
 function send(o,a,mode=g.STREAM_DRAW){
  o.n=a.length/12;if(!o.n)return;
  g.bindBuffer(g.ARRAY_BUFFER,o.b);g.bufferData(g.ARRAY_BUFFER,a instanceof Float32Array?a:new Float32Array(a),mode)
 }
 const land=mesh(opaque),act=mesh(),ground=mesh(wood?[]:ambient),stamp=mesh(),sparks=mesh();
 const trail=mesh(),people=mesh(),foreground=mesh(),glints=mesh(),steps=mesh();
 const summerLight=new Float32Array(64),summerColor=new Float32Array(48);
 const drawObj=o=>{if(o.n){g.bindVertexArray(o.v);g.drawArrays(g.TRIANGLES,0,o.n)}};
 const fullScreen=()=>{g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3)};
 function check(){if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('当前浏览器不支持街景的离屏缓冲')}
 const shadows=makeTex(2,false),sbuf=g.createFramebuffer();
 g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,size,size,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_FUNC,g.LEQUAL);
 g.bindFramebuffer(g.FRAMEBUFFER,sbuf);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,shadows,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);check();
 g.viewport(0,0,size,size);g.useProgram(shadow.p);g.uniform1i(shadow.pass,2);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);drawObj(land);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.deleteFramebuffer(sbuf);
 function surface(i,x,y){
  let t=makeTex(i),f=g.createFramebuffer(),d=g.createRenderbuffer();
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,x,y,0,g.RGBA,g.UNSIGNED_BYTE,null);
  g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);
  g.bindRenderbuffer(g.RENDERBUFFER,d);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,x,y);
  g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,d);check();
  g.bindFramebuffer(g.FRAMEBUFFER,null);return{t,f,d,i,x,y}
 }
 function resize(x,y){
  if(x===w&&y===h)return;
  for(let k of [F,R])if(k){g.deleteTexture(k.t);g.deleteFramebuffer(k.f);g.deleteRenderbuffer(k.d)}
  target.width=w=x;target.height=h=y;rd.set([x,y,x/y,size]);
  F=surface(4,w,h);R=surface(3,Math.ceil(w*mirror),Math.ceil(h*mirror));
  g.bindFramebuffer(g.FRAMEBUFFER,R.f);g.clear(g.COLOR_BUFFER_BIT);g.bindFramebuffer(g.FRAMEBUFFER,null);g.generateMipmap(g.TEXTURE_2D)
 }
 // 预先把所有固定灯烘成小体素网格，推近窗边或转身时不会重选灯源。
 function bakeLights(){
  const X=232,Z=232,Y=30,unit=9,buffer=new Uint8Array(X*Y*Z*4);
  const sources=[...lamps];
  if(wood)sources.push([304,18,454,93,.42],[692,18,375,92,.49],[406,20,408,69,.26],[532,25,385,93,.27],[743,28,267,66,.26]);
  if(number===0)for(let x of [432,304,1008,880])sources.push([x,28,196,81,.46]);
  for(let [x,y,z,r,a,color='#ff942c']of sources){
    const px=(x+135)/unit-.5,pz=(z+135)/unit-.5,py=(y+63)/unit-.5;
    let rad=Math.max(24,r*(r<27?1.34:a>.39?2.14:1.88))/unit;
    let coef=rgb(color).map(v=>v*a*(wood?100:177));
    for(let k=Math.max(0,Math.floor(pz-rad));k<Z&&k<pz+rad;k++)
    for(let j=Math.max(0,Math.floor(py-rad));j<Y&&j<py+rad;j++)
    for(let i=Math.max(0,Math.floor(px-rad));i<X&&i<px+rad;i++){
      const q=((i-px)**2+(j-py)**2+(k-pz)**2)/(rad*rad);if(q>=1)continue;
      let p=4*(i+X*(j+k*Y)),f=(1-q)**2;
      for(let n=0;n<3;n++)buffer[p+n]=Math.min(255,Math.round(buffer[p+n]+coef[n]*f))
    }
  }
  let t=g.createTexture();g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_3D,t);
  g.texImage3D(g.TEXTURE_3D,0,g.RGBA8,X,Y,Z,0,g.RGBA,g.UNSIGNED_BYTE,buffer);
  g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MAG_FILTER,g.LINEAR);
  for(let i of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(g.TEXTURE_3D,i,g.CLAMP_TO_EDGE)
 }
 bakeLights();

 function lightRig(cam,nightfall,evening){
  spot.fill(0);lit.fill(0);
  if(!lake)return;
  let extra=lakeWorld.lights();
  let q=new Map();
  for(let [x,y,z,r,a,c='#ff922b']of [...extra]){
   let k=(x>>4)+'/'+(y>>4)+'/'+(z>>4);
   let R=Math.max(30,r*(a>.38?2.33:2.05));
   if(q.has(k)&&q.get(k).R>R)continue;
   let dx=x-cam.x,dz=z-cam.z,back=Math.max(0,dx*Math.sin(cam.yaw)+dz*Math.cos(cam.yaw));
   let score=(Math.hypot(dx,dz,y-cam.y)+back*2.7)/(1.3+R*.008+a*1.3);
   q.set(k,{x,y,z,R,a,c,score})
  }
  let l=[...q.values()].sort((a,b)=>a.score-b.score).slice(0,16);
  for(let [i,{x,y,z,R,c,a}]of l.entries()){
   spot.set([x,y,z,1/(R*R)],i*4);lit.set(rgb(c).map(v=>v*a*(wood?1.57:2.06)),3*i)
  }
 }
 function draw(cam,ambientTime,evening,nightfall,journey=null){
  const art=journey?.art,gate=art?.g,j=journey,walk=journey?.mesh;
  const d0=gate?gate.forward(cam.x,cam.z):-900,bath=gate?.key==='BATH',inside=gate?.room&&!gate.openAir&&(!gate.threshold||d0>2);
  const roadGate=gate?[gate.x,gate.z,gate.dx,gate.dz]:[0,0,0,0];
  const roadState=gate?[gate.entry?.half??gate.width,1+['PINES','VOW','SUPPER','COURT','ASTRA','BATH','MIST','TIDE','BROOK','CORRIDOR','ROOM','CLINIC','FORGE','PARLOR','DRILL','CRAFT','GARDEN'].indexOf(gate.key),d0,gate.y]:[0,0,-300,0];
  if(gate!==lastRoad){lastRoad=gate;send(trail,art?.land||[],g.STATIC_DRAW)}
  if(walk){
   send(people,walk.active);if(j.nearProps?.length)send(foreground,j.nearProps);send(steps,walk.marks);send(glints,walk.fx);
   summerLight.fill(0);summerColor.fill(0);
   for(const [i,[x,y,z,r,a,col]] of (j.lights||[]).slice(0,16).entries()){
      summerLight.set([x,y,z,1/(r*r)],i*4);
      summerColor.set(walk.rgb(col).map(v=>v*a),i*3)
   }
  }
  let c=Math.cos(cam.pitch),s=Math.sin(cam.pitch),rot=[Math.sin(cam.yaw),Math.cos(cam.yaw),s,c],f=1/Math.tan(cam.fov*.5),near=2.45,far=3350;
  let lens=[f*h/w,f,(far+near)/(far-near),2*near*far/(far-near)];
  let level=[0,1.1,0,0,-10][number],eye=[cam.x,cam.y,cam.z,cam.y>level+1?level:-48];
  if(gate&&d0>-25)eye[3]=gate.y+(gate.key==='PINES'?-12:bath?-3:0);
  const fade=gate?.dawn&&!gate.threshold?1:gate?gate.smooth(0,212,d0):0;
  let t=ambientTime,d=evening,n=nightfall,a=1-d-n,r=rain*(inside?0:1);
  if(gate&&(gate.key==='PINES'||gate.key==='COURT')){
    // Both sides see the same sky as they walk toward the tavern, even at noon.
    const station=gate.local(cam.x,cam.z)[1],f=gate.smooth(gate.L*.765,gate.L*.995,station);
    const base=wood?j.time:null,day=wood?+(base===0):a,even=wood?+(base===1):d;
    a=day*(1-f);d=even*(1-f);n=1-a-d
  }
  const shift=gate?gate.heading*fade:0;
  const baseAngle=[.42,-.49,-.49,.55,-.65][number],trailAngle=gate?({PINES:-.86,VOW:-.91,SUPPER:.42,COURT:.49,ASTRA:-.44,BATH:0,MIST:.14,TIDE:-.14,BROOK:-.38,CORRIDOR:.25,ROOM:0,CLINIC:-.3,GARDEN:.49})[gate.key]??baseAngle:baseAngle;
  const delta=trailAngle+(gate?.heading||0)-baseAngle;
  const angle=baseAngle+Math.atan2(Math.sin(delta),Math.cos(delta))*fade,alt=.29*n+.185*d+(j?.dawn?.219:.688)*a;
  sun.set([-Math.sin(angle)*Math.cos(alt),Math.sin(alt),-Math.cos(angle)*Math.cos(alt),shift-angle]);
  clock.set([t,r,d,n]);skycolor.set([a*.64+d*.872+n*.081,a*.77+d*.588+n*.198,a*.86+d*.481+n*.279]);
  for(let i=0;i<3;i++)skycolor[i]=skycolor[i]*(1-r*.37)+[.55,.615,.694][i]*r*.37*(1-.55*n);
  const shelter=wood&&loft.on;
  if(shelter&&!room)room=mesh(loft.mesh());
  const cabin=shelter?[1,loft.slide,loft.glow,+loft.lit]:bath?[0,...j.spring]:[0,0,0,0];
  lightRig(cam,n,d);send(act,dynamic);send(sparks,halo);if(!wood)send(stamp,marks);
  function set(p,i){
   g.useProgram(p.p);g.uniform2f(p.dawnTone,+(!!j?.dawn),j?.lightning||0);g.uniform1f(p.doorTop,(gate?.y||0)+(gate?.entry?.height||0));g.uniform4fv(p.roadGate,roadGate);g.uniform4fv(p.roadState,roadState);g.uniform1f(p.skyShift,shift);g.uniform1i(p.album,0);g.uniform4fv(p.cabin,cabin);g.uniform1i(p.pass,i);g.uniform1f(p.festival,j?.showtime??(lake?lakeWorld.event:100));g.uniform1i(p.greeting,lake&&lakeWorld.greeting||j?.curtain?1:0);g.uniform4fv(p.light,clock);g.uniform4fv(p.lens,lens);g.uniform4fv(p.rot,rot);
   g.uniform4fv(p.moon,sun);g.uniform4fv(p.eye,eye);g.uniform3fv(p.weather,skycolor);g.uniform4fv(p.screen,rd)
  }
  function render(o,i){
    bind(o.i,null);
    g.bindFramebuffer(g.FRAMEBUFFER,o.f);g.viewport(0,0,o.x,o.y);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    g.disable(g.DEPTH_TEST);set(skyProg,i);fullScreen();
    g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);set(main,i);
    g.uniform4fv(main.fire,spot);g.uniform3fv(main.glow,lit);
    const baseVisible=!gate||!gate.vistaOnly&&(gate.threshold?(d0<49||Math.cos(cam.yaw)<.48):!gate.dawn&&d0<345);
    if(baseVisible){drawObj(shelter?room:land);drawObj(act)}
    const second=on=>{
      bind(0,on?hiking:maps[0]);g.uniform1i(main.album,on?1:0);
      g.uniform4fv(main.fire,on?summerLight:spot);g.uniform3fv(main.glow,on?summerColor:lit)
    };
    if(walk){
     second(true);drawObj(trail);drawObj(people);
     if(j.nearProps?.length){
       g.uniform4f(main.roadState,0,0,0,0);
       drawObj(foreground);
       g.uniform4fv(main.roadState,roadState)
     }
     g.enable(g.BLEND);g.depthMask(false);
     if(!i){g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);drawObj(steps)}
     g.blendFunc(g.SRC_ALPHA,g.ONE);drawObj(glints);second(false)
    }
    g.enable(g.BLEND);g.depthMask(false);
    if(!i&&baseVisible){g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);drawObj(ground);drawObj(stamp)}
    if(baseVisible){g.blendFunc(g.SRC_ALPHA,g.ONE);drawObj(sparks)}
    g.disable(g.BLEND);g.depthMask(true);
    g.bindFramebuffer(g.FRAMEBUFFER,null);bind(o.i,o.t);g.generateMipmap(g.TEXTURE_2D);
  }
  if(bath&&d0>6||!shelter&&!inside&&(r>.001||((lake||number===1)&&d0<342)||gate?.key==='PINES'||gate?.dawn))render(R,1);
  render(F,0);g.viewport(0,0,w,h);g.disable(g.DEPTH_TEST);set(post,0);fullScreen()
 }
 return{draw,resize,photoStrip(pic){
   bind(0,hiking);g.texSubImage2D(g.TEXTURE_2D,0,1308,2200,g.RGBA,g.UNSIGNED_BYTE,pic);
   g.generateMipmap(g.TEXTURE_2D);bind(0,maps[0])
  },refresh(){bind(0,maps[0]);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,atlas);g.generateMipmap(g.TEXTURE_2D)},alive:()=>!g.isContextLost(),error:()=>g.getError()}
}

;
// 没有 WebGL2 的设备保留同一条实景路线。逐三角形做近面裁剪、透视校正纹理和深度测试。
function softFoot(canvas,id,sky,wayBook){
 const ctx=canvas.getContext('2d',{alpha:false}),wood=id==='INN',lake=id==='LAKE';
 let taw=atlas.width,tah=atlas.height;
 let book=new Uint8Array(atlas.getContext('2d').getImageData(0,0,taw,tah).data.buffer);
 const oldBook=[taw,tah,book],dummy=document.createElement('canvas');dummy.width=wayBook.width;dummy.height=wayBook.height;
 dummy.getContext('2d').drawImage(wayBook,0,0);
 const more=[dummy.width,dummy.height,dummy.getContext('2d').getImageData(0,0,dummy.width,dummy.height).data];
 dummy.width=dummy.height=1;let extension=false,gate=null;
 let area=0,depthIn=0,portalX=0,portalZ=0,gateDX=0,gateDZ=0,clearance=0,facet=false,atBath=false,springColor=0;
 const saltPalette=[[80,126,152],[172,123,127],[107,166,144],[186,160,109],[145,127,175],[201,184,139]];
 const tmp=document.createElement('canvas');tmp.width=1088;tmp.height=2176;
 let g=tmp.getContext('2d',{willReadFrequently:true});g.drawImage(sky,0,0);
 const horizon=g.getImageData(0,0,1088,2176).data;
 const {min,max,hypot,exp,sin,cos,abs,ceil,floor,round,sqrt,PI}=Math;
 const v=new Float64Array(45),near=new Float64Array(45);
 let W=0,H=0,img,mirror,color,depth,skyRow,silk,hem,glint,at,xs,xc,ys,yc,focus,back,tw,nt,red,green,blue,silver,base,fx;
 let vb=0,alpha=1,scaleR=1,scaleG=1,scaleB=1,bag=0,cx=0,cy=0,cz=0,Z=1;
 const mapW=242,mapH=246,illum=new Float32Array(mapW*mapH);
 for(let [x,y,z,r,a]of lamps){
   const radius=r*2;
   for(let i=max(0,floor((x-radius)/8));i<mapW&&i*8<x+radius;i++)
    for(let j=max(0,floor((z-radius)/8));j<mapH&&j*8<z+radius;j++){
     let q=max(0,1-((i*8-x)**2+(j*8-z)**2)/radius**2);
     illum[i+mapW*j]+=a*q*q
    }
 }
 function resize(x,y){
   if(W===x&&H===y)return;
   W=canvas.width=x;H=canvas.height=y;
   img=ctx.createImageData(W,H);depth=new Float32Array(W*H);mirror=new Uint8ClampedArray(img.data.length);
   skyRow=new Float32Array(W);
   if(lake){silk=new Float32Array(W);hem=new Float32Array(W);glint=new Float32Array(W)}
 }
 // 流星在深度测试之前投进天幕，让屋顶、树冠与湖水接住它们。
 function showers(age,reflect,center){
   const tau=PI*2/3,dir=reflect?-1:1,k=floor(age/.697);
   for(let j=max(0,k-2);j<=min(18,k);j++){
     const t=age-.697*j,light=min(1,t/.212,(1.44-t)/.7);
     if(light<=0)continue;
     const dx=.485+.051*sin(2.72*j),dy=.22+.093*cos(3.42*j);
     const az=center+(j?.434*sin(5.032*j):-.135)-dx*(t-.54);
     const lat=(j?.542+.125*sin(j*43.8):.444)-dy*(t-.54);
     const len=min(.398,t*.75),steps=ceil(len*focus*2.3);
     for(let m=-1;m<=1;m++){
       const base=at.yaw-az-m*tau;
       if(cos(base)<-.14)continue;
       for(let i=0;i<=steps;i++){
         const u=i/max(1,steps),v=base-dx*len*u,y=dir*(lat+dy*len*u);
         if(abs(y)>=1)break;
         let z=sqrt(1-y*y),f=cos(v)*z,d=f*yc+y*ys;if(d<.25)continue;
         const x=W*.5+sin(v)*z*focus/d,h=H*.5-(y*yc-f*ys)*focus/d;
         if(x<0||x>=W-1||h<0||h>=H-1)continue;
         const glow=light*(1-u)**2*(i===0?274:59),start=i===0?-4:0,stop=i===0?5:1;
         for(let sy=start;sy<=stop;sy++)for(let sx=start;sx<=stop;sx++){
           let ix=floor(x)+sx,iy=floor(h)+sy;
           if(ix<0||ix>=W||iy<0||iy>=H)continue;
           let r=(ix-x)**2+(iy-h)**2,q=glow*(i?max(0,1-r):1/(1+1.41*r)),b=4*(iy*W+ix);
           color[b]+=q*(j%3?.762:1);color[b+1]+=q*.91;color[b+2]+=q*(j%3?1.16:.79)
         }
       }
     }
   }
 }
 function dome(reflect){
  const age=lake?lakeWorld.event:100,opening=lake&&lakeWorld.greeting,show=opening||age>0&&age<31&&nt>.3;
  const fade=opening?.87:show?max(0,min(1,(age-.2)*.26,(31-age)/16)):0;
  const day=1-tw-nt,cloud=rain>.66&&fade<.18?3:nt>.51?2:tw>.48?1:0;
  const angle=({INN:-.49,HALL:.42,FARM:-.49,EDGE:.55,LAKE:-.65})[id],alt=.29*nt+.185*tw+.688*day;
  let ma=at.yaw-angle,p=sin(ma),q=cos(ma),ty=sin(alt)*(reflect?-1:1),tz=cos(alt)*q,tz1=tz*yc+ty*ys;
  let mx=W*.5+p*cos(alt)*focus/tz1,my=H*.5-(ty*yc-tz*ys)*focus/tz1,f=focus*.047;
  for(let x=0;x<W;x++){
    const a=at.yaw-Math.atan((x-W/2)/focus);
    skyRow[x]=floor(543*(1-abs((((a*.63661977+.45)%2)+2)%2-1)));
    if(fade>0){
     const u=a-angle+.016*age,v=u+.137*sin(4*u+.141*age)+.054*sin(9*u-age*.262);
     hem[x]=.292+.11*sin(u*3-.73)+.048*sin(12*v+.212*age)+.012*sin(19*v-age*.31);
     silk[x]=fade*(.54+.19*sin(5*u-.3*age)+.096*sin(v*108+age*.026)+.081*cos(v*281+age*.1));
     glint[x]=.4+.44*sin(v*9+.07*age);
    }
  }
  for(let y=0,k=0;y<H;y++){
   let u=(H*.5-y)/focus,ry=(ys+yc*u)/sqrt(1+u*u)*(reflect?-1:1);
   let high=ry>.121,yy=high?.79-.85*ry:.581-1.43*ry;
   const dawnT=max(0,min(1,(ry-.074)/.094)),band=dawnT*dawnT*(3-2*dawnT),edge=band>.0001&&band<.9999;
   const nearRow=edge?1088*(544*cloud+floor((.581-1.43*ry)*543)):0;
   const farRow=edge?1088*(544*cloud+floor((.79-.85*ry)*543))+544:0;
   let off=1088*(544*cloud+min(543,max(0,floor(yy*543))))+(high?544:0);
   let ar=0,ag=0,ab=0,fac=1;
   if(nt>.5&&cloud!==3){ar=high?6:9;ag=high?17:23;ab=high?34:41;fac=.87}
   if(cloud===3)fac=1-.73*nt-.18*tw;
   for(let x=0;x<W;x++,k+=4){
     let i=(off+skyRow[x])*4;
     let hit=0;
     if(tz1>.37&&cloud!==3){
       let d=((x-mx)**2+(y-my)**2)/(f*f);
       hit=d<1?1.07:.44/(d*.26+1)
     }
     if(edge){
       let a=(nearRow+skyRow[x])*4,b=(farRow+skyRow[x])*4;
       color[k]=ar+(horizon[a]*(1-band)+horizon[b]*band)*fac+hit*(243-nt*26);
       color[k+1]=ag+(horizon[a+1]*(1-band)+horizon[b+1]*band)*fac+hit*229;
       color[k+2]=ab+(horizon[a+2]*(1-band)+horizon[b+2]*band)*fac+hit*(161+nt*78)
     }else{
       color[k]=ar+horizon[i]*fac+hit*(243-nt*26);
       color[k+1]=ag+horizon[i+1]*fac+hit*229;
       color[k+2]=ab+horizon[i+2]*fac+hit*(161+nt*78)
     }
     if(fade>0&&ry>.114&&ry<.95){
       const z=ry-hem[x];
       let c=max(0,min(1,(z+.033)*27,(ry-.114)*7))*max(0,1-1.78*max(0,z))**3;
       let l=max(0,1-abs(z)*29)*.41,teal=max(0,1-max(0,z)*4.5),a=(c+l)*silk[x];
       color[k]+=a*(49-teal*33);color[k+1]+=a*(39+teal*132);color[k+2]+=a*(148+22*glint[x])
     }
   }
  }
  if(show&&(opening||age<14))showers(age%22,reflect,angle)
 }
 function triangle(a,b,c){
  const X=near[a],Y=near[a+1],u=near[b]-X,v=near[b+1]-Y,r=near[c]-X,s=near[c+1]-Y;
  const l=max(0,ceil(X+min(0,u,r))),h=min(W-1,floor(X+max(0,u,r))),top=max(0,ceil(Y+min(0,v,s))),end=min(H-1,floor(Y+max(0,v,s)));
  if(l>h||top>end)return;
  const det=u*s-r*v;if(abs(det)<.009)return;
  const du=s/det,dv=-v/det,dy=-r/det,dz=u/det;
  const f=near[a+2],df=near[b+2]-f,dg=near[c+2]-f;
  let tx=near[a+3],ty=near[a+4],dx=near[b+3]-tx,jx=near[c+3]-tx,dy1=near[b+4]-ty,jy=near[c+4]-ty;
  const portal=facet,room=!!gate?.threshold;
  const light=vb===4,print=vb===5||vb===10||vb===12,water=vb===7;
  const horizontal=vb===3||vb===14;
  const high=vb===11||vb===6||vb===13||vb===15;
  const tag=vb===2||wood&&vb===6;
  for(let y=top;y<=end;y++){
    let n=(l-X)*du+(y-Y)*dy,m=(l-X)*dv+(y-Y)*dz;
    for(let x=l,o=y*W+l;x<=h;x++,o++,n+=du,m+=dv){
      if(n<-.00001||m<-.00001||n+m>1.00001)continue;
      const z=f+n*df+m*dg;
      if(z<=depth[o])continue;
      const d=1/z,ix=((tx+dx*n+jx*m)*d)|0,iy=((ty+dy1*n+jy*m)*d)|0;
      let i=4*(ix+iy*taw),k=o*4,A=book[i+3];
      if(portal){
        const hd=(x+.5-W*.5)/focus,up=(H*.5-y-.5)/focus,v=d*(yc-up*ys);
        const wx=cx+d*xc*hd-xs*v,wz=cz-d*xs*hd-xc*v,wy=cy+d*(ys+yc*up),py=back?2*base-wy:wy;
        {
          const dx=wx-portalX,dz=wz-portalZ,dp=dx*gateDX+dz*gateDZ;
          if(!extension){
            const gap=abs(dz*gateDX-dx*gateDZ),w=room?gate.entry.half:clearance+7+max(dp,0)*.74;
            if(room&&dp>=-.03){
               const t=min(1,max(0,-depthIn/max(.01,cz-wz)));
               const y=cy+t*(py-cy)-gate.y;
               if(depthIn>-.01||abs(cx+t*(wx-cx)-portalX)<w&&y>=-.055&&y<gate.entry.height+.035)continue
            }else if(!room&&dp>=-.03&&(gap<w||dp>22&&depthIn>23))continue;
          }else{
            if(dp<-.3&&depthIn<57)continue;
            if(room&&depthIn<-.1){
              let t=-depthIn/max(.01,cz-wz);
              const y=cy+t*(py-cy)-gate.y;
              if(abs(cx+t*(wx-cx)-portalX)>gate.entry.half+.1||y<-.09||y>gate.entry.height+.09)continue
            }
          }
        }
      }
      if(light){
       let q=A*alpha;
       color[k]+=q*scaleR;color[k+1]+=q*scaleG;color[k+2]+=q*scaleB;continue
      }
      if(print){
       let q=A*alpha/255;
       for(let j=0;j<3;j++)color[k+j]=color[k+j]*(1-q)+(vb===12?book[i+j]*(extension?(j===0?scaleR:j===1?scaleG:scaleB):1):18)*q;
       continue
      }
      if(A<93)continue;
      let power=bag;
      if(horizontal){
       let h=(x-W*.5)*d/focus,z=d*(yc-(H*.5-y)/focus*ys);
       let X=(cx+xc*h-xs*z)*.125,Z=(cz-xs*h-xc*z)*.125;
       if(X>0&&Z>0&&X<mapW-1&&Z<mapH-1)power=illum[round(X)+round(Z)*mapW]*silver
      }
      let br=high||extension&&vb===16?.93:tag?(extension?.64:.32):0;
      let R=book[i]*scaleR*(red*(1-br)+br+power*.74)+power*34;
      let G=book[i+1]*scaleG*(green*(1-br)+br+power*.39)+power*17;
      let B=book[i+2]*scaleB*(blue*(1-br)+br+power*.143)+power*4;
      if(!back&&(water||rain>.1&&horizontal&&!room)){
        let p=floor(3.2*sin(y*.45+fx*1.6+sin(x*.08+fx))+.74*sin(x*.15+y*.76+fx*.5));
        let u=4*(max(0,min(H-1,y+p))*W+x),wet=water?.72:rain*.22;
        R=R*(1-wet)+mirror[u]*wet;G=G*(1-wet)+mirror[u+1]*wet;B=B*(1-wet)+mirror[u+2]*wet
      }
      if(water&&atBath){
         let shade=.291+.031*sin(x*.102+y*.243+fx*1.06)+.015*sin(x*.21-y*.26-fx*.82);
         R=R*.68+springColor[0]*shade;G=G*.63+springColor[1]*shade;B=B*.73+springColor[2]*shade
      }
      let mist=min(.76,max(0,d-120)*(.00052+rain*.00029));
      color[k]=R*(1-mist)+mist*(145-123*nt);
      color[k+1]=G*(1-mist)+mist*(171-113*nt);
      color[k+2]=B*(1-mist)+mist*(189-106*nt);depth[o]=z
    }
  }
 }
 function group(mesh){
   const close=1.23,scale=H*.5,HX=W*.5;
   for(let i=0;i<mesh.length;i+=36){
     vb=mesh[i+11];
     if(back&&(vb===3||vb===7||vb===10||vb===5||vb===12))continue;
     let actor=vb===1||vb===2||vb===6||vb===4;
     let ox=mesh[i],oy=mesh[i+1],oz=mesh[i+2],vx=ox-cx,vz=oz-cz;
     facet=false;
     if(gate&&!(extension&&(vb===2||vb===4||vb===5||vb===10||vb===15))){
       const plane=(ox-portalX)*gateDX+(oz-portalZ)*gateDZ;
       if(actor){
          if(!extension&&plane>=0){
            if(gate.threshold){
              const t=min(1,max(0,-depthIn/max(.01,cz-oz)));
              if(depthIn>-.01||abs(cx+t*(ox-cx)-portalX)<gate.entry.half)continue
            }else if(abs((oz-portalZ)*gateDX-(ox-portalX)*gateDZ)<gate.width+7+plane*.74||plane>22&&depthIn>23)continue
          }
          if(extension&&plane<0&&depthIn<57)continue
       }else{
         const p1=(mesh[i+12]-portalX)*gateDX+(mesh[i+14]-portalZ)*gateDZ,p2=(mesh[i+24]-portalX)*gateDX+(mesh[i+26]-portalZ)*gateDZ;
         if(extension){
           if(max(plane,p1,p2)<-.3&&depthIn<57)continue;
           facet=(!gate.dawn||gate.threshold)&&(depthIn<-.1&&gate.room||min(plane,p1,p2)<-.3&&depthIn<57)
         }else facet=max(plane,p1,p2)>=-.03
       }
     }
     if(actor){
       if(-(vx*xs+vz*xc)*yc+(oy-cy)*ys< -120)continue;
       if(vb===2&&vx*vx+vz*vz<(id==='HALL'?441:355))continue
     }
     let ax=xc,az=-xs;
     if(actor&&vb!==4){let f=sqrt(vx*vx+vz*vz)||.01;ax=-vz/f;az=vx/f}
     let m=0;
     for(let j=i,k=0;j<i+36;j+=12,k+=5){
       let u=mesh[j]-cx,w=mesh[j+2]-cz,h=mesh[j+1],dx=mesh[j+9],dy=mesh[j+10];
       if(actor){u+=ax*dx;w+=az*dx;h+=dy}
       if(back)h=2*base-h;
       let d=-xs*u-xc*w;
       v[k]=u*xc-w*xs;v[k+1]=(h-cy)*yc-d*ys;v[k+2]=d*yc+(h-cy)*ys+(vb===4?.72:0);
       if(v[k+2]>=close)m++;
       v[k+3]=mesh[j+3]*taw;v[k+4]=mesh[j+4]*tah
     }
     if(!m)continue;
     let count=0;
     if(m===3){
       for(let a=0;a<15;a++)near[a]=v[a];
       count=15
     }else{
       for(let a=0,b=10;a<15;b=a,a+=5){
         if((v[b+2]>=close)!==(v[a+2]>=close)){
           let z=(close-v[b+2])/(v[a+2]-v[b+2]);
           for(let k=0;k<5;k++)near[count++]=v[b+k]+(v[a+k]-v[b+k])*z
         }
         if(v[a+2]>=close)for(let k=0;k<5;k++)near[count++]=v[a+k]
       }
     }
     for(let k=0;k<count;k+=5){
       let z=1/near[k+2];
       near[k]=HX+focus*near[k]*z-.5;near[k+1]=scale-focus*near[k+1]*z-.5;near[k+2]=z;
       near[k+3]*=z;near[k+4]*=z
     }
     scaleR=mesh[i+5];scaleG=mesh[i+6];scaleB=mesh[i+7];alpha=mesh[i+8];
     bag=(illum[round(ox*.125)+mapW*round(oz*.125)]||0)*silver;
     if(wood&&loft.on&&oz>136){
       bag+=.78/(1+.0028*((ox-577)**2+(oy-85)**2+(oz-210)**2));
       if(loft.lit)bag+=.58/(1+.006*((ox-515)**2+(oy-96)**2+(oz-158)**2))
     }
     if(vb===4)alpha*=.71;
     triangle(0,5,10);if(count>=20)triangle(0,10,15)
   }
 }
 function draw(cam,t,e,n,j){gate=j?.art?.g;
  const valley=gate&&(gate.key==='PINES'||gate.key==='COURT');
  if(valley){
    const u=gate.local(cam.x,cam.z)[1],a=gate.smooth(gate.L*.765,gate.L*.995,u);
    e=(1-a)*(wood?+(j.time===1):e);
    n=a+(1-a)*(wood?+(j.time===2):n)
  }
  at=cam;tw=e;nt=n;fx=t;cx=cam.x;cy=cam.y;cz=cam.z;xs=sin(cam.yaw);xc=cos(cam.yaw);ys=sin(cam.pitch);yc=cos(cam.pitch);
  area=gate?1+['PINES','VOW','SUPPER','COURT','ASTRA','BATH','MIST','TIDE','BROOK','CORRIDOR','ROOM','CLINIC','FORGE','PARLOR','DRILL','CRAFT','GARDEN'].indexOf(gate.key):0;
  depthIn=gate?gate.forward(cx,cz):0;atBath=area===6;
  if(gate){portalX=gate.x;portalZ=gate.z;gateDX=gate.dx;gateDZ=gate.dz;clearance=gate.width}
  if(atBath){springColor=saltPalette[j.spring[0]]||saltPalette[0]}
  focus=H/(2*Math.tan(cam.fov*.5));base=atBath?-3:area===1?gate.y-12:lake?-10:0;
  const cabinLight=wood&&!valley;
  silver=cabinLight?.37:.1+.23*e+.69*n;
  red=cabinLight?.84:1.033-n*.667;green=cabinLight?.86:1-.5*n-.206*e;blue=cabinLight?.89:.953-.219*n-.309*e;
  if(rain>.2){red*=.83;green*=.94}
  if(wood&&loft.on){red=1.04;green=.918;blue=.827}
  function pass(reflect){
   color=reflect?mirror:img.data;back=reflect;
   new Uint32Array(color.buffer).fill(0xff402819);depth.fill(0);
   dome(back);
   if(!gate||!gate.vistaOnly&&(gate.threshold?(depthIn<49||Math.cos(cam.yaw)<.48):!gate.dawn&&depthIn<196)){
    group(wood&&loft.on?loft.mesh():opaque);group(dynamic);
    if(!wood&&!back){group(ambient);group(marks)}
    group(halo)
   }
   if(j?.mesh){
     [taw,tah,book]=more;extension=true;
     let keepR=red,keepG=green,keepB=blue;
     if(gate?.campus&&!gate?.openAir){red=1.-.20*n;green=.99-.25*n-.09*e;blue=.98-.27*n-.12*e;if(atBath){red-=.09;green-=.035;blue+=.05}}
     if(j.art)group(j.art.land);group(j.mesh.active);
     if(j.nearProps?.length){
       const entrance=gate;gate=null;group(j.nearProps);gate=entrance
     }
     if(!back)group(j.mesh.marks);group(j.mesh.fx);
     [taw,tah,book]=oldBook;extension=false;red=keepR;green=keepG;blue=keepB;
   }
  }
  if(gate?.key==='PINES'||gate?.key==='BATH'||!(gate?.room&&!gate.openAir&&gate.forward(cx,cz)>36)&&(lake||rain>.1||id==='FARM'))pass(true);pass(false);
  ctx.putImageData(img,0,0);
  if(rain>.03&&!(wood&&loft.on)&&!(gate?.room&&!gate.openAir&&gate.forward(cx,cz)>23)){
    ctx.strokeStyle='rgba(198,220,255,'+rain*.4+')';ctx.beginPath();
    for(let i=0;i<251;i++){
      let x=(i*215.3717)%W,y=(i*i*11.8+fx*(343+i*.37))%H;
      ctx.moveTo(x,y);ctx.lineTo(x-2,y+10)
    }ctx.stroke()
  }
 }
 return{resize,draw,error:()=>0,photoStrip(pic){const row=pic.width*4,pix=pic.getContext('2d').getImageData(0,0,pic.width,pic.height).data;for(let n=0;n<pic.height;n++)more[2].set(pix.subarray(n*row,(n+1)*row),((2200+n)*more[0]+1308)*4)}}
}

;
// 把原场景中实际存在的墙、树与栏杆投到四像素步行网格。水面和高差另算。
function footGrid(id){
 const inn=id==='INN',hall=id==='HALL',farm=id==='FARM',lake=id==='LAKE',edge=id==='EDGE';
 const [w,h]=({INN:[964,811],HALL:[1312,992],FARM:[864,848],EDGE:[1056,704],LAKE:[1760,1600]})[id];
 const cell=4,W=Math.ceil(w/cell),H=Math.ceil(h/cell),n=W*H,blocked=new Uint8Array(n),building=new Uint8Array(n);
 function stepLevel(x,z){
   if(hall)return academyRise(x,z);
   if(inn&&loft.valid(x,z))return 66.2;
   if(farm)return Math.abs(x-560)<22&&z>612&&z<684?-48*Math.max(0,Math.min(1,(z-615)/57.6)):z>south(x)?LOW:0;
   if(lake)return Math.abs(x-679)<51&&Math.abs(z-775)<47?2.2:0;
   return 0
 }
 function allowed(x,z){
   if(inn)return (x>=750&&x<=928&&z>=300&&z<341||x>207&&x<769&&z>357&&z<504||x>379&&x<615&&z>=500&&z<705||x>630&&x<768&&z>174&&z<=365||x>273&&x<336&&z>102&&z<385||x>=274&&x<698&&z>57&&z<125||x>625&&x<709&&z>120&&z<231)&&Math.hypot(x-398,z-395)>15&&Math.hypot(x-741,z-257)>15;
   if(lake)return x>14&&z>49&&x<1741&&z<1560&&landHere(x,z)&&Math.hypot(x-688,z-1321)>24&&Math.hypot(x-976,z-753)>13;
   if(hall)return x>=117&&x<=1195&&z>203&&z<689||x>622&&x<690&&z>=689&&z<712;
   if(edge){
     if(x>38&&x<=135&&z>230&&z<313)return true;
     if(x<132||x>926||z<=62||z>=637)return false;
     for(let [u,v,d,f] of homes)if(Math.abs(x-u)<d*.5+6&&z<v+8&&z>v-f-6)return false;
     return !(Math.hypot(x-720,z-153)<21||Math.hypot(x-299,z-223)<12||Math.hypot(x-593,z-208)<12||Math.hypot(x-598,z-455)<12)
   }
   if(farm){
     if(x<34||x>=841||z<north(x)+8||z>794)return false;
     if(z<494&&z>176&&x>442&&x<679||x>88&&x<159&&z>286&&z<454||x>795&&z>222&&z<292)return false;
     if(Math.abs(x-560)<17&&z>590)return true;
     return Math.abs(z-south(x))>10&&!(z>=612&&z<679&&Math.abs(x-560)<=26)
   }
   return false
 }
 for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k++)if(!allowed(i*4,j*4))blocked[k]=1;
 function rect(l,r,t,b,p=0){
   let i=Math.max(0,Math.ceil((l-p)/cell)),u=Math.min(W-1,Math.floor((r+p)/cell));
   let j=Math.max(0,Math.ceil((t-p)/cell)),v=Math.min(H-1,Math.floor((b+p)/cell));
   if(u<i||v<j)return;
   for(;j<=v;j++)building.fill(1,i+W*j,u+W*j+1)
 }
 for(let i=0;i<opaque.length;i+=36){
   let k=opaque[i+11],x=opaque[i],y=opaque[i+1],z=opaque[i+2];
   if(x<-32||z<-32||x>w+32||z>h+32)continue;
   if(k===1||k===2){
     let high=Math.max(opaque[i+10],opaque[i+22],opaque[i+34]);
     if(high>57)rect(x,x,z,z,Math.min(19,high*.155));
     else if(high>29&&inn)rect(x,x,z,z,9);
     continue
   }
   if(k!==0&&k!==11)continue;
   let x1=opaque[i+12],x2=opaque[i+24],z1=opaque[i+14],z2=opaque[i+26];
   let floor=stepLevel(x,z),y1=opaque[i+13],y2=opaque[i+25];
   if(Math.min(y,y1,y2)>=floor+43||Math.max(y,y1,y2)<floor+8.6)continue;
   let l=Math.min(x,x1,x2),r=Math.max(x,x1,x2),t=Math.min(z,z1,z2),b=Math.max(z,z1,z2);
   if(r-l>74&&b-t>74)continue;
   if(farm&&x>=540&&x<581&&z>608&&z<678&&z1>610)continue;
   rect(l,r,t,b,4.1)
 }
 for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){
   let k=i+j*W;
   if(building[k]||building[k+W]||building[k-W]||building[k-1]||building[k+1])blocked[k]=1;
 }
 // Structural faces of the risers and the old north boundary must not
 // block a climb. Map the actual staircase, including both stone sides.
 if(hall){
   const p=academyEntry.CORRIDOR;
   for(let z=p.z;z<=p.bottom+8;z+=cell){
     const d=z-p.z;
     const half=d<10?p.edge+d*1.37:p.span-6;
     for(let x=p.x-p.span-4;x<=p.x+p.span+4;x+=cell){
       const a=Math.abs(x-p.x);
       if(a<=half)blocked[x/cell+W*(z/cell)]=0;
       else if(z<p.bottom)blocked[x/cell+W*(z/cell)]=1
     }
   }
 }
 // Poles are physical obstacles. Keep a straight path to both indoor doors.
 if(hall)for(let side of [-1,1])for(let j=0;j<3;j++)for(let f of [-1,1]){
   const X=656+side*(160+64*j+(f<0&&j===1?37:0)),Z=416+f*(144-32*j);
   for(let z=Z-16;z<=Z+16;z+=4)for(let x=4*Math.round(X/4)-16;x<=X+17;x+=4)
     if((x-X)**2+(z-Z)**2<17.4**2)blocked[(x>>2)+W*(z>>2)]=1
 }
 if(farm)for(let z=584;z<691;z+=4)for(let x=548;x<=572;x+=4)blocked[x/4+W*(z/4)]=0;
 if(inn)for(let z=132;z<=264;z+=4)for(let x=456;x<=608;x+=4)if(loft.valid(x,z))blocked[(x>>2)+W*(z>>2)]=loft.walkable(x,z)?0:1;
 const point=k=>[k%W*cell,Math.floor(k/W)*cell];
 function idAt(x,z){
   if(x<4||z<4||x>w-6||z>h-6)return -1;
   return Math.round(x/cell)+W*Math.round(z/cell)
 }
 const walk=(x,z)=>{
   if(hall){
     const p=academyEntry.CORRIDOR,u=Math.abs(x-p.x);
     if(z<p.z)return false;
     if(z<p.bottom&&u<=p.span+5){
        // Edge of the landing, before the room's width takes over.
        return u<=Math.min(p.span-6,p.edge+Math.max(0,z-p.z-4)*1.97)
     }
   }
   return blocked[idAt(x,z)]===0
 };
 function nearest(x,z,extent=90){
   if(walk(x,z))return [x,z];
   for(let r=3;r<extent;r+=3){
    let n=Math.ceil(r*1.76);
    for(let i=0;i<n;i++){
     let v=i*6.2831853/n,a=x+r*Math.sin(v),b=z+r*Math.cos(v);
     if(walk(a,b))return [a,b]
    }
   }
   return null
 }
 function clear(x,z,a,b){
   let d=Math.ceil(Math.hypot(x-a,z-b)/2.7);
   for(let i=1;i<=d;i++)if(!walk(x+(a-x)*i/d,z+(b-z)*i/d))return false;
   return true
 }
 const parent=new Int32Array(n),front=new Int32Array(n);
 function path(x,z,a,b){
   const end=nearest(a,b,58);if(!end)return [];
   [a,b]=end;
   if(clear(x,z,a,b))return[end];
   let from=idAt(x,z),to=idAt(a,b);
   if(from<0||to<0)return [];
   let last=0,count=1;parent.fill(-1);parent[from]=from;front[0]=from;
   const dirs=[-1,1,-W,W,-W-1,W+1,W-1,-W+1];
   while(last<count&&parent[to]===-1){
     let c=front[last++];
     for(let d of dirs){
      let k=c+d;if(parent[k]!==-1||blocked[k])continue;
      if(Math.abs(d)!==W&&Math.abs(d)!==1&&(blocked[c+Math.sign(d)*W]||blocked[c+d-Math.sign(d)*W]))continue;
      front[count++]=k;parent[k]=c;
     }
   }
   if(parent[to]===-1)return [];
   let points=[];
   for(let k=to;k!==from;k=parent[k])points.push(point(k));
   points.reverse();points.push(end);
   const result=[];
   let ax=x,az=z;
   for(let i=0;i<points.length;){
     let j=i;
     while(j<points.length-1&&j-i<50&&clear(ax,az,...points[j+1]))j++;
     result.push(points[j]);[ax,az]=points[j];i=j+1
   }
   return result
 }
 return {stepLevel,walk,nearest,path,clear}
}

;
function makeSights(id,small){
 // 名称、落脚点、水平角、俯仰角、镜头高度和视角。竖屏会为主角向后退两步。
 const set={
 LAKE:[
  ['渡口',small?926:909,small?1320:1333,small?-.688:-.895,small?.008:-.018,36,1.07,'灯影落在船边'],
  ['长桥',684,1111,-.344,.034,36,1.09,'过桥去湖心亭'],
  ['听水台',752,1046,-.538,.01,34,1.077,'白莲相映'],
  ['湖心亭',675,772,3.115,-.024,29,1.097,'坐看两岸'],
  ['青石埠',979,688,-3.095,-.143,36,1.109,'神秘人在等谁'],
  ['西岸',529,802,1.625,.015,36,1.105,'林间藏着宝箱'],
  ['篝火',612,1370,-.865,-.118,32,1.114,'找麦穗聊聊'],
  ['湖眼',702,1416,3.004,-.076,35,1.119,'泉水涌出湖面']
 ],
 INN:[
  ['林间小径',small?483:500,small?671:616,small?.032:.079,.209,37.8,1.088,'灯下的酒馆'],
  ['门廊',437,476,.354,-.033,37,1.05,'和主厨打个招呼'],
  ['杯中酒',513,426,-.04,-.159,32,1.083,'开张那天的约定'],
  ['茶桌',602,438,.14,-.174,32,1.013,'给自己沏杯茶'],
  ['林东路口',699,343,-.437,-.069,37,1.055,'找库克坐车'],
  ['檐角',688,427,.864,.182,37,1.132,'树影与灯火'],
  ['阁楼窗边',small?521:523,small?218:191,small?-.249:-.157,small?.011:-.029,31.7,small?1.224:1.113,'听雨，翻翻旅人手记'],
  ['壁炉旁',small?515:535,small?203:202,small?-1.702:-1.744,-.128,28.8,1.116,'给炉火添一把柴']
 ],
 EDGE:[
  ['村口',199,276,-1.11,.044,37,1.109,'村长家门外'],
  ['杂货铺',320,304,.155,.011,36.5,1.103,'寻找半张旧图'],
  ['收容所',553,283,-.486,-.055,36,1.088,'和看护员聊聊'],
  ['石井',695,226,-.322,-.167,36,1.09,'听一声蛙鸣'],
  ['东街',789,277,1.361,.041,36,1.091,'村里的灯火'],
  ['树荫长凳',561,529,-.318,-.098,34,1.09,'在吉洛身边坐坐']
 ],
 FARM:[
  ['庄园门前',562,605,small?-.238:-.125,small?.058:.158,38,1.19,'门廊下的果茶'],
  ['石阶',560,592,3.08,-.296,37,1.12,'下到南边的牧场'],
  ['南牧场',424,786,.895,-.126,34,1.07,'看望农夫'],
  ['树桩旁',210,760,-.45,-.154,35,1.085,'和牛群散步'],
  ['东草甸',697,779,-.806,-.178,35,1.126,'日暮时分'],
  ['西宅',403,489,.51,.1,36,1.12,'走到庄园西边']
 ],
 HALL:[
  ['训练场南',656,650,0,.052,36,1.12,'走进人群'],
  ['东看台',1001,483,.94,.047,36,1.111,'从看台看广场'],
  ['学院门前',856,349,-.015,.104,36,1.123,'抬头看石墙'],
  ['北面',651,248,3.111,.018,37,1.127,'旗帜下的队伍'],
  ['西侧回廊',273,369,-1.125,.039,37,1.107,'沿西墙散步']
 ]};
 return set[id].map(([name,x,z,yaw,pitch,height,fov,hint])=>({name,x,z,yaw,pitch,height,fov:fov+(small?.164:0),hint}))
}

;
function makeStroll(id,ui,pack){
 const lake=id==='LAKE',inn=id==='INN',edge=id==='EDGE',farm=id==='FARM',hall=id==='HALL',story=lake||inn||edge;
 const small=()=>innerWidth/innerHeight<.79,coarse=matchMedia('(pointer:coarse)').matches,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const q=new URLSearchParams(location.hash.slice(1)),button=ui.find('trail'),zone=ui.find('map').getRootNode().host;
 const el=document.createElement('div');el.id='stroll';el.hidden=true;
 const root=el.attachShadow({mode:'open'});root.innerHTML=pack.markup;document.body.append(el);
 const sel=k=>root.getElementById(k),canvas=sel('pan'),how=sel('how'),menu=sel('list'),bearing=sel('bearing'),learn=sel('learn'),whose=sel('whose'),sky=new Image();
 const {sin,cos,atan2,exp,abs,min,max,hypot,round,tan,PI}=Math,clamp=(a,b=0,c=1)=>max(b,min(c,a)),radians=(a,b)=>atan2(sin(a-b),cos(a-b));
 let welcome=null;
 let sceneSurface=canvas,restoringView=false,viewTimer=0,lastMotion=0;
 // Preserve input ownership and all in-world state, including a visit or a boat ride.
 // A canvas that already acquired WebGL cannot switch its context to 2D.
 function canvasFallback(){
   if(sceneSurface===canvas){
     const overlay=document.createElement('canvas');
     overlay.setAttribute('aria-hidden','true');
     overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
     canvas.after(overlay);sceneSurface=overlay
   }
   const view=softFoot(sceneSurface,id,sky,bookImage);flat=true;return view
 }
 function recoverView(gpu){
   if(!restoringView)return;
   clearTimeout(viewTimer);
   try{
    let renewed=null;
    if(gpu)try{renewed=footView(canvas,id,pack.program,sky,bookImage)}catch{}
    controller=renewed||canvasFallback();
    screenW=0;photoOwner=null;rounds=quickSum=0;cap=1;
    restoringView=false;prev=lastMotion=performance.now();
    if(active&&!document.hidden&&!held){
      render(0);
      if(!staging&&!partyPanel)tell(renewed?'画面恢复了，继续走吧。':'已切换到轻量画面，继续走吧。',2600)
    }
   }catch(e){restoringView=false;controller=null;issue(e)}
 }
 let active=false,booting=false,flat=false,locked=false,controller=null,grid=null,stops=[],armed=false,glitch=false,author=0;
 let current=0,cam={x:0,y:0,z:0,yaw:0,pitch:0,fov:1.09},aim={...cam},targetHeight=37,lift=37;
 let auto=false,goal=-1,queue=[],wait=0,keys=new Set,contacts=new Map,startD=0,wander=false,joystick=[0,0],roll=0,carry=0,walkLevel=0,step=0;
 let prev=0,screenW=0,screenH=0,raf=0,quiet=0,tourTime=0,lockedOut=false,hush=0,flash=0,timer,showing=false,photoPending=false,wasSmall=small();
 let hot=null,seen=[],chosen=null,nearest=-1,gaze=0,hood=false,helpTime=0,snap=-1,emptySince=0,steering=0,weatherPulse=0,lastToast=0;
 let lastEye=0,paceMod=1,rounds=0,quickSum=0,cap=1,forced=false,quietShot=0;
 const btnClick=(key,fn)=>sel(key).addEventListener('click',e=>{if(!active)return;notice();silence();fn(e);labels();e.currentTarget.blur()});
  // 第一人称只移动行走镜头。名册、俯瞰跟随和漫步各自保留原来的位置。
 let focused=null;
 const badge=sel('companion'),visit=sel('meet'),pixelCache=new Map();
 function clearFocus(reset=true){
   if(!focused)return;
   if(reset){aim.fov=focused.fov;aim.pitch=focused.pitch;targetHeight=37}
   focused=null;badge.hidden=true;el.classList.remove('meeting');queue=[];
   if(farm&&selected>=0)stopFollow()
 }
 function person(k){
   const u=hall?cast[k]:folk[k];
   return {x:hall?u.X:u.x,z:hall?u.Z:u.z,h:hall?u.high||44:u.top||51,y:hall?0:u.y,name:u.name,
     line:hall?u.job+(u.level?'　Lv.'+u.level:''):u.subtitle,has:hall?portraits.has(u.id):k<2}
 }
 function describe(){
   if(!focused)return;
   let {name,line,has}=person(focused.k);
   sel('whoName').textContent=name;sel('whoJob').textContent=line;
   visit.hidden=!has;visit.setAttribute('aria-label','打开'+name+'的个人页');
   sel('meetLabel').textContent=focused.purpose==='gift'?'送果茶':focused.purpose==='tea'?'调果茶':'个人页';
   badge.hidden=false;el.classList.add('meeting');refreshMeet()
 }
 function facePerson(k,purpose=''){
   if(!active||!(hall||farm)||!(hall?cast[k]:folk[k]))return;
   const old=focused;
   halt();clearKeys();silence();notice();showWays(false);
   const p=person(k);
   focused={k,purpose,pitch:old?.pitch??aim.pitch,fov:old?.fov??aim.fov};
   const base=atan2(cam.x-p.x,cam.z-p.z),range=hypot(cam.x-p.x,cam.z-p.z);
   // 试几个近处的站位，避开栏杆、其他小人和台阶。保留原来接近的方向。
   let best=Infinity,end=null;
   for(let a of [0,.32,-.32,.63,-.63,.94,-.94,1.35,-1.35,1.72,-1.72,2.1,-2.1,PI]){
     for(let d of [65,54,78,46,89]){
       const x=p.x+sin(base+a)*d,z=p.z+cos(base+a)*d;
       if(!grid.walk(x,z)||abs(grid.stepLevel(x,z)-p.y)>16)continue;
       if(!grid.clear(x,z,p.x+sin(base+a)*18,p.z+cos(base+a)*18))continue;
       let score=abs(a)*21+abs(d-65)*.4+hypot(x-cam.x,z-cam.z)*.13;
       if(hall)for(let u of cast){
         if(u.n===k||abs(u.X-p.x)>115||abs(u.Z-p.z)>115)continue;
         const dx=u.X-p.x,dz=u.Z-p.z;
         const side=abs(dx*cos(base+a)-dz*sin(base+a)),front=dx*sin(base+a)+dz*cos(base+a);
         if(front>0&&front<d-18&&side<24)score+=(24-side)*5;
         if(hypot(u.X-x,u.Z-z)<15)score+=18
       }
       if(score<best){best=score;end=[x,z]}
     }
   }
   if(end&&(range>78||range<51||best<30)&&hypot(cam.x-end[0],cam.z-end[1])>5){
     const steps=grid.path(cam.x,cam.z,...end);
     let len=0,x=cam.x,z=cam.z;
     for(let [a,b]of steps){len+=hypot(x-a,z-b);x=a;z=b}
     if(len<max(194,range*1.55)||purpose){
       queue=steps;wander=false;
       if(reduced&&queue.length){[cam.x,cam.z]=queue.pop();queue=[]}
     }
   }
   if(farm&&k===0&&!farmState.pose)gesture('wave',1.6);
   describe();trackPerson();updateRoad();canvas.focus({preventScroll:true})
 }
 function trackPerson(){
   if(!focused)return;
   const p=person(focused.k),d=max(hypot(cam.x-p.x,cam.z-p.z),1);
   if(d<22&&!queue.length){
     const v=grid.nearest(p.x+48*sin(cam.yaw),p.z+48*cos(cam.yaw),20);
     if(v&&grid.clear(cam.x,cam.z,...v))queue=[v]
   }
   targetHeight=clamp(p.h*.74,29,38);
   aim.yaw=cam.yaw+radians(atan2(cam.x-p.x,cam.z-p.z),cam.yaw);
   const fraction=small()?.43:innerHeight<540?.46:.545;
   const frame=clamp(2*Math.atan(p.h/(2*d*fraction)),.57,1.34);
   aim.fov=clamp(frame+(focused.zoom||0),.49,1.43);
   aim.pitch=atan2(p.y+p.h*.5-cam.y,d)-(small()?.064:.033)*aim.fov;
   if(reduced){cam.yaw=aim.yaw;cam.pitch=aim.pitch;cam.fov=aim.fov}
 }
 function openFromFeet(){
   if(!focused||paused()||visit.hidden)return;
   const {k,purpose}=focused;clearKeys();halt();silence();
   if(hall)openPortrait(k);else openSheet(k,purpose);
   if(hall?visiting:inRoom()){render(0,true);el.inert=true;root.querySelector('.trim').hidden=true}
 }
 function resume(i){
   el.inert=false;root.querySelector('.trim').hidden=false;clearKeys();notice();
   if(farm)stopFollow();
   if(!focused||focused.k!==i)facePerson(i);
   if(focused)focused.purpose='';
   describe();prev=performance.now();screenW=0;render(0);canvas.focus({preventScroll:true});ui.sync()
 }
 // 直接用这帧行走图的透明通道拾取，避免点在发梢旁的空白却选中了身后的人。
 function exactActor(x,y){
   const nx=(x-innerWidth*.5)*2*tan(cam.fov*.5)/innerHeight;
   const ny=(innerHeight*.5-y)*2*tan(cam.fov*.5)/innerHeight;
   const f=cos(cam.pitch)-ny*sin(cam.pitch),dy=sin(cam.pitch)+ny*cos(cam.pitch);
   const dx=-f*sin(cam.yaw)+nx*cos(cam.yaw),dz=-f*cos(cam.yaw)-nx*sin(cam.yaw);
   let best=null,depth=Infinity;
   for(let t of seen){
     if(!t.body||t.dist<21||abs(t.u-x)>t.w*2.2+12)continue;
     const u=hall?cast[t.key]:folk[t.key];
     const vx=cam.x-t.x,vz=cam.z-t.z,den=-(dx*vx+dz*vz);
     if(den<.01)continue;
     const d=t.dist*t.dist/den;if(d>=depth)continue;
     const s=.5+d*(dx*vz-dz*vx)/(t.dist*(hall?u.w:u.drawW));
     const v=1-(cam.y+dy*d-(hall?.1+u.off:u.pt[1]-.6))/(hall?u.h:u.top);
     if(s<0||s>=1||v<0||v>=1)continue;
     let rect=tex[hall?'c'+t.key:u.key],key=rect.join('/');
     let pixels=pixelCache.get(key);
     if(!pixels){pixels=atlas.getContext('2d').getImageData(...rect);pixelCache.set(key,pixels)}
     const px=hall?(u.fi%3+s)/3:s,py=hall?(Math.floor(u.fi/3)+v)/8:v;
     const index=Math.floor(py*pixels.height)*pixels.width+Math.floor(px*pixels.width);
     if(pixels.data[index*4+3]<90)continue;
     depth=d;best=t
   }
   return best
 }
 btnClick('meet',openFromFeet);btnClick('unfocus',()=>{clearFocus();notice()});

  const roads=localRoads(id),navigatorList=sel('waypoints'),way=sel('way'),signpost=sel('nearby');
 const roadName=code=>code==='OUT'?'查看校外地图':ui.names[code]?.name||WALKWAYS[code]?.title||'';
 let heading=null,nearRoad=null,hiddenRoad=null,lastLeft=-1,arrivedFrom=false,reentry=null;
 const bySign=roads.find(o=>['academy','estate','tavern','village'].includes(o.key));
 const roadArrow='<svg viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
 const roadWalk='<svg viewBox="0 0 24 24"><path d="M3 20h6q6-1 1-5l-2-2q-3-3 1-5h4M16 3v13m0-12h6l-2 2 2 2h-6"/></svg>';
 const roadCoach='<svg viewBox="0 0 24 24"><circle cx="7" cy="17" r="3.5"/><circle cx="18" cy="17" r="2.5"/><path d="M3 13V8q0-4 5-4h6q4 0 4 4v5m-7 4h4M8 5v6H3m10-6v6h5m0 0 4-3"/></svg>';
 
 function showWays(show){
   navigatorList.hidden=!show;way.setAttribute('aria-expanded',String(show));
   if(!show)return;
   clearKeys();halt();clearFocus();silence();menu.hidden=learn.hidden=true;
   if(story)tales.hidePop();
   navigatorList.replaceChildren();
   const title=document.createElement('p');title.textContent=upstairs()?'下楼后带你走到出口':boat()?'靠岸后带你走到出口':'想往哪儿走？';
   navigatorList.append(title);
   if(district){
    title.textContent=district.title+' · 你想去哪儿？';
    trailOptions(navigatorList);return
   }
   for(let o of roads){
     let b=document.createElement('button');b.type='button';b.dataset.road=o.key;
     const g=gates.find(p=>p.road===o.key),label=g?g.title+(o.key==='hallway'?' · 自室':''):o.to.map(roadName).join('、');
     b.innerHTML=(o.type==='车'?roadCoach:roadWalk)+'<span><strong>'+label+'</strong><small>'+o.title+' · '+(g?.next?'通往'+roadName(g.next[0]):o.via)+'</small></span>'+roadArrow;
     b.setAttribute('aria-label','带路到'+o.title+'，可去'+label);
     b.onclick=()=>lead(o);navigatorList.append(b)
   }
   labels();updateRoad()
 }
 function stopGuide(){
   heading=null;lastLeft=-1;sel('progress').hidden=true;way.removeAttribute('data-leading')
 }
 function distanceTo(o){return hypot(cam.x-o.x,cam.z-o.z)}
 function lead(o){
   showWays(false);clearKeys();halt();clearFocus();menu.hidden=learn.hidden=true;
   notice();silence();hiddenRoad=null;reentry=null;nearRoad=null;signpost.hidden=true;
   const start=()=>{
    const dest=grid.nearest(o.ax,o.az,42);
    if(!dest||!moveTo(...dest,true)){tell('这边过不去。请换个落脚点再试。');return}
    heading=o;way.dataset.leading='1';aim.fov=small()?1.24:1.09;aim.pitch=-.042;
    sel('walkTo').textContent='去'+o.title;sel('progress').hidden=false;
    lastLeft=-1;updateRoad();canvas.focus({preventScroll:true})
   };
   if(boat()||upstairs())jump(boat()?0:1,false,start);
   else start()
 }
 function reachRoad(){
   const o=heading;if(!o)return;
   stopGuide();wander=false;
   if(o.pathAction){
     let f=o.pathAction;if(f==='stairs'){o.finish?.();return}
     if(f==='start'){beginPass(o.trail);return}
     if(f==='sight'&&district){aim.yaw=cam.yaw+radians(o.angle,cam.yaw);aim.pitch=o.pitch??0;notice();silence();return}
     if(f==='end'){notice();silence();return}
     return
   }
   const g=gates.find(p=>p.road===o.key);
   if(g){beginPass(g);return}

   aim.yaw=cam.yaw+radians(o.angle,cam.yaw);aim.pitch=o.type==='步'?-.035:-.175;
   notice();silence();nearRoad=null;showRoad(o)
 }
 function showRoad(o){
   if(nearRoad===o&&!signpost.hidden)return;
   nearRoad=o;signpost.hidden=false;signpost.dataset.place=o.key;
   const g=gates.find(p=>p.road===o.key);
   const tag=sel('via');tag.innerHTML=(o.type==='车'?roadCoach:roadWalk)+'<span>'+(g?'往前走':o.via)+'</span>';
   const opts=sel('options');opts.replaceChildren();
   for(let [i,k]of o.to.entries()){
     const b=document.createElement('button');b.type='button';b.dataset.go=k;
     b.innerHTML='<span>'+(g&&!i?g.title:k==='OUT'?roadName(k):k==='MIST'?'雾雨之森':'去'+roadName(k))+'</span>'+(i===0&&!coarse?'<kbd>E</kbd>':roadArrow);
     b.onclick=()=>depart(o,k);opts.append(b)
   }
   how.classList.add('hide');sel('cue').hidden=true;notice()
 }
 function depart(o,k){
   if(!active||paused()||!o||!o.to.includes(k)||signpost.hidden||clean())return;
   clearKeys();halt();silence();
   const g=gates.find(g=>g.road===o.key);
   if(k==='OUT'){dismissRoad();ui.map(true);return}
   if(WALKWAYS[k]?.dawn&&!g){dawnVisit(k);return}
   if(g){beginPass(g);return}
   ui.leave(k,o)
 }
 function dismissRoad(){
   hiddenRoad=nearRoad;reentry=null;nearRoad=null;signpost.hidden=true
 }
 function updateRoad(){
   const free=!district&&active&&!scenic&&!welcome&&!auto&&!clean()&&!paused()&&!upstairs()&&!boat()&&menu.hidden&&learn.hidden&&navigatorList.hidden&&!focused;
   if(heading&&queue.length){
     let d=0,x=cam.x,z=cam.z;
     for(const [nx,nz]of queue){d+=hypot(nx-x,nz-z);x=nx;z=nz}
     let left=Math.ceil(d/19);
     if(left!==lastLeft){sel('remains').textContent=left+' 步';lastLeft=left}
   }
   if(hiddenRoad){
     const d=distanceTo(hiddenRoad);
     const back=reentry&&d<reentry.distance-6&&cos(cam.yaw-hiddenRoad.angle)>.42;
     if(d>hiddenRoad.r+13||back){hiddenRoad=null;reentry=null}
   }
   if(!free||heading){nearRoad=null;signpost.hidden=true;return}
   let best=Infinity,next=null;
   for(const o of roads){
      const d=distanceTo(o);
      if(hiddenRoad===o||d>o.r+(nearRoad===o?11:0))continue;
      const g=gates.find(p=>p.road===o.key);
      if(g&&g.forward(cam.x,cam.z)<-6&&cos(cam.yaw-g.angle)<-.25)continue;
      const score=d/o.r-(o===nearRoad?.14:0);
      if(score<best){best=score;next=o}
   }
   if(next&&walkLevel>.08&&cos(cam.yaw)<-.46){
     if(hall&&next.key==='out'&&cam.z>697){showRoad(next);depart(next,'OUT');return}
     if(inn&&next.key==='south'&&cam.z>686){showRoad(next);depart(next,'HALL');return}
   }
   if(next&&lake&&next.key==='north'&&cam.z<64&&walkLevel>.08&&cos(cam.yaw)>.45){
     showRoad(next);depart(next,'HALL');return
   }
   if(next)showRoad(next);
   else{nearRoad=null;signpost.hidden=true}
 }
 function arrive(){
   if(arrivedFrom||!q.has('entry')||!Object.hasOwn(ui.names,q.get('from')))return false;
   const who=q.get('from'),path=q.get('entry');
   if(!localRoads(who).some(o=>o.key===path&&o.to.includes(id))&&!(who==='EDGE'&&path==='ghost'&&lake))return false;
   arrivedFrom=true;
   let [x,z,yaw,pitch,place]=roadLanding(id,who,path),pos=grid.nearest(x,z,52);
   if(!pos)return false;
   [x,z]=pos;
   if(inn)loft.check(false);
   lift=targetHeight=37;Object.assign(cam,{x,z,y:grid.stepLevel(x,z)+lift,yaw,pitch,fov:small()?1.24:1.11});
   Object.assign(aim,cam);findPlace(x,z);labels();
   hiddenRoad=roads.filter(o=>distanceTo(o)<=o.r+8).sort((a,b)=>distanceTo(a)/a.r-distanceTo(b)/b.r)[0]||null;
   reentry=hiddenRoad?{distance:distanceTo(hiddenRoad)}:null;
   render(0);tell(roadName(who)+'　→　'+place,2480);return true
 }
 btnClick('way',()=>{if(heading){halt();return}showWays(navigatorList.hidden)});
 btnClick('stopWay',()=>halt());
 btnClick('roadDismiss',dismissRoad);

  // 两个观景点之间有很长的桥和路。用脚下的位置命名，保留原来的观景点顺序。
 const hereName=sel('here').querySelector('strong');
 function locality(){
   if(!active||scenic||auto||welcome)return '';
   const {x,z}=cam;
   if(lake){
     if(x>=1440&&abs(z-1344)<52)return '东岸长桥';
     if(x>1216&&abs(z-1344)<135)return '东岸';
     if(x>999&&abs(z-1344)<43)return '渡口长桥';
     if(z<288&&abs(x-976)<120)return '北岸小径';
     if(z<448&&abs(x-976)<52)return '北岸木桥';
   }else if(farm){
     if(x>503&&x<633&&z>681)return '南牧场';
     if(z>613&&z<=681&&abs(x-560)<27)return '石阶';
     if(distanceTo(roads[0])<78)return '庄园马车站';
   }else if(inn&&!upstairs()){
     if(x>=775&&abs(z-320)<46)return '东边岔路';
     if(z>625&&abs(x-443)<36)return '南边小径';
     if(distanceTo(roads[1])<=72)return '林东路口';
     if(distanceTo(roads[0])<=75||hypot(x-705,z-432)<14)return '酒馆马车站';
   }else if(edge){
     if(x<=144&&abs(z-272)<58)return '村西门';
     if(distanceTo(roads[1])<35)return '村口马车站';
   }else if(hall){
     if(z>674&&abs(x-656)<39)return '学院南门';
     if(distanceTo(roads[0])<86)return '东南马车站';
   }
   return ''
 }
 function updateHere(){
   const s=place()||(boat()?'湖上':locality()||stops[current]?.name||'漫步');
   if(hereName.textContent!==s)hereName.textContent=s
 }

 // Continuous first-person extensions. The public and disk versions share this code.
 const album=STAR_BOOK,bookImage=new Image(),gates=walkingGates(id),cacheWay=new Map(),travelers=new Map(album.roster.map(v=>[v.id,v]));
 let extraLayer=null,district=null,region=null,previousArea='',mini=null,lightShow=null,itinerary=null,insideRoad=false,bootArrived=false,partyPanel=null;
 let localLayer=starMesh(album,null),staging=false,inTransit=false,held=false,prevGate='';
 const wayTextures=()=>{bookImage.src=STAR_TEXTURE;return bookImage.decode()};
 let newestWay='';
 function artFor(g){
    if(!cacheWay.has(g.key)){
       if(cacheWay.size>=(coarse?2:3))cacheWay.delete(cacheWay.keys().next().value);
       cacheWay.set(g.key,scenery(album,g))
    }
    const layer=cacheWay.get(g.key);
    if(newestWay!==g.key){newestWay=g.key;cacheWay.delete(g.key);cacheWay.set(g.key,layer)}
    return layer
 }
 function selectGate(){
   if(!active||!grid||boat()||upstairs()||welcome||scenic)return null;
   if(grid.room&&grid.room.forward(cam.x,cam.z)>=0&&cam.z>-1200)return grid.room;
   let found=null,best=Infinity;
   for(const g of gates){
     const [a,s]=g.local(cam.x,cam.z),d=g.forward(cam.x,cam.z);
     if((g.dawn&&!g.threshold||g.vistaOnly)&&d<0)continue;
     if(d>=0&&abs(a)<g.lane(a,s)+8&&d<g.L+1&&(!g.campus||g.pass(a,s)))return g;
     if(g.entry){
       // Only the adjacent doorway can open. Its closed leaf hides the
       // transition long before the corresponding room mesh is released.
       if(d>=0||d< -174||abs(a)>74)continue;
     }else if(d< -416||d>0||abs(a)>g.width+max(36,-d*.72))continue;
     const q=-d+abs(a)*1.6-(g===region?26:0);
     if(q<best){best=q;found=g}
   }
   return found
 }
 let doorMotion=null;
 function academyView(dt){
   const g=selectGate(),entry=g?.entry;
   if(!entry){doorMotion=null;return {}}
   const [u,s]=g.local(cam.x,cam.z),main=!!entry.steps;
   const range=hypot(u*(s>0?1.23:1.64),s);
   const trigger=main?99:65,pass=g.smooth(main?85:57,main?34:22,range);
   // Latch on approach. A pause on the stairs should not freeze a half-open
   // gate. A position-based minimum also handles running and camera restores.
   if(doorMotion?.entry!==entry)doorMotion={entry,phase:pass,near:false};
   const a=doorMotion,was=a.near;
   a.near=range<trigger+(was?14:0);
   // Only a real approach opens the mechanism audibly. Restoring a saved
   // camera, selecting a location or taking a picture is silent.
   if(main&&!was&&a.near&&a.phase<.15&&dt&&walkLevel>.08&&playing){
      const gain=localEffectGain();
      if(gain&&pack.gateLift){
        const clip=tracks[3]??=new Audio(pack.gateLift);
        clip.volume=min(1,.16*gain);
        try{clip.currentTime=0;clip.play()?.catch(()=>{})}catch{}
      }
   }
   a.phase=clamp(a.phase+(a.near?1:-1)*dt/(a.near?(main?.604:.43):.51));
   a.open=max(pass,a.phase*a.phase*(3-2*a.phase));
   return a
 }
 function place(){
   if(!district)return '';
   const g=district,[u,s]=g.local(cam.x,cam.z);
   if(g.campus)return schoolLabel(g,u,s);
   if(g.dawn)return s<36?g.exit:abs(s-g.at)<96?g.sight:g.subtitle;
   if(g.vistaOnly)return g.sight;
   if(abs(s-g.at)<147)return g.sight;
   if(s<162)return g.ends[0][8];
   if(s>g.L-162)return g.ends[1][8];
   if(g.key==='PINES'&&s>633&&s<936)return '溪上吊桥';
   return g.subtitle
 }
 function placeAt(g,t,lateral=0,yaw=null,pitch=.012,field=null){
   grid.lock(g);
   t=clamp(t,g.dawn?8:0,g.L-(g.next?0:g.dawn?8:24));
   if(!g.campus)lateral=clamp(lateral,-g.lane(0,t)+1,g.lane(0,t)-1);
   if(g.campus&&!g.pass(lateral,t)){
      const adjusted=grid.nearest(...g.flat(lateral,t),36);
      if(adjusted)[lateral,t]=g.local(...adjusted);
      if(!g.pass(lateral,t))[t,lateral]=g.view
   }
   if(!g.pass(lateral,t)){lateral=0;if(!g.pass(0,t))t=g.spawn}
   const [x,z]=g.flat(lateral,t);
   lift=targetHeight=37;let y=grid.stepLevel(x,z)+lift;
   Object.assign(cam,{x,z,y,yaw:yaw==null?g.heading:yaw,pitch,fov:field??(small()?1.26:1.105)});
   Object.assign(aim,cam);region=g;district=g.forward(x,z)>4?g:null;loadArea(true);
   quiet=performance.now();helpTime=0;how.classList.add('hide');walkLevel=0;hiddenRoad=null;reentry=null;nearRoad=null;
   if(inn)loft.check(false);
   if(boat())lakeWorld.row(false);
   updateHere();labels()
 }
 function launchWay(key,loc){
   if(!active)return false;
   let g=gates.find(g=>g.key===key);if(!g)return false;
   if(g.vistaOnly&&!district?.vistaOnly){
      if(district){
        const [u,s]=district.local(cam.x,cam.z);
        beforeVista={key:district.key,name:district.title,loc:[s,u,cam.yaw,cam.pitch,cam.fov]}
      }else beforeVista=boat()||upstairs()?null:{name:roadName(id),cam:{...cam},lift:targetHeight}
   }else if(!g.vistaOnly)beforeVista=null;
   if(welcome)welcome.end();if(scenic)cancelTour();clearKeys();halt();clearFocus();dismissRoad();silence();showWays(false);
   if(story)tales.hidePop();
   partyClose();menu.hidden=learn.hidden=true;notice();
   // A cut to a different viewpoint must not keep the old formation in front of the lens.
   if(key==='BATH'){signals.clear();buddyPlans.clear();buddyLine=null}
   placeAt(g,...(loc||viewFor(g)));render(0);canvas.focus({preventScroll:true});return true
 }
 function viewFor(g){
   if(g.dawn||g.campus)return [...g.view,small()?1.24:1.092];
   let q={
    PINES:[389,14,.55,-.047],
    VOW:[431,1,.032,.173],
    COURT:[366,0,.115,.196],
    ASTRA:[489,0,.027,.064]
   }[g.key];
   return [q[0],q[1],g.heading+q[2],q[3],small()?1.264:1.112]
 }
 function setJourney(){
   if(bootArrived||!q.has('trail'))return false;
   const g=gates.find(v=>v.key===q.get('trail'));if(!g)return false;
   bootArrived=true;
   const info=q.get('loc')?.split(',').map(Number);
   const p=info?.length===5&&info.every(v=>Number.isFinite(v)&&abs(v)<4000)?[clamp(info[0],0,g.L),info[1],g.heading+info[2],clamp(info[3],-1,1),clamp(info[4],.58,1.43)]:viewFor(g);
   placeAt(g,...p);render(0);
   if(q.get('continue')==='1')shortGlide(g);
   return true
 }
 function loadArea(force=false){
   region=selectGate();
   const d=region?.forward(cam.x,cam.z)??-500;
   let area=region?.threshold?(d>0?region:null):region?.dawn||region?.vistaOnly||d>(region===district?1:6)?region:null;
   grid?.lock(area);
   if(!force&&district===area&&previousArea===(area?.key||''))return;
   if(previousArea!==(area?.key||''))releaseWarm();
   const old=district;district=area;previousArea=area?.key||'';
   el.classList.toggle('byway',!!area);
   if(old!==area){mini=null;lastLeft=-1;nearRoad=null;signpost.hidden=true;lightShow=null}
   if(old&&!area){hiddenRoad=roads.find(o=>o.key===old.road)||null;reentry=hiddenRoad?{distance:distanceTo(hiddenRoad)+9}:null}
   if(!active)return;
   if(area&&!force){notice();silence();how.classList.add('hide')}
   buildItinerary();labels();updateHere()
 }
 const knownLook=(r)=>{
    let k=r.default;
    if(hall&&portraits.has(r.id))k=portraits.get(r.id).look.value;
    else if(Object.keys(r.looks).length>1){
       if(!oldMap.has(r.id))oldMap.set(r.id,safeRead('academy.look.v1.'+r.id,null)?.skin||k);
       k=oldMap.get(r.id)
    }
    return r.looks[k]||r.looks[r.default]
 };
 function pixel(m,p,r,angle,step=1,bob=0,bright=1.02){
   let a=knownLook(r),key=a.key,w=album.tex[key][2]/3,h=album.tex[key][3]/8;
   angle=(angle+80)%8;const i=angle*3+step;
   const bottom=bob-(a.feet[i]||0);
   m.ao(p,w*.42,6.1,.61);
   m.card(key,p,w,h,bright,2,[(step+.012)/3,(angle+.012)/8,(step+.988)/3,(angle+.988)/8],bottom);
   return h+bottom
 }
 function locals(m,g,x,s,actor,angle,t){
   if(g.key==='SUPPER'&&(meetCurrent?.key==='supper'||mini?.g===g))return;
   if(g.key==='COURT'&&marketMoment&&(s>397&&s<607||marketMoment.seats.includes(actor)))return;
   let r=travelers.get(actor);if(invitation||poseForPhoto||lightShow?.key==='VOW'||!r||together(actor))return;
   let p=g.point(x,s,g.level(s)+.6),dx=p[0]-cam.x,dz=p[2]-cam.z,d=hypot(dx,dz);
   if(d>550||d<17)return;
   const yaw=atan2(-dx,-dz)-g.heading;
   let facing=d<102?0:g.key==='DRILL'?round(sin(yaw)*.78):round(yaw*4/PI)+angle;
   let h=pixel(m,p,r,facing,1,.29*sin(t*2.9+actor),1.06);
   if(d<210)wayNpcs.push({x:p[0],y:p[1],z:p[2],r,h})
 }
 let wayNpcs=[];
 // A gate can already be in view while the camera is still on the base map.
 // Keep the foreground props in a separate batch so a portal cannot clip them.
 const nearProps=[];
 function extraFrame(dt){
   if(!active)return null;
   loadArea();
   wayNpcs=[];castForFilm.length=0;
   const art=region?artFor(region):null,mesh=art||localLayer;
   if(lightShow&&(!district||lightShow.key!==district.key))lightShow=null;
   if(lightShow){lightShow.age+=dt;if(lightShow.age>26)lightShow=null}
   if(art)moveScenery(art,tick,cam,locals,lightShow,reduced,invitation);else mesh.reset();
   if(art&&region.key==='BATH'){springWater(art,tick,cam,spaLight(),reduced);afterCups(art)}
   nearProps.length=0;
   const decorate=()=>{
     dawnFrame(mesh,dt);
     if(mini?.ink)paperNight(mesh);
     else{renderFriends(mesh,dt);encore(mesh,dt);postOnWater(mesh,dt);updateGame(dt)}
   };
   if(art&&!district)mesh.run(nearProps,decorate);else decorate();
   let lights=[];
   if(art)lights=art.lights.filter(p=>abs(p[0]-cam.x)<300&&abs(p[2]-cam.z)<300).sort((a,b)=>((a[0]-cam.x)**2+(a[2]-cam.z)**2)/a[3]-((b[0]-cam.x)**2+(b[2]-cam.z)**2)/b[3]);
   if(!art&&!mesh.active.length&&!mesh.fx.length)return null;
   const festival=district?.key==='VOW';
   return {art,mesh,lights,nearProps,dawn:morningLight(),lightning:dawnFlash,spring:region?.key==='BATH'?spaLight():null,time:worldHour(),curtain:lakeConcert>=0,showtime:festival?lightShow?.age??100:lakeConcert>=0?lakeConcert:null}
 }
 function buildItinerary(){
   if(!grid||!active)return;
   if(!district){if(menu.dataset.road){delete menu.dataset.road;buildMenu()}return}
   const g=district;
   if(menu.dataset.road===g.key)return;
   menu.dataset.road=g.key;menu.replaceChildren();
   if(g.campus)return schoolMenu(g);
   if(g.vistaOnly)return skyViewMenu(g);
   if(g.dawn)return dawnMenu(g);
   const stops=[[g.ends[0][8],64,g.ends[0][0]], [g.sight,g.spawn,null]];
   if(g.key==='PINES')stops.push(['溪上吊桥',756,null]);
   if(g.next)stops.push([g.ends[1][8],g.L-76,g.ends[1][0]]);
   for(let [i,[text,z,k]]of stops.entries()){
    let b=document.createElement('button');
    b.type='button';b.innerHTML='<span>'+text+'</span><small>'+(k?'通往'+roadName(k):i===1?g.activity:'停下歇一会儿')+'</small>';
    b.onclick=()=>{menu.hidden=true;launchWay(g.key,i===1?null:[z,0,g.heading+(i===0?PI:0),.022])};
    menu.append(b)
   }
 }
 function shortGlide(g){
    if(!g)return;
    const end=g.along(-54);
    if(grid.clear(cam.x,cam.z,...end))moveTo(...end)
 }
  // Walking companions use their real 8-direction animation sheets. Only a
 // compact list of ids, shared costume keys and souvenir stamps are retained.
 const findFriend=sel('findFriend'),dock=sel('friendsDock'),partyView=sel('buddies'),gallery=sel('gallery'),speech=sel('skySpeech');
 const profileKey='elias.starlit.friends.3',recordKey='elias.starlit.memories.2';
 const safeRead=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
 const storeLocal=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const filterParty=a=>Array.isArray(a)?[...new Set(a.map(Number).filter(x=>travelers.has(x)))].slice(0,2):[];
 let fromShare=q.has('pals')?q.get('pals').split(','):safeRead(profileKey,null);
 let activeParty=filterParty(fromShare??(q.get('start')==='1'?[88,97]:[])),signals=new Map(),record=safeRead(recordKey,{}),poseForPhoto=false;
 let selectedFriend=activeParty[0]||88,turnHead=0,standStamp=0,oldMap=new Map(),talkIndex={},greetingMode=false,rosterReady=false;
 let speechEnd=0,lastSaid=-8000,chatPos=null,placedAt='',posTick=0,invitation=false,panTime=0,priorArea='',areaAge=0;
 if(!record||typeof record!=='object'||Array.isArray(record))record={};
 const getParty=()=>[...activeParty],together=k=>activeParty.includes(k);
 const displayName=r=>r?.name||'我',fav=k=>NIGHT_DISHES[k]||['苹果','蜜饯','中华肉包','盐烤香鱼','黑椒牛排','饭团','蜜莓','桂花糕','糖果','椒盐肉排','香喷肉','奶酪','什锦百珍锅'][abs(k*7+(k%5))%13];
 const firstPal=()=>travelers.get(activeParty[0]);
 const preloadOrder=[88,97,63,112,68,85,111,120,50,98,92,125,42,44,115,122,201,202];
 const partyOrder=[...preloadOrder,...album.roster.map(o=>o.id).filter(k=>!preloadOrder.includes(k))];
 const smallStar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"/></svg>';
 const clearElm=(a)=>a.replaceChildren();
 const element=(tag,txt,style)=>{let a=document.createElement(tag);if(style)a.className=style;if(txt!=null)a.textContent=txt;return a};
 function getPixel(r,step=1,angle=0){
   const look=knownLook(r),[x,y,w,h]=album.tex[look.key];return [x+w/3*step,y+h/8*angle,w/3,h/8,look.feet[angle*3+step]]
 }
 function drawPixel(ctx,r,X,Y,height,step=1,angle=0,crop=false){
   if(!bookImage.naturalWidth)return;
   let [x,y,w,h,foot]=getPixel(r,step,angle);
   const scale=height/h;
   ctx.imageSmoothingEnabled=false;
   ctx.drawImage(bookImage,x,y,w,h,round(X-w*scale*.5),round(Y-height+(foot||0)*scale),round(w*scale),round(height))
 }
 function face(r,size=46){
   const pic=element('canvas');pic.width=pic.height=64;pic.style.width=pic.style.height=size+'px';
   drawPixel(pic.getContext('2d'),r,32,90,88);return pic
 }
 function refreshDock(){
    const a=sel('heads');a.replaceChildren();
    for(let k of activeParty){const r=travelers.get(k);let span=element('i');span.title=r.name;span.append(face(r,29));a.append(span)}
    sel('pairName').textContent=activeParty.length?'同行':'邀同行';sel('pair').dataset.filled=String(activeParty.length);
    const tot=Object.keys(WALKWAYS).filter(k=>laneMemory[k]&&record[k]).length;
    sel('sealCount').textContent=tot?String(tot):'';sel('keeps').title='同行手记 · '+tot+' / 5';
    const pair=sel('welcomePals');pair.replaceChildren();
    for(let k of activeParty){let r=travelers.get(k),a=element('button');a.type='button';a.append(face(r,31),element('span',r.name));a.onclick=()=>personCard(k);pair.append(a)}
    if(!activeParty.length)pair.append(element('span','今晚，想约谁一起走？'));
    sel('setOut').firstChild.nodeValue=activeParty.length?'一起出发 ':'独自出发 ';
    dock.hidden=false
 }
 function friendInvite(k,update=true){
   if(together(k)){
     activeParty=activeParty.filter(x=>x!==k);buddyLeft(k)
   }else{
     if(activeParty.length>1){buddyLeft(activeParty[1]);activeParty=activeParty.slice(0,1)}
     activeParty.push(k)
   }
   storeLocal(profileKey,getParty());refreshDock();
   if(update)partyPaint();refreshMeet();playNote(together(k)?659:392,.35)
 }
 function friendLook(k,key){
    const r=travelers.get(k);if(!r?.looks[key])return;
    if(hall&&portraits.has(k))portraits.get(k).look.set(key);
    else storeLocal('academy.look.v1.'+k,{skin:key,stamp:Date.now()});
    oldMap.delete(k);refreshDock();partyPaint();if(hall)controller?.refresh?.()
 }
 function refreshMeet(){
    const k=focused?(hall?cast[focused.k]?.id:201+focused.k):null;
    sel('together').hidden=!travelers.has(k);
    sel('together').textContent=together(k)?'同行中':'邀同行';
    if(hall&&k!=null&&portraits.has(k)&&hasPage(k))sel('meetLabel').textContent='个人页'
 }
 function seatList(){
    let seats=sel('slots');seats.replaceChildren();
    for(let i=0;i<2;i++){
      let k=activeParty[i],a=element('button'),r=travelers.get(k);
      a.type='button';a.title=r?r.name:'空位';a.setAttribute('aria-label',r?'查看'+r.name:'添加旅伴');
      if(r)a.append(face(r,40));else a.textContent='＋';
      a.onclick=()=>{if(k){selectedFriend=k;turnHead=0;partyPaint()}else{findFriend.value='';showGallery();findFriend.focus()}};
      seats.append(a)
    }
 }
 function showGallery(){
   const s=findFriend.value.trim().toLowerCase();let seen=0;
   for(let a of gallery.children){
     const k=+a.dataset.id,r=travelers.get(k);
     const match=[r.name,r.job,...Object.values(r.looks).map(v=>v.name)].some(v=>v.toLowerCase().includes(s));
     a.hidden=!match;if(match)seen++;
     a.setAttribute('aria-current',String(k===selectedFriend));
     a.setAttribute('aria-pressed',String(together(k)));
   }
   sel('friendTotal').textContent=seen+' 人';gallery.classList.toggle('none',!seen)
 }
 function standee(frame=1){
   const c=sel('standee'),ctx=c.getContext('2d');
   ctx.clearRect(0,0,c.width,c.height);drawPixel(ctx,travelers.get(selectedFriend),37,54,49,frame,turnHead)
 }
 function partyPaint(){
    if(!rosterReady){
      gallery.replaceChildren();
      for(let k of partyOrder){
        const r=travelers.get(k);let tile=element('button'),icon=element('i');
        tile.type='button';tile.dataset.id=String(k);tile.setAttribute('aria-label',r.name+'，'+r.job);
        icon.append(face(r,49));tile.append(icon,element('span',r.name));
        tile.onclick=()=>{turnHead=0;selectedFriend=k;partyPaint();playNote([330,392,440,494,523][abs(k)%5],.17)};
        gallery.append(tile)
      }
      rosterReady=true
    }
    const k=selectedFriend,r=travelers.get(k);
    let tile=gallery.querySelector('button[data-id="'+k+'"] i');if(tile)tile.replaceChildren(face(r,49));
    seatList();standee();showGallery();
    sel('albumLink').hidden=!hasPage(k);
    sel('friendName').textContent=r.name;sel('friendJob').textContent=r.job;
    sel('friendWords').textContent=rememberedLine(k)||NIGHT_LINES[k][0];
    const invite=sel('befriend'),swapping=!together(k)&&activeParty.length>1;
    const task=swapping?'换下'+displayName(travelers.get(activeParty[1])):together(k)?'暂别':'邀同行';
    invite.title=swapping?task+'，请'+r.name+'同行':task;
    invite.setAttribute('aria-label',invite.title);
    if(swapping)invite.replaceChildren(element('span',task,'swapFull'),element('span','换入','swapCompact'));
    else invite.textContent=task;
    sel('befriend').className=together(k)?'glass':'special';sel('befriend').dataset.action=together(k)?'leave':'invite';
    sel('unpair').disabled=!activeParty.length;sel('portraitTogether').disabled=!activeParty.length;
    sel('letsGo').textContent=activeParty.length?'一起走':'出发';
    sel('partyHeading').textContent='已邀 '+activeParty.length+' / 2';
    const bar=sel('wardrobe');bar.replaceChildren();
    if(Object.keys(r.looks).length>1)for(const [skin,d] of Object.entries(r.looks)){
       const b=element('button',d.name.split('-')[1]||'原初');b.setAttribute('aria-pressed',String(d.key===knownLook(r).key));
       b.onclick=()=>friendLook(k,skin);bar.append(b)
    }else{bar.append(element('small',(NIGHT_DISHES[k]?'喜欢':'今夜想吃')+' · '+fav(k)))}
 }
 function personCard(k){
   if(!travelers.has(k))return;
   if(!active){enter(0,()=>personCard(k));return true}
   if(mini)stopActivity();
   partyOpen(partyView);turnHead=0;selectedFriend=k;findFriend.value='';partyPaint();
   requestAnimationFrame(()=>{let tile=gallery.querySelector('[aria-current="true"]');if(tile)tile.scrollIntoView({block:'nearest'})});
   return true
 }
 function partyOpen(page){
    if(!active)return;
    onPhotoPanel(page);buddyReply=null;
    if(partyPanel&&partyPanel!==page)partyPanel.hidden=true;
    clearKeys();halt();clearFocus();showWays(false);silence();menu.hidden=learn.hidden=true;notice();
    if(story)tales.hidePop();
    speech.hidden=true;page.hidden=false;partyPanel=page;el.classList.add('companions');zone.classList.add('companions');root.querySelector('.trim').inert=true;
    page.querySelector('button')?.focus({preventScroll:true})
 }
 function partyClose(){
   onPhotoPanel(null);
   if(!partyPanel)return;
   partyPanel.hidden=true;partyPanel=null;el.classList.remove('companions');zone.classList.remove('companions');
   root.querySelector('.trim').inert=clean()||invitation;canvas.focus({preventScroll:true});notice();prev=performance.now();
   if(active)labels()
 }
 function talkMore(){
   const k=selectedFriend,r=travelers.get(k);
   const line=NIGHT_LINES[k],memory=rememberedLine(k),lines=memory?[memory,line[0],line[1]]:[line[0],line[1]];
   lines.push('今天想吃'+fav(k)+'。你的那份也让我尝一口，行吗？');
   if(line[2])lines.push(line[2]);
   if(record.VOW&&line[3])lines.push(line[3]);
   talkIndex[k]=((talkIndex[k]||0)+1)%lines.length;
   sel('friendWords').textContent=lines[talkIndex[k]];playNote(523,.28);standee(0);
   setTimeout(()=>standee(1),227)
 }
 const isDialog=()=>!!pageKey||!!partyPanel||!!mini||invitation;
 const whoInShot=()=>activeParty.length?activeParty.map(k=>displayName(travelers.get(k))).join('、'):'我';
 function speak(k,str,ms=3960){
    if(staging||held||!active||partyPanel||invitation||scenic||!str)return;
    const r=travelers.get(k);speech.firstElementChild.textContent=r?r.name:'';
    speech.lastElementChild.textContent=str;speech.hidden=false;
    speechEnd=performance.now()+ms;lastSaid=performance.now();chatPos=k;
    if(signals.has(k))signals.get(k).wave=1.13;
    speech.getAnimations().forEach(t=>t.cancel());if(!reduced)speech.animate([{opacity:0,transform:'translate(-50%,6px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:243})
 }
 function travelSaying(info,placeName=photoPlace()){
    const g=info?.key,k=activeParty[0],next=activeParty[1],duo=activeParty.slice().sort((a,b)=>a-b).join('_');
    if(!k||mini||invitation||poseForPhoto||focused||shoreOpen||buddiesQuiet())return;
    const duoLine=buddySmalltalk(placeName);
    if(duoLine)return buddyAnswer(duoLine[0],duoLine.slice(1),placeName);
    const team={
      '88_97':{BATH:['那包山野甘菊是咱们俩的，对不对？','对！你拿一头，俺拿一头，一起撒。'],PINES:['你看，那点光像不像蜜莓？','哈唔！不能吃？那就去找香喷肉！'],SUPPER:['今天我请客！钱包嘛……','俺带了两只碗！'],VOW:['你得把我举高一点儿，我才够得着风铃！','上来。俺站得稳！']},
      '50_98':{BATH:['别再添火了，水正好。','那就说定了。你也别往里丢冰块。'],SUPPER:['不许把糖烤化了。','也不许把我的冻成一坨。'],VOW:['云里有火。','仔细看。那是它背上的星光。']},
      '113_119':{ASTRA:['我看到流星了，算我赢。','明明是我先指给你看的。']},
      '63_112':{BATH:['对着池边的窗画个圆，很容易的。','我画的会动！在水里呢！'],VOW:['小泽，往后站半步。','是它回来了！你们快看！']},
      '201_202':{BATH:['我能带两颗种子回去吗？','向阳的那块地给你留着。'],PINES:['这里的水车，转起来可真省力。','回庄园画给我看，我们也搭一架。']}
    }[duo]?.[g];
    let list=team;
    const fallback={
     BATH:springLines[k]?.[0]||'看水面，窗子里的月亮也跟过来了。',VOW:'听见没有？云下面也有风铃响。',SUPPER:'给我留个位子，我来点'+fav(k)+'。',PINES:'手伸出来。有只萤火虫跟了你好远。',ASTRA:'等那颗星划过去，我们一起许个愿。',COURT:'挑盏灯吧。我替你拿着。',LAKE:'你放第一盏。我等水面平静了再放。',EDGE:'过了西边那扇门，就是云桥了。',FARM:'去看一眼牧场？那边有条进山的小路。',HALL:'一起走吧。食堂的灯还亮着。',INN:'闻见热茶的香味了吗？'
    };
    if(!list)list=[fallback[g||id]||NIGHT_LINES[k][1]];
    const speaker=duo==='88_97'?88:duo==='50_98'?98:duo==='113_119'?113:duo==='63_112'?63:duo==='201_202'?201:k;
    buddyAnswer(speaker,list,placeName)
 }
 let areaGreeting=1.8;
 function tickSpeech(dt){
    if(performance.now()>speechEnd||partyPanel||clean()||!active||mini||focused||invitation||scenic||ui.busy())speech.hidden=true;
    const place=upstairs()?'LOFT':boat()?'BOAT':district?.key||id;
    buddyConversation(dt,place);
    if(place!==priorArea){priorArea=place;areaAge=0;areaGreeting=1.8}
    const old=areaAge;areaAge+=dt;
    if(!sel('dawnCue').hidden&&old<areaGreeting)areaGreeting=areaAge+3;
    if(old<areaGreeting&&areaAge>=areaGreeting&&performance.now()-lastSaid>10000&&!staging&&!heading&&navigatorList.hidden&&menu.hidden&&!clean())travelSaying(district,place)
 }
 function placement(i,dist,widen=0){
   const g=district,count=activeParty.length;
   let side=(i?-1:1)*(count===1&&!poseForPhoto?-1:1);
   const mobile=small();
   const narrow=innerWidth/innerHeight;
   const horizontal=dist*tan(cam.fov*.5)*narrow;
   let offset=min(poseForPhoto?21:mobile?20:34,horizontal*.58)+widen;
   if(count===1&&(poseForPhoto||mini))offset=0;
   if(count===1&&!poseForPhoto&&!mini)offset=Math.min(57,horizontal*.64);
   if(invitation)offset=count===1?0:mobile?18:24;
   if(g?.key==='BATH'&&abs(cam.x-g.x-bathAxis)<45&&abs(cam.yaw-g.heading)<.11&&g.forward(cam.x,cam.z)<116&&g.forward(cam.x,cam.z)>65){
     const d=159-g.forward(cam.x,cam.z),w=min(i?47:22,d*tan(cam.fov*.5)*narrow*(small()?.481:.53));
     if(d>44)return g.flat(bathAxis+(i?1:-1)*w,159)
   }
   if(g&&g.key==='SUPPER')offset=min(offset,26);
   let row=dist*(i?1.025:1);
   if(invitation&&!mobile)offset+=side*21;
   if(poseForPhoto&&g?.key==='VOW'&&lightShow)offset=count===1?0:mobile?16:23;
   if(!poseForPhoto&&!mini&&!invitation&&abs(cam.pitch)>.38)row+=9;
   let target=null;
   const cosC=cos(cam.yaw),sinC=sin(cam.yaw);
   const origin=g?.local(cam.x,cam.z);
   for(let [d,a]of [[row,offset],[row,offset*.64],[row*.74,offset*.63],[row*.53,offset*.69],[32,17],[row*.67,-offset*.83]]){
     let x=cam.x-d*sinC+a*side*cosC,z=cam.z-d*cosC-a*side*sinC;
     if(g){
        let [u,s]=g.local(x,z);
        if(s>=0&&s<=g.L&&g.pass(u,s)&&grid.clear(cam.x,cam.z,x,z))return [x,z]
     }else if(grid.walk(x,z)&&grid.clear(cam.x,cam.z,x,z))return [x,z];
     if(!target){
      const p=grid.nearest(x,z,17);if(p&&grid.clear(cam.x,cam.z,...p))target=p
     }
   }
   return target
 }
 function renderFriends(mesh,dt){
   if(!rosterReady&&dock.hidden)refreshDock();
   tickSpeech(dt);
   if(mini?.spa){springGuests(mesh);return}
   if(shoreOpen&&!poseForPhoto||staging||held||welcome||scenic||focused||!activeParty.length)return;
   if(boat()||!poseForPhoto&&!invitation&&!mini)return walkBuddies(mesh,dt);
   const g=district;
   const near=abs(cam.pitch)>.18,range=poseForPhoto?(small()?99:86):invitation?(small()?119:108):mini?(small()?104:97):(small()?106:97);
   for(let i=0;i<activeParty.length;i++){
     let k=activeParty[i],r=travelers.get(k),old=signals.get(k),arr=poseForPhoto&&photoTargets?photoTargets[i]:placement(i,range);
     if(!arr||poseForPhoto&&buddyOrders.get(k)?.hide)continue;
     let [x,z]=arr;
     if(!old||poseForPhoto||invitation||hypot(old.x-cam.x,old.z-cam.z)>210||!grid.walk(old.x,old.z)){
       old={x,z,t:0,wave:0,dir:0,wait:0,y:grid.stepLevel(x,z),vx:0,vz:0};signals.set(k,old)
     }
     if(i&&signals.has(activeParty[0])){
      const other=signals.get(activeParty[0]);
      if(hypot(other.x-x,other.z-z)<19)continue
     }
     const diff=hypot(x-old.x,z-old.z),v=dt>0?min(diff*min(1,dt*5.2),dt*(walkLevel>.05?162:115)):0;
     let xx=old.x,zz=old.z,moved=0;
     if(diff>.53&&v>0){
       const a=xx+(x-xx)*v/diff,b=zz+(z-zz)*v/diff;
       if(grid.walk(a,b)){old.x=a;old.z=b}
       else if(grid.walk(a,zz))old.x=a;else if(grid.walk(xx,b))old.z=b;
       if(hypot(a-xx,b-zz)>.22&&hypot(old.x-xx,old.z-zz)<.05&&diff>14){old.x=x;old.z=z}
       moved=hypot(old.x-xx,old.z-zz)
     }
     const d=hypot(old.x-cam.x,old.z-cam.z);
     if(d<(poseForPhoto?36:Math.min(103,42/Math.tan(cam.fov*.5)))||d>221)continue;
     old.t+=moved*.147;
     old.wait=moved>dt*7?0:old.wait+dt;
     if(moved>.001)old.dir=atan2(old.x-xx,old.z-zz);
     let ang=old.wait>.19||poseForPhoto||invitation||mini||old.wave>.05?0:round((cam.yaw-old.dir)*4/PI);
     if(poseForPhoto)ang=photoPoseAngle(i);
     if(lightShow?.key==='VOW'&&lightShow.age>1&&lightShow.age<15&&!poseForPhoto&&!mini)ang=4;
     const pace=poseForPhoto&&dawnPicturePose===2?(i?2:0):old.wait<.095&&!poseForPhoto&&!invitation&&!reduced?[1,0,1,2][Math.floor(old.t)%4]:1;
     let y0=grid.stepLevel(old.x,old.z);old.y+=(y0-old.y)*(1-exp(-dt*14));
     if(abs(y0-old.y)>8||poseForPhoto)old.y=y0;
     old.wave=max(0,old.wave-dt);
     const wave=reduced?0:abs(sin(old.wave*5.56))*5.16*min(1,old.wave*1.6);
     const p=[old.x,old.y+.52+(poseForPhoto&&dawnPicturePose===2?6-i*3:0),old.z];
     const h=pixel(mesh,p,r,ang,pace,(reduced?0:sin(tick*2.5+i)*.37+wave+abs(sin(old.t*PI*.5))*.47),1.09);
     const blink=poseForPhoto&&ang===0&&pace===1&&buddyBlink(mesh,p,h,k,1.09,1,true);
     if(wave>1)mesh.card('heart',[old.x,p[1]+h+wave+3,old.z],10,10,1.16,1);
     if(!invitation)wayNpcs.push({x:old.x,y:p[1],z:old.z,r,h,companion:true,blink});
   }
 }
 function partyHit(x,y){
   if(finderOpen())return {framing:true};
   if(clean()||invitation||partyPanel||mini)return null;
   let best=null,depth=Infinity;
   for(let p of wayNpcs){
    const pos=projection(p.x,p.y+p.h*.5,p.z);if(!pos)continue;
    const [u,v,s,d]=pos;
    if(abs(x-u)<max(17,s*15)&&abs(y-v)<max(20,s*p.h*.49)&&d<depth){
      depth=d;best=p
    }
   }
   return best
 }
 function roleAction(p){
   if(p.framing)return;
   if(!p.companion)return personCard(p.r.id);
   if(p.r.id===chatPos&&!speech.hidden)return personCard(p.r.id);
   const k=p.r.id;
   const past=rememberedLine(k),words=past?[past,...NIGHT_LINES[k].slice(0,2)]:NIGHT_LINES[k].slice(0,2);
   talkIndex[k]=((talkIndex[k]??-1)+1)%words.length;
   speak(k,words[talkIndex[k]],4350);playNote(494,.18)
 }
 function extraWalkingState(g){
   return {companions:activeParty.map(k=>{let v=signals.get(k);return v?{...v,pos:g.local(v.x,v.z),height:v.y-g.y,dir:v.dir-g.heading}:null}),
     place:priorArea,record,age:areaAge,said:performance.now()-lastSaid}
 }
 function loadWalkingState(s,g){
   activeParty=filterParty(s.pals);refreshDock();signals.clear();buddyLine=null;buddyPlans.clear();buddyOrders.clear();
   const other=s.extra;
   if(!other)return;
   priorArea=other.place;areaAge=other.age;lastSaid=performance.now()-other.said;record=other.record||record;
   for(let i=0;i<activeParty.length;i++){
    const v=other.companions?.[i];if(!v)continue;
    let [x,z]=g.flat(...v.pos);signals.set(activeParty[i],{...v,x,z,dir:v.dir+g.heading,y:v.height+g.y})
   }
 }
 sel('heads').classList.add('rowFaces');
 const trimLayer=root.querySelector('.trim');trimLayer.append(dock,speech,sel('arrival'));
 badge.insertBefore(sel('together'),sel('unfocus'));sel('actions').prepend(sel('doScene'));
 sel('pair').onclick=()=>personCard(activeParty[0]||selectedFriend);
 sel('together').onclick=()=>{
    if(!focused)return;
    const key=hall?cast[focused.k]?.id:201+focused.k;
    if(together(key)){personCard(key);return}
    if(activeParty.length===2){personCard(key);return}
    friendInvite(key,false);clearFocus();speak(key,NIGHT_LINES[key][0]);notice()
 };
 sel('murmur').onclick=talkMore;
 sel('stand').onclick=()=>{turnHead=(turnHead+1)%8;standee()};
 findFriend.oninput=showGallery;
 sel('leaveParty').onclick=partyClose;sel('befriend').onclick=()=>friendInvite(selectedFriend);
 sel('letsGo').onclick=()=>{let k=activeParty.find(k=>k===selectedFriend)||activeParty[0];partyClose();if(invitation)startWalk();else if(k)speak(k,NIGHT_LINES[k][1])};
 sel('portraitTogether').onclick=()=>{partyClose();if(invitation)startWalk(false);takeCard()};
 sel('unpair').onclick=()=>{activeParty=[];signals.clear();buddyPlans.clear();buddyOrders.clear();buddyLine=null;storeLocal(profileKey,[]);partyClose();if(invitation)startWalk(false);refreshDock();tell('自己走走。随时可以再邀请伙伴。')};
 for(let dialog of [sel('buddies'),sel('journal'),sel('memo')])dialog.addEventListener('click',e=>{if(e.target===dialog)partyClose()});
 function keyParty(e){
    if(!active||paused()&&!partyPanel)return false;
    if(keyPhoto(e))return true;
    if(!partyPanel&&!mini&&!welcome&&!scenic&&!paused()&&e.code==='KeyP'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)openAlbum();return true}
    if(partyPanel){
      // Let search and native buttons keep their editing and keyboard behaviours.
      if(e.code==='Escape'){e.preventDefault();partyClose()}
      if(e.code==='Tab'){
        const buttons=[...partyPanel.querySelectorAll('input,button:not(:disabled)')].filter(v=>v.offsetParent);
        if(e.shiftKey&&root.activeElement===buttons[0]){e.preventDefault();buttons.at(-1)?.focus()}
        else if(!e.shiftKey&&root.activeElement===buttons.at(-1)){e.preventDefault();buttons[0]?.focus()}
      }
      e.stopImmediatePropagation();return true
    }
    if(invitation){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(e.code==='KeyC')personCard(selectedFriend);else if(e.code==='KeyM')toggleMusic();else if(['Enter','Space','Escape','KeyE'].includes(e.code))startWalk()}return true}
    if(mini){e.stopImmediatePropagation();if(mini.ink){inkKey(e);return true}if(mini.spa){springKey(e);return true}if(e.code==='Escape')stopActivity();if(!e.repeat&&e.code.startsWith('Digit'))sel('choices').children[Number(e.code.slice(5))-1]?.click();return true}
    if(!clean()&&!welcome&&!scenic&&['KeyJ','KeyC','KeyK'].includes(e.code)){
       e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(e.code==='KeyC')personCard(activeParty[0]||selectedFriend);else if(e.code==='KeyJ')showJournal();else if(e.shiftKey)grabPicture();else takeCard()}return true
    }
    return false
 }

  // Five activities, each with a scene change you can still move around in.
 const activity=sel('activity'),beginStory=sel('beginStory'),lightsBoard=sel('fireflies'),doScene=sel('doScene'),options=sel('choices');
 let notesContext=null,firstChapter=true,cinema=null,firstReady=false;
 let souvenirReady=false,photoPose=false,poseBefore=null,fireflyRaf=0;
 const laneMemory={
  PINES:['溪谷的流萤','在水车旁接住三点微光。','萤火落在手心，水车还在慢吞吞地转。'],
  VOW:['听见星鲸','和旅伴一起敲响三枚风铃。','风铃的最后一个音，变成了云里的鲸歌。'],
  SUPPER:['炉火边的座位','记住旅伴想点的菜。','空盘子叠得老高，谁也没急着起身。'],
  COURT:['同一盏天灯','挑一句想放上天的话。','灯越飞越小，许的愿还记得。'],
  ASTRA:['画在夜空的约定','把星轨上的几颗星连起来。','仰着头找了半天，原来星星也会牵手。']
 };
 function playNote(hz,seconds=.63,delay=0,vol=.095){
   if(!localEffectGain())return;
   try{
    notesContext=notesContext||new (window.AudioContext||window.webkitAudioContext)();
    const a=notesContext;a.resume().catch(()=>{});
    for(let [mult,v]of [[1,1],[2,.18],[3.004,.05]]){
      let osc=a.createOscillator(),gain=a.createGain(),start=a.currentTime+.01+delay;
      osc.frequency.value=hz*mult;osc.type='sine';osc.connect(gain);gain.connect(chimesOut());
      gain.gain.setValueAtTime(.00001,start);
      gain.gain.linearRampToValueAtTime(vol*v,start+.018);
      gain.gain.exponentialRampToValueAtTime(.0001,start+seconds);
      osc.start(start);osc.stop(start+seconds+.03);osc.onended=()=>{osc.disconnect();gain.disconnect()}
    }
   }catch{}
 }
 function whaleSong(){
   if(!localEffectGain()||!notesContext)return;
   const a=notesContext;
   for(let [delay,hz,to]of [[.68,112,293],[1.51,220,104],[3.36,152,184],[6.4,148,94]]){
     let t=a.currentTime+delay,o=a.createOscillator(),v=a.createGain();
     o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(to,t+2.28);
     v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(.063,t+.52);v.gain.exponentialRampToValueAtTime(.0001,t+2.63);
     o.connect(v);v.connect(chimesOut());o.start(t);o.stop(t+2.65);o.onended=()=>{o.disconnect();v.disconnect()}
   }
 }
 function freshGreeting(){
    if(greetingMode||!active||!district||!q.has('start')||q.get('start')!=='1'||staging)return;
    greetingMode=true;invitation=true;panTime=0;beginStory.hidden=false;
    el.classList.add('starStart');zone.classList.add('starStart');
    root.querySelector('.trim').inert=true;clearKeys();halt();silence();notice();refreshDock();
    if(!inn){lightStage=2;night=1;dusk=0;wet=false;rain=0}
    sel('introHow').textContent=coarse?'摇杆行走':'WASD 行走';
    if(district.key==='VOW'){placeAt(district,633,0,district.heading-1.25,.282,1.084);tick=16.28}
    introCamera(0);render(0,true)
 }
 function introCamera(dt){
   if(!invitation||!district)return;
   panTime+=dt;let g=district;
   if(g.key==='VOW'){
      // Look across the open side of the causeway. Leave space for the inscription.
      const slim=small(),turn=reduced?0:.039*sin(panTime*.218);
      const [x,z]=g.flat(slim?4:-2,slim?629:625);
      const v=slim?1.38:1.09;
      Object.assign(cam,{x,z,y:g.level(628)+(slim?26:32),yaw:g.heading-(slim?1.44:1.152)+turn,pitch:slim?.029:.242+(reduced?0:.009*cos(.32*panTime)),fov:v});
      Object.assign(aim,cam)
   }
   let playingNow=sound()&&!(story&&band.locked);
   icon('earlySound',playingNow?'music':'mute',playingNow?'关闭声音':'开启声音',playingNow)
 }
 function startWalk(voice=true){
    if(!invitation)return;
    invitation=false;beginStory.hidden=true;el.classList.remove('starStart');zone.classList.remove('starStart');root.querySelector('.trim').inert=false;
    storeLocal(profileKey,getParty());
    if(district?.key==='VOW'){const g=district;placeAt(g,473,0,g.heading,.096,small()?1.33:1.112)}
    signals.clear();playNote(523,.5);playNote(784,.89,.116);
    notice();silence();canvas.focus({preventScroll:true});prev=performance.now();
    if(voice&&activeParty.length)setTimeout(()=>{if(district?.key==='VOW'&&!mini&&!partyPanel)travelSaying(district)},370);
    if(!reduced&&canvas.animate)canvas.animate([{opacity:.48},{opacity:1}],{duration:391});
    if(!activeParty.length)tell('点「敲风铃」，试试桥上的风铃。');
    try{let u=new URL(location.href);const z=new URLSearchParams(u.hash.slice(1));z.delete('start');u.hash=z;history.replaceState(null,'',u.href)}catch{}
 }
 function stopActivity(){
   if(!mini)return;
   if(mini.ink)closeInk();
   if(mini.spa)closeSpring();
   mini=null;activity.hidden=true;lightsBoard.hidden=true;lightsBoard.replaceChildren();el.classList.remove('inGame');
   zone.classList.remove('inGame');clearKeys();notice();silence();canvas.focus({preventScroll:true});prev=performance.now()
 }
 function gameHeading(name,line,n,d){
   sel('actName').textContent=name;sel('actText').textContent=line;
   const steps=sel('actSteps');steps.replaceChildren();if(n)for(let j=0;j<n;j++)steps.append(element('i',null,j<d?'lit':''))
 }
 function goodAt(k,d){
    const line=NIGHT_LINES[k],i={PINES:2,VOW:3,SUPPER:4}[d];
    return line?.[i]||({PINES:'看，它们全都飞回来了！',VOW:'就在那儿！看它的尾巴，星星都跟着亮了。',SUPPER:'你居然记得。坐过来，一起吃吧。',COURT:'这盏飞得最远。把你的那句话也带走了。',ASTRA:'我认得了。明年这时候，还来这里看吧。'})[d]
 }
 function remember(which,note){
    const ids=getParty();
    record[which]={pals:ids,date:Date.now(),note:String(note||'').slice(0,32)};
    storeLocal(recordKey,record);refreshDock();
 }
 function finished(note=''){
    if(!mini)return;
    const g=mini.g,kind=g.key;
    remember(kind,note);
    stopActivity();
    if(!inn&&kind!=='SUPPER'&&kind!=='PINES'){lightStage=2;wet=false;sync();labels()}
    if(!inn&&kind==='PINES'&&lightStage===0){lightStage=1;sync();labels()}
    lightShow={key:kind,age:.001};
    if(kind==='VOW'){
      placeAt(g,642,18,g.heading-1.58,.216,small()?1.29:1.126);signals.clear();
      lightShow={key:kind,age:.001};whaleSong()
    }
    if(kind==='COURT')aim.pitch=.68;
    if(kind==='ASTRA')aim.pitch=.59;
    if(kind==='PINES'){aim.yaw=cam.yaw+radians(g.heading+.48,cam.yaw);aim.pitch=.008}
    if(kind==='SUPPER')aim.pitch=-.051;
    cinema={g,life:0,limit:kind==='VOW'?17:kind==='PINES'?12:9.3};
    if(reduced)cinema=null;
    const d=performance.now();
    if(activeParty.length)speak(activeParty[0],goodAt(activeParty[0],kind),4100);
    else tell(laneMemory[kind][2],3900);
    setTimeout(()=>{if(active&&lightShow?.key===kind&&!partyPanel&&!mini&&!clean()&&performance.now()-d<6300)tell('手记收录了「'+laneMemory[kind][0]+'」',2900)},4370);
    for(const [i,f] of [392,523.25,659.25,784,1046.5].entries())playNote(f,1.5,i*.156,.068);
    if(!reduced&&sel('keeps').animate)sel('keeps').animate([{boxShadow:'0 0 0 transparent'},{boxShadow:'0 0 27px #ffd98c'},{boxShadow:'0 0 0 transparent'}],{duration:2100})
 }
 function followSky(dt){
   if(!cinema)return;
   let a=cinema,g=a.g,t=a.life+=dt;
   if(movingByHand()||heading||queue.length||district!==g||t>a.limit||auto||upstairs()){cinema=null;return}
   if(g.key==='VOW'){
      const v=clamp(t/2.65),b=t*.191-1.62;
      let target=-PI/2+.316*sin(b),pitch=.232+.137*sin(PI*t/17);
      aim.yaw=cam.yaw+radians(g.heading+target,cam.yaw)*clamp(.09+v*.18);
      aim.pitch=pitch;aim.fov=small()?1.36:1.14-.088*sin(PI*t/17)
   }
   if(g.key==='ASTRA')aim.pitch=.32+.33*sin(PI*t/a.limit);
   if(g.key==='COURT')aim.pitch=.23+.44*sin(PI*t/a.limit)
 }
 function movingByHand(){return moveInput()||contacts.size>0}
 function makeChoice(label,click,tag=''){
    const b=element('button',null,'pickOne');b.type='button';b.dataset.answer=tag;b.onclick=click;
    b.setAttribute('aria-label',label);b.append(element('span',label));options.append(b);return b
 }
 function chimes(){
    const game=mini,tones=['溪','风','星'],notes=[523.25,659.25,783.99],seed=(getParty().reduce((a,b)=>a+b,0)+Math.floor(tick))%3;
    game.seq=Array.from({length:3},(_,i)=>(abs(seed)+2*i)%3);
    const text='照这个顺序敲三下　'+game.seq.map(i=>tones[i]).join(' · ');
    gameHeading('叫醒星鲸',text,3,0);
    const keys=[];
    function ring(i,blink=true){
       let b=keys[i];if(!b)return;
       if(blink&&!reduced&&b.animate)b.animate([{transform:'rotate(-7deg)'},{transform:'rotate(6deg)',boxShadow:'0 0 22px #ffda84c7'},{transform:'rotate(0)'}],{duration:435});
       playNote(notes[i],1.25)
    }
    for(let i=0;i<3;i++){
      const b=makeChoice(tones[i],()=>{
        if(mini!==game||game.finished)return;
        ring(i);
        if(game.seq[game.count]===i){
           game.count++;
           gameHeading('叫醒星鲸',text,3,game.count);
           if(game.count===3){game.finished=true;setTimeout(()=>{if(mini===game)finished()},310)}
        }else{gameHeading('听，风铃在等「'+tones[game.seq[game.count]]+'」',text,3,game.count)}
      },String(i));
      b.classList.add('note'+i);
      const sign=document.createElement('span');sign.innerHTML='<svg viewBox="0 0 30 36"><path d="M7 16q2-2 2-6c0-8 12-8 12 0q0 4 3 6l2 3H4ZM15 2V0m0 19v6m-3 0h6l-1 9h-5Z"/></svg>';b.prepend(sign);keys.push(b)
    }
    game.seq.forEach((k,i)=>setTimeout(()=>{if(game===mini&&game.count===0)ring(k)},154+i*464))
 }
 function meal(){
    let game=mini;
    const guests=activeParty.length?getParty():[88,97];
    function serve(){
      const k=guests[game.count],r=travelers.get(k),dish=fav(k);
      let desc=game.count===0?'我想来份'+dish+'。你都饿了吧？':'轮到我啦。这盘'+dish+'归我，好不好？';
      gameHeading('给'+r.name+'上菜',desc,guests.length,game.count);options.replaceChildren();
      const choices=[dish,...['奶酪','饭团','蜜莓','香喷肉','苹果','中华肉包'].filter(d=>d!==dish).sort((a,b)=>a.localeCompare(b,'zh')).slice(game.count,game.count+2)];
      let spin=abs(k)%3;choices.push(...choices.splice(0,spin));
      for(let title of choices){
       let b=makeChoice(title,()=>{
         if(mini!==game||game.block)return;
         if(title!==dish){sel('actText').textContent='这份先放桌上吧。我在找'+dish+'。';playNote(294,.25);return}
         game.block=true;game.count++;
         if(signals.has(k))signals.get(k).wave=1.1;
         playNote(659,.57);playNote(880,.7,.13);
         gameHeading(r.name,goodAt(k,'SUPPER'),guests.length,game.count);
         setTimeout(()=>{if(mini===game){game.block=false;if(game.count===guests.length)finished(guests.map(fav).join('、'));else serve()}},930)
       },title);
       const im=new Image();im.alt='';im.src=ROAD_FOOD[title];b.prepend(im)
      }
    }
    serve()
 }
 function fireflies(){
   const game=mini;gameHeading('借三点萤火','点亮在草丛上方飞舞的三只萤火虫。',3,0);
   lightsBoard.hidden=false;lightsBoard.dataset.kind='fly';
   for(let [i,[x,y]] of [[21,43],[57,28],[75,49]].entries()){
     let spark=element('button');spark.style.left=x+'%';spark.style.top=y+'%';spark.style.animationDelay=-i*1.41+'s';spark.setAttribute('aria-label','萤火虫 '+(i+1));
     spark.innerHTML='<i></i><b></b><em></em>';
     spark.onclick=()=>{
       if(spark.disabled||mini!==game)return;
       spark.disabled=true;playNote([659,784,988][game.count],1.1);
       game.count++;gameHeading('借三点萤火',game.count===3?'松开手，抬头看。':'还差 '+(3-game.count)+' 点，萤火还在飞。',3,game.count);
       if(game.count===3)setTimeout(()=>{if(mini===game)finished()},390)
     };
     lightsBoard.append(spark)
   }
 }
 function constellate(){
   const game=mini;gameHeading('连成一条星轨','顺着光，从最亮的那颗开始。',5,0);
   lightsBoard.hidden=false;lightsBoard.dataset.kind='star';
   const list=[[19,38],[34,23],[51,35],[66,16],[80,30]],crew=[];
   let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');lightsBoard.append(svg);
   for(let [i,[x,y]]of list.entries()){
     let s=element('button');s.setAttribute('aria-label','星 '+(i+1));s.style.left=x+'%';s.style.top=y+'%';s.innerHTML=smallStar;
     s.className=i===0?'active':'';
     s.onclick=()=>{
       if(mini!==game||i!==game.count)return;
       playNote([392,493.88,587.33,739.99,880][i],1.3);
       s.disabled=true;s.className='link';game.count++;
       if(i>0){const l=document.createElementNS(svg.namespaceURI,'line');
       for(let [k,v]of Object.entries({x1:list[i-1][0],y1:list[i-1][1],x2:x,y2:y}))l.setAttribute(k,v);
       svg.append(l)}
       if(i===4)setTimeout(()=>{if(mini===game)finished()},680);
       else crew[i+1].className='active';
       gameHeading('连成一条星轨',i===4?'刚好够画一双翅膀。':'还有 '+(4-i)+' 颗。',5,i+1)
     };
     crew.push(s);lightsBoard.append(s)
   }
 }
 function wish(){
    gameHeading('写在灯上','想让风替你带走哪一句？');
    for(let s of ['一路平安','多见几次','明年再来'])makeChoice(s,()=>finished(s),s)
 }
 function startActivity(){
    if(dawnAction&&!mini&&active)return dawnAccept();
    if(!district||district.dawn||mini||!active)return;
    let g=district;
    if(lightShow&&lightShow.key===g.key&&lightShow.age<17){takeCard();return}
    clearFocus();showWays(false);clearKeys();halt();silence();notice();partyClose();menu.hidden=learn.hidden=true;
    if(story)tales.hidePop();speech.hidden=true;
    const [u,s]=g.local(cam.x,cam.z);
    if(g.key==='BATH'){openSpring(g);return}
    if(g.key==='VOW')placeAt(g,470,0,g.heading,.17,small()?1.3:1.108);
    else if(g.key==='ASTRA')placeAt(g,529,6,g.heading,.535,small()?1.41:1.17);
    else if(g.key==='SUPPER')placeAt(g,133,0,g.heading,-.063,small()?1.31:1.112);
    else if(g.key==='COURT')placeAt(g,376,0,g.heading,.082,small()?1.277:1.119);
    else placeAt(g,...viewFor(g));
    signals.clear();cinema=null;lightShow=null;mini={g,count:0};render(0);
    el.classList.add('inGame');zone.classList.add('inGame');activity.hidden=false;activity.dataset.kind=g.key;
    sel('actMark').textContent=g.title+'　·　'+g.sight;options.replaceChildren();lightsBoard.replaceChildren();
    ({PINES:fireflies,ASTRA:constellate,VOW:chimes,COURT:wish,SUPPER:meal})[g.key]()
 }
 function updateGame(dt){
    if(invitation||welcome||scenic||!active||staging)return;
    shoreButton();
    const hide=(!district||district.dawn)&&!dawnAction||!!mini||!!partyPanel||!menu.hidden||!navigatorList.hidden||!learn.hidden||!!heading||clean()||!!pageKey||!!focused||!!poseForPhoto;
    doScene.hidden=hide;
    if(!hide){
     const caption=dawnAction?dawnAction.label:lightShow&&lightShow.age<17?'一起留影':({PINES:'唤萤火',VOW:'敲风铃',ASTRA:'连星轨',COURT:'放天灯',SUPPER:'一起开饭',BATH:'选浴盐'})[district.key];
     if(doScene.lastElementChild.textContent!==caption)doScene.lastElementChild.textContent=caption
    }
    if(insideRoad!==!!district){
      insideRoad=!!district;
      if(district&&dt>0){
        const a=sel('arrival');a.querySelector('span').textContent=district.title;
        if(!reduced&&a.animate){a.hidden=false;let anim=a.animate([{opacity:0},{opacity:1,offset:.23},{opacity:1,offset:.65},{opacity:0}],{duration:2240});
        anim.onfinish=()=>a.hidden=true}
      }
    }
 }
 function showJournal(){
    if(!active||invitation)return;
    resetInvite();partyOpen(sel('journal'));let j=sel('journalList');j.replaceChildren();
    let n=0;
    for(const [key,a]of Object.entries(WALKWAYS)){
      if(!laneMemory[key])continue;
      let r=record[key];const got=!!r;let team=got?filterParty(r.pals).map(k=>displayName(travelers.get(k))).join('、'):'';
      const card=element('button');card.type='button';card.dataset.entry=key;
      if(got){n++;card.classList.add('signed')}
      const badge=element('i',got?'印':'',null);
      if(!got)badge.innerHTML=smallStar;
      let c=element('div');c.append(element('strong',a.title+(got?' · '+(team||'独行'):'')),element('small',laneMemory[key][got?2:1]+(got&&r.note?'　'+r.note:'')));
      card.append(badge,c,element('span',got?'重游':'前往'));
      card.onclick=()=>{
       partyClose();
       if(gates.some(g=>g.key===key))launchWay(key);
       else{ui.map();ui.openLane(key)}
      };j.append(card)
    }
    skyStory(j);bindMail(j);meetEntry(j);
    sel('journalLine').textContent=n===5?'五枚印记都在这里了。今夜，星鲸还会去木莲湖赴约。':'已经留下 '+n+' / 5 枚印记。集齐后，去湖畔赴最后一个约。';
    sel('againWhale').textContent=n===5?'赴湖畔之约':'去看星鲸';
    sel('againWhale').onclick=()=>{
        partyClose();
        if(n===5){
          if(lake)finale();else{ui.map();ui.finale()}
        }else if(gates.find(g=>g.key==='VOW'))launchWay('VOW');
        else{ui.map();ui.openLane('VOW')}
    }
 }
 function finale(){
   if(!lake||!active)return;
   clearKeys();halt();clearFocus();silence();showWays(false);
   if(boat())lakeWorld.row(false);
   district=region=null;lightStage=2;wet=false;night=1;dusk=rain=0;
   const target=grid.nearest(940,1339);
   cam.x=target[0];cam.z=target[1];cam.y=36;cam.yaw=-.334;cam.pitch=.205;cam.fov=small()?1.27:1.1;
   Object.assign(aim,cam);sync();loadArea(true);render(0);signals.clear();
   for(const [j,hz] of [392,523,659,784,988].entries())playNote(hz,2,j*.34);
   lakeConcert=0;whaleSong();
   if(activeParty.length)speak(activeParty[0],'从水车一路到这里。你听，五个地方的声音，它全记住了。',5750);
   else tell('五处灯火，今夜都落在湖里。',5160)
 }
 let lakeConcert=-1;
 function encore(m,dt){
    if(lakeConcert<0||!lake||district||boat()||scenic||invitation)return;
    const t=lakeConcert+=dt;if(t>54){lakeConcert=-1;return}
    let plane={point:(x,z,y)=>[1033+x,Math.max(80,y-27),1350-z*.795]};
    starWhale(m,plane,t*1.57,-1,0,reduced);
    for(let j=0;j<84;j++){
      let p=[702+420*sin(j+2.3)+t*1.2,5+(j*23.37+t*4)%275,456+693*(.5+.5*cos(j*134.1))],c=j%5?'#ffbf6b':'#87faff';
      m.card(c,p,5,8,1.06,1);m.halo(p,13,16,c,.79)
    }
 }
 sel('keeps').onclick=showJournal;sel('journalClose').onclick=partyClose;
 sel('goPhoto').onclick=()=>{partyClose();takeCard()};
 sel('doScene').onclick=startActivity;sel('stopGame').onclick=stopActivity;
 sel('earlySound').onclick=()=>{toggleMusic();notice()};
 sel('setOut').onclick=()=>startWalk();sel('selectFirst').onclick=()=>personCard(activeParty[0]||88);
  let cardBlob=null,cardName='';
 // Posed photographs use an ephemeral camera. A snapshot keeps the exact
 // heading, phase of the walk, sky, seating and framing the player chose.
 function grabPicture(){takeCard(true)}
 function lineupForPicture(){
   if(!activeParty.length)return null;
   const narrow=small(),duo=activeParty.length>1,districtWide=!!(district?.key==='VOW'&&lightShow||lakeConcert>=0);
   if(boat()){
     const b=lakeWorld.boat,d=narrow?30:18;
     Object.assign(cam,{x:b.x+d*sin(b.yaw),z:b.z+d*cos(b.yaw),y:b.y+24,yaw:b.yaw,pitch:-.093,fov:narrow?1.389:1.123});
     return null
   }
   if(upstairs()){
     const angle=2*Math.atan(34/(67*innerWidth/innerHeight));
     Object.assign(cam,{x:523,z:248,y:98.5,yaw:0,pitch:-.153,fov:narrow?clamp(angle,1.48,1.96):1.217});
     return duo?[[narrow?538:544,181],[narrow?508:502,181]]:[[523,181]]
   }
   const yaw=cam.yaw;
   const mobileArc=tan(cam.fov*.5)*innerWidth/innerHeight;
   const reach=narrow?max(105,duo?35/mobileArc:68):districtWide?114:90;
   const shots=districtWide?[0]:[0,.29,-.29,.60,-.60,.98,-.98,1.54,-1.54,2.16,-2.16,PI];
   for(const angle of shots){
     const a=yaw+angle,dx=-sin(a),dz=-cos(a);
     for(const dist of [reach,reach*.87,reach*.75,reach*.63,reach*.515]){
       if(dist<43)continue;
       const span=duo?clamp(dist*mobileArc*.49,15,22):0;
       if(duo&&dist*mobileArc<span+12)continue;
       const points=activeParty.map((k,i)=>[cam.x+dx*dist-dz*span*(i?-1:1),cam.z+dz*dist+dx*span*(i?-1:1)]);
       if(points.some(([x,z])=>!grid.walk(x,z)||!grid.clear(cam.x,cam.z,x,z)))continue;
       cam.yaw=a;
       if(!districtWide)cam.pitch=clamp(atan2(grid.stepLevel(...points[0])+25-cam.y,dist),-.31,.19);
       return points
     }
   }
   return null
 }
 function takeCard(candid=false,pose=0){
   if(restoringView)return;
   if(!active||!controller||partyPanel||photoPending||!bookImage.naturalWidth)return;
   if(finderOpen())endFinder();
   previewLetter=null;dawnPicturePose=pose;
   sel('downloadFilm').textContent=candid||!activeParty.length?'保存原图':'存下合影';
   if(invitation)startWalk(false);
   const artShot=!!mini?.ink;
   if(mini&&!artShot)stopActivity();
   clearFocus();showWays(false);clearKeys();halt();notice();silence();speech.hidden=true;
   poseForPhoto=!candid;
   const original={...cam},snapShow=lightShow,previousPals=new Map([...signals].map(([k,v])=>[k,{...v}])),main=activeParty.map(k=>travelers.get(k));
   const wide=innerWidth/innerHeight,ratio=candid||small()?1:wide>2.15?2.08/wide:1;
   const h=max(2,round(min(2064,2560/wide,Math.sqrt(3680000/wide)))),w=max(2,round(h*wide));
   let film=sel('film'),out=film.getContext('2d'),X=round(w*ratio),slim=wide<.85,b=round(min(X,h)*.023),pad=round(min(X,h)*.164);
   try{
     if(!flat)controller.resize(w,h);
     if(!candid&&!artShot&&main.length&&!boat()&&!upstairs()){
      cam.fov=small()?1.3:1.112;cam.pitch=lightShow?.key==='VOW'||lakeConcert>=0?.126:-.005;
     }
     if(!candid&&district?.key==='VOW'&&lightShow){
       const g=district,[x,z]=g.flat(6,635);
       Object.assign(cam,{x,z,y:g.level(635)+g.y+34,yaw:g.heading-(small()?1.636:1.513),pitch:small()?.066:.19,fov:small()?1.465:1.174});
       lightShow={...lightShow,age:8.47}
     }
     photoTargets=!candid&&!artShot?lineupForPicture():null;
     render(0,true);
     film.width=X+2*b;film.height=h+b*2+pad;
     out.fillStyle='#f6edda';out.fillRect(0,0,film.width,film.height);
     out.drawImage(sceneSurface,Math.floor((w-X)/w*sceneSurface.width/2),0,round(sceneSurface.width*ratio),sceneSurface.height,b,b,X,h);
     const Y=b+h+.55*pad;
     const face='"Songti SC","Noto Serif CJK SC",serif',s=slim?pad*.265:pad*.285;
     out.textBaseline='middle';out.textAlign='left';out.fillStyle='#283533';out.font='600 '+s+'px '+face;
     const pictured=artShot?[...mini.party]:photoSubjects(ratio);
     const who=pictured.map(k=>displayName(travelers.get(k))).join('、')||(artShot?'我':'沿途风景');
     const name=artShot?'木莲湖 · 湖上烟花':boat()?'木莲湖 · 泛舟':upstairs()?'林间酒馆 · 阁楼':district?.title||ui.name;out.fillText(name,2.25*b,Y-.17*pad,X*.60);
     out.font='400 '+pad*.172+'px "PingFang SC",system-ui,sans-serif';
     out.fillStyle='#7d6145';out.fillText(who+'　·　'+(artShot?'星夜':sel('hour').textContent),2.25*b,Y+.164*pad,X*.63);
     const x=film.width-2*b-.34*pad,y=Y-.02*pad;
     out.save();out.translate(x,y);out.rotate(-.102);out.strokeStyle='#aa5135';out.fillStyle='#aa5135';out.lineWidth=max(1,pad*.018);
     out.beginPath();out.rect(-.333*pad,-.333*pad,pad*.666,pad*.666);out.stroke();
     out.textAlign='center';out.font='600 '+pad*.233+'px '+face;
     out.fillText('星灯',0,-pad*.119);out.fillText('同行',0,pad*.14);out.restore();
     let n=Object.keys(WALKWAYS).filter(k=>laneMemory[k]&&record[k]).length;
     for(let i=0;i<5;i++){
       out.save();out.fillStyle=i<n?'#b98039':'#d6c9ae';out.translate(x-pad*(.62+i*.19),Y);out.rotate(PI/4);out.fillRect(-.047*pad,-.047*pad,.094*pad,.094*pad);out.restore()
     }
     cardName='星灯同行-'+name+'-'+who+'.png';cardBlob=null;sel('downloadFilm').disabled=true;
     reviewPicture(name,pictured,artShot?'ink':candid?'snap':'pose');
     const print=unframed;
     partyOpen(sel('memo'));sel('shareFilm').hidden=true;
     film.toBlob(b=>{
       if(unframed!==print||previewLetter)return;
       cardBlob=b;sel('downloadFilm').disabled=!b;
       if(!b)return;
       try{const file=new File([cardBlob],cardName,{type:'image/png'});sel('shareFilm').hidden=!navigator.canShare?.({files:[file]})}catch{}
     },'image/png')
   }catch{tell('这张没有拍好。再按一次留影。')}
   finally{photoTargets=null;poseForPhoto=false;lightShow=snapShow;signals=previousPals;Object.assign(cam,original);screenW=0;size();render(0,true)}
 }
 sel('outFilm').onclick=()=>{if(previewLetter)showLetter(previewLetter);else partyClose()};
 sel('downloadFilm').onclick=()=>{
   if(!cardBlob)return;
   const a=element('a'),url=URL.createObjectURL(cardBlob);
   a.download=cardName;a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),32000)
 };
 sel('shareFilm').onclick=()=>{if(cardBlob)navigator.share?.({title:'星灯同行',files:[new File([cardBlob],cardName,{type:'image/png'})]}).catch(()=>{})};

// Invitations carry only the scene, time of day, weather and the two actor numbers.
// A recipient keeps their own stamps, outfits and conversations.
const inviteField=sel('inviteLink'),copyInvite=sel('copyInvite');
let copyAgain;
function inviteURL(){
 const site=new URL(STAR_BASE);
 const qs=new URLSearchParams({map:id,time:String(inn&&!district?2:worldHour()),pals:getParty().join(',')});
 if(morningLight())qs.set('morning','1');
 if(wet)qs.set('sky','1');
 if(district)qs.set('trail',district.key);
 site.hash=qs.toString();return site.href
}
function resetInvite(){
 clearTimeout(copyAgain);copyInvite.textContent='复制邀请';inviteField.hidden=true;inviteField.value='';
 copyInvite.title='复制链接，带朋友去同一个地点'
}
function openInvite(){
 const url=inviteURL();
 function fallback(){
    inviteField.hidden=false;inviteField.value=url;inviteField.focus({preventScroll:true});inviteField.select();
    let ok=false;try{ok=document.execCommand('copy')}catch{}
    if(ok){copied();return}
    copyInvite.textContent='长按复制'
 }
 function copied(){
   clearTimeout(copyAgain);inviteField.hidden=true;copyInvite.textContent='已复制';playNote(880,.55);
   copyAgain=setTimeout(resetInvite,2800)
 }
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).then(copied,fallback);
 else fallback()
}
copyInvite.onclick=openInvite;inviteField.onclick=()=>inviteField.select();


  // A walk uses a shared, overlapping section of road. While this half is still live
 // we warm the next renderer and move the eye, held keys and companions in a single handoff.
 const hosted=window.parent!==window&&q.has('shell');
 const hostMsg=(type,obj={})=>{if(hosted)parent.postMessage({star:'loom-v1',type,id,...obj},location.protocol==='file:'||location.origin==='null'?'*':location.origin)};
 let prepared='',preparing='',lockTime=0,lastD=0,gliding=0,waitingSince=0,stampTime=0,remotePad=false,oldPad=0;
 let warmMoving=0;
 function releaseWarm(){
   if(!hosted||staging||held||inTransit||(!preparing&&!prepared))return;
   preparing=prepared='';warmMoving=0;lastD=district?.forward(cam.x,cam.z)||0;hostMsg('drop')
 }
 staging=hosted&&q.has('warm');
 function easeThrough(dx,dz){
    if(!grid||(!dx&&!dz)||boat()||upstairs())return [dx,dz];
    const length=hypot(dx,dz);
    if(district?.campus&&typeof homeDoorStep==='function')return homeDoorStep(dx,dz,district,...district.local(cam.x,cam.z))||[dx,dz];
    for(const g of gates){
     if(g.vistaOnly||g.dawn&&!g.threshold&&(district!==g||g.room))continue;
     const d=g.forward(cam.x,cam.z),[u,s]=g.local(cam.x,cam.z);
     if(d<(g.room?-228:-(g.leadOut||143))||d>g.L||d>=0&&(abs(u)>g.lane(u,s)+3||district&&district!==g))continue;
     const ahead=dx*g.dx+dz*g.dz,lateral=-dx*g.dz+dz*g.dx,straight=abs(ahead)/length;
     // Give the posts a wider berth only when the heading intersects
     // the entrance. Sideways motion stays independent of the guide.
     const onStairs=g.entry?.steps&&d<0&&-d<=g.entry.bottom-g.z+5&&abs(u)<=g.entry.span-6+.02;
     const aimed=g.room&&d*ahead<0&&straight>.75&&abs(u)<114&&
       (abs(u-d*lateral*g.sign/ahead)<g.width+15||onStairs&&ahead>0&&abs(lateral)<.29*straight*length);
     const leavingNorth=g.road==='north'&&d<0&&ahead<0&&straight>.73&&abs(u-d*lateral*g.sign/ahead)<g.width+12;
     if(straight<.51||d<0&&!aimed&&!leavingNorth&&(d< -(ahead<0?g.leadOut||143:143)||ahead<0&&(!g.apron&&g.road!=='hallway'||abs(u)>g.width+4)||abs(u)>g.width+min(48,10-d*.60)))continue;
     // Sample the visible edges ahead. Begin easing toward a narrowing bridge
     // before the character reaches a rail, cliff or door jamb.
     const dir=Math.sign(ahead)*g.sign,side=Math.sign(u||lateral*g.sign)*g.sign;
     // Preserve speed along the tea table and the round obstacle in the practice yard.
     // A deliberate side step stays manual. Don't pull people in from another path.
     const roundHall=g.road==='hallway'&&cam.z>322&&ahead<0;
     if(roundHall&&straight>.61){
       const across=u,radius=30.35;
       const toCentre=(g.z-400-s)*Math.sign(ahead);
       if(toCentre<76&&toCentre> -radius){
         const out=Math.sign(across||-lateral||1);
         const slope=lateral*out/abs(ahead);
         let tangent=slope;
         for(const reach of [2,4,8,11,15,19,23,28,33,38,44,51,59,66,74]){
           const offset=toCentre-reach;
           if(abs(offset)>radius)continue;
           tangent=max(tangent,(Math.sqrt(radius**2-offset**2)-abs(across))/reach)
         }
         if(tangent>slope+.002){
           const amount=g.smooth(.61,.8,straight)*g.smooth(76,42,toCentre);
           const delta=out*abs(ahead)*(slope+(min(1.65,tangent)-slope)*amount);
           const r=length/max(.001,hypot(ahead,delta));
           return [(ahead*g.dx-delta*g.dz)*r,(ahead*g.dz+delta*g.dx)*r]
         }
       }
     }


     let slope=lateral*side/abs(ahead),limit=slope;
     for(let reach of [3,7,12,19,28,39,53,69,87,108,130,153,179]){
       const t=s+dir*reach,z=max(0,min(g.L,t));
       const plane=d+Math.sign(ahead)*reach;
       if(plane<0&&!g.apron)continue;
       let width=plane<0?g.apron(-plane,side):g.lane(u,z);
       if(g.key==='PINES'&&z>=406&&z<640&&u<0)width=min(width,60);
       if(g.key==='COURT'&&z>=235&&z<g.L-235)width=min(width,71);
       if(g.threshold&&plane>=0)width=g.width+Math.min(39,max(0,plane-6)*.62);
       const margin=min(6.6,width*.22);
       const edge=width-margin;
       const bias=reach<29?0:(reach-29)*.27;
       limit=min(limit,(edge+bias-abs(u))/max(reach,abs(ahead)))
     }
     // A gentle lateral correction keeps walking speed constant. Strafing
     // stays manual so a player can step up to a window or turn around.
     if(limit>=slope-.001)continue;
     const sweep=aimed&&abs(u)>18?(d>0?2.3:1.36):.94;
     const adjust=(max(-sweep,limit)-slope)*g.smooth(.51,.76,straight);
     if(adjust>=0)continue;
     const crossed=(slope+adjust)*abs(ahead)*side;
     const scale=length/max(.001,hypot(crossed,ahead));
     return [(ahead*g.dx-crossed*g.dz)*scale,(ahead*g.dz+crossed*g.dx)*scale]
    }
    return [dx,dz]
 }
 function trailOptions(holder){
    const g=district;
    if(g.campus||g.vistaOnly)return schoolWays(g,holder);
    const options=[['home',g.dawn?g.exit:roadName(id),g.dawn?'从来时的门出去':'从'+g.gateName+'回去',()=>walkBeyond(g,true)],
      ['sight',g.sight,'一起'+g.activity,()=>beginPass(g,true)]];
    if(g.next)options.push(['through',roadName(g.next[0]),'从'+g.next[8]+'进去',()=>walkBeyond(g,false)]);
    for(let [k,label,desc,fn]of options){
      const b=document.createElement('button');b.type='button';b.dataset.road=k;
      b.innerHTML=roadWalk+'<span><strong>'+label+'</strong><small>'+desc+'</small></span>'+roadArrow;
      b.onclick=()=>{showWays(false);clearKeys();clearFocus();halt();silence();fn()};
      holder.append(b)
    }
 }
 function guideAlong(g,end,title,pathAction,angle,pitch,mode){
    const [u,t]=g.local(cam.x,cam.z);
    const coords=g.along(end);
    let dest=grid.nearest(...coords,53);
    if(!dest||!moveTo(...dest,true))return false;
    const d=g.forward(cam.x,cam.z);
    if(d<-6&&end>5){
      const first=grid.old.nearest(...g.along(-39),41);
      if(first){
        const steps=grid.old.path(cam.x,cam.z,...first);
        if(steps.length)queue=[...steps,g.along(0),...grid.path(...g.along(0),...dest)]
      }
    }
    heading={key:g.road,title,pathAction,angle,pitch,trail:g,mode};way.dataset.leading='1';
    sel('walkTo').textContent='去'+title;sel('progress').hidden=false;lastLeft=-1;nearRoad=null;signpost.hidden=true;
    aim.fov=small()?1.26:1.11;aim.pitch=.016;
    updateRoad();canvas.focus({preventScroll:true});return true
 }
 function beginPass(g,newHeading=false){
    if(g.campus)return schoolLead(g,g.view,g.title);
    if(g.vistaOnly)return launchWay(g.key);
    if(g.dawn){
      const end=g.key==='CORRIDOR'?g.L-22:g.at;
      if(!guideAlong(g,end,g.sight,'sight',g.heading,g.view[3]))launchWay(g.key,[end,0,g.heading,g.view[3]]);
      return
    }
    let [t,u,yaw,pitch]=viewFor(g);
    if(!newHeading&&g.idx&&g.next){t=g.at+104;yaw=g.angle;pitch=.02}
    const end=g.idx?g.L-t:t;
    if(!guideAlong(g,end,g.sight,'sight',yaw,pitch))tell('稍微靠路中间一点，再点问路。')
 }
 function walkBeyond(g,back,slow=0){
    showWays(false);clearFocus();halt();clearKeys();silence();notice();
    if(g.vistaOnly){if(back)finishVista();else launchWay(g.key);return}
    if(g.campus)return schoolWalk(g,back);
    if(g.dawn){if(back)return dawnLeave(g);guideAlong(g,g.forward(cam.x,cam.z)>g.at+40?g.L-30:g.at,g.sight,'sight',g.heading,g.view[3]);return}
    if(!g.next&&!back){if(g.forward(cam.x,cam.z)<118){beginPass(g);return}back=true}
    const end=back?-69:g.L-8;
    const k=back?id:g.next[0];
    if(!guideAlong(g,end,roadName(k),'end',g.angle,0,back?'back':'through'))tell('先沿着路走到正中间。')
 }
 function moveState(g){
    const [u,s]=g.local(cam.x,cam.z);
    const delta=radians(cam.yaw,g.heading);
    let state={map:g.next[0],id,road:g.key,s,u,yaw:delta,pitch:cam.pitch,fov:cam.fov,
      bias:radians(aim.yaw,cam.yaw),aimPitch:aim.pitch,aimFov:aim.fov,
      time:worldHour(),morning:morningLight(),sky:+wet,clock:tick,roll,carry,step,lift,
      keys:[...keys],stick:[...joystick],walking:heading?.mode||'',dest:queue.length?g.local(...queue[queue.length-1]):null,
      music:sound()?1:0,mix:dialValues(),pals:getParty(),show:lightShow?{...lightShow}:null};
    if(extraWalkingState)state.extra=extraWalkingState(g);
    if(!hall&&story)state.walk=tales.serialize();else if(q.has('walk'))state.walk=q.get('walk');
    if(lake)state.lotus=lakeWorld.serial();else if(q.has('lotus'))state.lotus=q.get('lotus');
    if(farm){state.tea=farmState.tea;state.cup=farmState.cup;state.reply=Number(!!farmState.reply);state.visits=farmState.teaGiven;state.pose=farmState.pose}
    else for(let key of ['tea','cup','reply','visits','pose'])if(q.has(key))state[key]=q.get(key);
    return state
 }
 function pendingURL(s,warm=false){
   const url=new URL(ui.names[s.map].file,location.href);
   const qs=new URLSearchParams({eye:1,trail:s.road,loc:[s.s,s.u,s.yaw,s.pitch,s.fov].map(n=>n.toFixed(5)).join(','),
     time:s.time,sky:s.sky,music:s.music,mix:s.mix.join('-'),from:id,pals:s.pals.join(',')});
   for(let k of ['tea','cup','reply','visits','pose','lotus','walk'])if(s[k]!=null)qs.set(k,s[k]);
   if(s.morning)qs.set('morning',1);
   if(warm){qs.set('shell',1);qs.set('warm',1)}
   else qs.set('continue','1');
   url.hash=qs.toString();return url
 }
 function mixVolume(gain){
   if(hall){
    if($('bgm'))$('bgm').volume=.35*gain;
    if($('shower'))$('shower').volume=rain*.20*gain;
   }else band.duck(gain)
 }
 function moveOver(g){
    if(inTransit||held||staging||!g?.next)return;
    const state=moveState(g);
    if(prepared===g.key&&hosted){
      inTransit=true;mixVolume(.15);
      hostMsg('cross',{state});
      setTimeout(()=>{if(inTransit&&!held){inTransit=false;prepared=preparing='';mixVolume(1)}},1400);
    }else{
      inTransit=true;
      const u=pendingURL(state);
      if(hosted)u.hash+='&shell=1';
      mixVolume(.08);location.replace(u.href);
      setTimeout(()=>{if(!held&&inTransit){inTransit=false;mixVolume(1)}},8000)
    }
 }
 function crossingStep(dt){
    if(staging||inTransit||held||!dt||welcome||scenic||invitation||partyPanel||mini||cinema)return;
    if(gliding>0){gliding-=dt;if(gliding<=0&&!moveInput())halt()}
    const g=district;
    if(!g?.next||paused()||!active){
       if(!g?.next)releaseWarm()
       return
    }
    let d=g.forward(cam.x,cam.z),move=d-lastD;lastD=d;
    if(preparing||prepared){
      if((preparing||prepared)!==g.key||d<g.L*.225)releaseWarm();
      else if(move>.01)warmMoving=performance.now();
      else if(performance.now()-warmMoving>16500&&d<g.L*.63)releaseWarm()
    }
    if(performance.now()<lockTime||(!walkLevel&&!queue.length&&!moveInput()))return;
    // Prefetch well before the far edge; don't preload if the player simply opened a vista.
    if(hosted&&d>g.L*.315&&move>.08&&preparing!==g.key&&prepared!==g.key){
      const state=moveState(g);
      preparing=g.key;prepared='';warmMoving=waitingSince=performance.now();
      hostMsg('prepare',{road:g.key,map:state.map,url:pendingURL(state,true).href})
    }
    const pass=g.key==='PINES'?.685:.661;
    if(d>=g.L*pass&&prepared===g.key&&(move>.008||queue.length))moveOver(g);
    else if(d>=g.L-98&&move>0&&(!hosted||performance.now()-waitingSince>9400||!preparing))moveOver(g);
    else if(d>=g.L-10){if(prepared!==g.key)moveOver(g)}
 }
 function receiveWalk(s){
    const g=gates.find(g=>g.key===s.road);
    if(!g||!g.next||g.next[0]!==s.id||s.map!==id||!active)return;
    dawnMorning=!!s.morning;
    if(inn)innHour=s.time;
    if(!inn){lightStage=s.time;night=+(s.time===2);dusk=+(s.time===1)}
    wet=!!s.sky;rain=+wet;
    tick=s.clock;roll=s.roll;step=s.step;carry=s.carry;
    clearKeys();halt();showWays(false);clearFocus();notice();silence();
    staging=false;inTransit=held=false;
    placeAt(g,s.s,s.u,g.heading+s.yaw,s.pitch,s.fov);
    lift=s.lift;aim.yaw=cam.yaw+s.bias;aim.pitch=s.aimPitch;aim.fov=s.aimFov;
    lightShow=s.show;loadWalkingState(s,g);carryDials(s.mix);
    if(s.walking==='through'&&g.forward(cam.x,cam.z)>5)walkBeyond(g,true);
    else if(s.dest&&s.dest.every(Number.isFinite)){
       const [u,t]=s.dest;let z=clamp(t,4,g.L-4);
       if(hypot(t-s.s,u-s.u)>4)moveTo(...g.flat(u,z),false)
    }
    for(let k of s.keys)keys.add(k);
    if(s.stick.some(v=>v!==0)){joystick=s.stick;remotePad=true;oldPad=performance.now()}
    lockTime=performance.now()+235;lastD=g.forward(cam.x,cam.z);
    mixVolume(1);if(!hall){if(s.music!==+band.on)band.set(!!s.music);if(s.music)band.listen()}
    else if(s.music!==+sound())toggleMusic();
    how.classList.add('hide');prev=performance.now();render(0);
    const curtain=ui.find('pass');document.documentElement.classList.remove('onRoad');curtain.hidden=true;
    const hash=new URLSearchParams(location.hash.slice(1));hash.delete('warm');hash.set('loc',[s.s,s.u,s.yaw,s.pitch,s.fov].join(','));
    try{history.replaceState(history.state,'','#'+hash)}catch{}
    requestAnimationFrame(()=>hostMsg('painted',{map:id,road:g.key}))
 }
 if(hosted){
   addEventListener('message',ev=>{
     if(ev.source!==parent||ev.data?.star!=='loom-v1')return;
     const {type,road,state}=ev.data;
     if(type==='warmed'&&preparing===road){prepared=road;preparing=''}
     if(type==='retry'){preparing=prepared=''}
     if(type==='cross')receiveWalk(state);
     if(type==='deactivate'){held=true;inTransit=false;mixVolume(0)}
     if(type==='activate'){
       held=staging=false;prev=performance.now();canvas.focus({preventScroll:true});mixVolume(1)
     }
     if(type==='drive'&&(remotePad||ev.data.stick.some(Boolean))){joystick=ev.data.stick;oldPad=performance.now();if(!joystick.some(Boolean))remotePad=false}
     if(type==='release'){keys.delete(ev.data.code)}
     if(type==='pause-input'){clearKeys();remotePad=false}
   });
   addEventListener('keyup',e=>{if(inTransit||held)hostMsg('release',{code:e.code})},true);
 }
 function streetUp(){
   if((q.has('person')||farm&&q.has('focus'))&&!staging)requestAnimationFrame(routeFromHash);
   if(!hosted)return;
   if(staging){mixVolume(0);setTimeout(()=>{if(staging)mixVolume(0)},200)}
   hostMsg('ready',{warm:staging,road:district?.key,map:id})
 }


// A route to the earlier standalone files. The shell owns the return controls.
 const albumView=sel('album'),folio=sel('folioGrid'),edition=STAR_EDITION;
 const works={pair:['柯鲁与戮路库','摸头互动',88,97],sun:['戮路库 · 猎阳','早期互动立绘',97],model:['猎阳 · 立体模型','拖动转向与缩放',97]};
 const hasPage=k=>Object.hasOwn(edition.native,k);
 const pageTitle=k=>works[k]?.[0]||travelers.get(+k)?.name||'';
 const profileSvg='<svg viewBox="0 0 24 24" fill="none"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM8 17c.5-3.6 7.5-3.6 8 0"/><circle cx="12" cy="9.5" r="2.65"/></svg>';
 const recentKey='elias.starlit.lastfolio';
 let pageKey='',returnPage=null,albumExtras=false,routedPage=false;
 // Until the separate WebP arrives, use the walking sprite already in memory.
 let thumbSheet=null;
 function warmThumbs(){
   if(edition.build!=='web'||thumbSheet)return thumbSheet;
   const sheet=thumbSheet=new Image();
   sheet.decoding='async';
   sheet.onerror=()=>{if(thumbSheet===sheet)thumbSheet=null};
   sheet.src=edition.faces;
   return sheet
 }
 for(const id of ['albumStart','albumBtn','albumLink']){
   const button=sel(id);
   button.addEventListener('pointerenter',warmThumbs,{passive:true});
   button.addEventListener('focus',warmThumbs);
   button.addEventListener('pointerdown',warmThumbs,{passive:true})
 }
 function portraitDisc(k,tag='span'){
   const t=travelers.get(+k),node=element(tag,null,'folioFace');
   if(!t)return node;
   const a=edition.heads[knownLook(t).key];
   const sheet=warmThumbs();
   if(a===undefined||sheet&&!sheet.naturalWidth){
     const preview=face(t,50);
     preview.style.cssText='display:block;width:100%;height:100%;border-radius:inherit;image-rendering:pixelated;transition:opacity .18s';
     node.append(preview);
     if(a!==undefined&&sheet)sheet.addEventListener('load',()=>{
       preview.style.opacity='0';setTimeout(()=>preview.remove(),210)
     },{once:true})
   }
   if(a!==undefined){
    node.style.backgroundImage='url("'+edition.faces+'")';
    node.style.backgroundPosition=(a%10/9*100)+'% '+(Math.floor(a/10)/9*100)+'%';
   }
   return node
 }
 function albumTile(k){
   const n=element('button',null,'folioTile'),r=travelers.get(+k),other=works[k];
   n.dataset.page=String(k);n.setAttribute('aria-label','打开'+pageTitle(k)+(r?'个人页':''));
   const img=element('div',null,'porcelain');
   if(other)for(const v of other.slice(2))img.append(portraitDisc(v));else img.append(portraitDisc(k));
   if(r&&together(+k)){img.append(element('em','同行'))}
   n.append(img,element('strong',pageTitle(k)),element('small',other?.[1]||r?.job));
   n.onclick=()=>openNative(k);return n
 }
 function buildAlbum(extras=albumExtras,reset=false){
   const y=reset?0:folio.scrollTop;albumExtras=extras;
   sel('alsoPages').setAttribute('aria-pressed',String(extras));
   sel('allPages').setAttribute('aria-pressed',String(!extras));
   folio.classList.toggle('extra',extras);
   const list=extras?Object.keys(works):preloadOrder.filter(hasPage);
   folio.replaceChildren(...list.map(albumTile));folio.scrollTop=y;
   let last=safeRead(recentKey,'');sel('lastPage').hidden=!hasPage(last);
   if(hasPage(last)){
    sel('lastPage').textContent='上次 · '+pageTitle(last);
    sel('lastPage').onclick=()=>openNative(last)
   }
   sel('albumInfo').hidden=hasPage(last);
   sel('albumInfo').textContent=extras?'三份早期作品':'点肖像，打开个人页'
 }
 function openAlbum(extras=false){
   if(!active||pageKey||inTransit||held)return;
   if(mini)stopActivity();
   albumExtras=extras;partyOpen(albumView);buildAlbum(extras,true)
 }
 sel('albumStart').onclick=()=>openAlbum();
 sel('albumBtn').onclick=()=>openAlbum();
 sel('allPages').onclick=()=>buildAlbum(false,true);sel('alsoPages').onclick=()=>buildAlbum(true,true);
 sel('albumStart').insertAdjacentHTML('afterbegin',profileSvg);
 sel('albumBtn').insertAdjacentHTML('afterbegin',profileSvg);
 sel('albumLink').onclick=()=>openNative(selectedFriend);
 sel('allPals').onclick=()=>personCard(selectedFriend);
 sel('bookBack').onclick=partyClose;
 albumView.addEventListener('click',e=>{if(e.target===albumView)partyClose()});
 function directPageURL(key){
   const p=edition.build==='elias'?edition.native[key]:'people/p'+key+'.html';
   const url=new URL(p,edition.build==='bag'?STAR_BASE:location.href);
   if(edition.build==='web'||edition.build==='bag')url.searchParams.set('v',edition.rev[key]);
   return url.href
 }
 function openNative(key){
   key=String(key);
   if(!hasPage(key)||pageKey||staging)return false;
   if(active){clearKeys();halt();silence();notice()}
   if(document.pointerLockElement)document.exitPointerLock?.();
   const before=document.activeElement,focusedWidget=root.activeElement;
   const cover=document.createElement('section'),under=[...document.body.children].filter(x=>x instanceof HTMLElement&&!['SCRIPT','STYLE','TEMPLATE'].includes(x.tagName)&&!x.inert);
   pageKey=key;cover.id='reading';cover.setAttribute('aria-label',pageTitle(key));cover.setAttribute('role','dialog');cover.setAttribute('aria-modal','true');
   cover.style.cssText='all:initial;display:block;position:fixed;inset:0;z-index:2147483646;background:#0d1b25;color:#faedcc;font-family:system-ui,sans-serif;pointer-events:auto;';
   const r=cover.attachShadow({mode:'open'});
   r.innerHTML=edition.wrap;
   const by=k=>r.getElementById(k),back=by('from'),wait=by('waiting');
   let closed=false,done=false,frame=null,timer;
   document.body.append(cover);for(let o of under)o.inert=true;
   const target=directPageURL(key);
   // Keep the original's own controls. Only a direct gesture may also
   // enter browser fullscreen. The page always fills the available viewport.
   function immersive(){
     if(document.fullscreenElement||document.webkitFullscreenElement||!navigator.userActivation?.isActive)return;
     try{
       const on=cover.requestFullscreen?cover.requestFullscreen({navigationUI:'hide'}):cover.webkitRequestFullscreen?.();
       on?.catch(()=>{})
     }catch{}
   }
   by('waitingName').textContent=pageTitle(key);
   const emblem=portraitDisc(works[key]?.[2]||+key);by('crest').appendChild(emblem);
   function launch(){
     done=false;wait.hidden=false;by('retry').hidden=true;by('hint').textContent='正在翻开这一页';
     frame?.remove();frame=null;
     if(edition.build==='bag'&&!navigator.onLine){failed();return}
     const node=element('iframe');frame=node;
     node.allow='autoplay; fullscreen';node.title=pageTitle(key)+' · 个人页';
     node.referrerPolicy='no-referrer';node.id='folioSource';
     if(key==='201'||key==='202')node.name='starlit-manor';
     node.onload=()=>{
       if(closed||frame!==node)return;
       if(edition.build==='web'){
         try{
           if(!node.contentDocument?.title||/Page not found|404|Site not found|^Error/i.test(node.contentDocument.title))throw Error('empty');
         }catch(e){failed();return}
       }
       readyPage()
     };
     node.onerror=failed;
     clearTimeout(timer);timer=setTimeout(()=>{if(!done&&!closed){by('hint').textContent='这页的画幅较大，仍在加载';by('retry').hidden=false}},13000);
     node.src=target;by('viewport').prepend(node)
   }
   function readyPage(){
     if(done||closed)return;done=true;clearTimeout(timer);storeLocal(recentKey,key);
     wait.hidden=true;frame.focus({preventScroll:true})
   }
   function failed(){if(!closed){clearTimeout(timer);by('hint').textContent=edition.build==='bag'?'随身版需要联网翻开个人页。也可以用离线完整版。':'暂时没能打开，请重试。';by('retry').hidden=false}}
   function onPageEvent(ev){
     if(frame&&ev.source===frame.contentWindow&&ev.data?.star==='folio-back'){
        if(!['201','202'].includes(key)||typeof ev.data.state!=='string')return;
        const q0=new URLSearchParams(ev.data.state.slice(0,512)),f=q0.get('focus');
        if(!['farmer','host','pig'].includes(f))return;
        // The original "back to manor" command deliberately goes to the farm.
        // The separate left-edge control still restores the exact previous view.
        const out=new URL(ui.names.FARM.file,location.href);
        const fields=new URLSearchParams({eye:1,focus:f,music:q0.get('music')==='0'?0:1,pals:getParty().join(','),time:inn?2:lightStage,sky:+wet});
        if(hosted)fields.set('shell','1');
        for(let a of ['tea','cup','pose','visits','reply'])if(q0.has(a))fields.set(a,q0.get(a));
        for(let a of ['walk','lotus'])if(q.has(a))fields.set(a,q.get(a));
        if(story)fields.set('walk',tales.serialize());if(lake)fields.set('lotus',lakeWorld.serial());
        out.hash=fields.toString();rejoining=true;release(false);followLocal(out,true)
     }
   }
   function onBack(){if(!closed)release(false)}
   const nonce='page'+Date.now().toString(36);
   let pushed=false;
   // No URL argument: a local file can keep a same-document back entry too.
   // Hosts without history support still have the on-screen arrow.
   try{history.pushState({folio:nonce},'');pushed=history.state?.folio===nonce}catch{}
   function release(navigate=true){
     if(closed)return;
     closed=true;clearTimeout(timer);
     window.removeEventListener('message',onPageEvent);window.removeEventListener('popstate',onBack);
     window.removeEventListener('keydown',onControl,true);
     cover.remove();pageKey='';returnPage=null;frame=null;
     under.forEach(o=>o.inert=false);
     if(pushed&&navigate&&history.state?.folio===nonce)history.back();
     if(typeof mixVolume==='function')mixVolume(1);
     if(active){
       oldMap.clear();refreshDock();window.updateWalkAudio?.();
       if(partyPanel===partyView)partyPaint();
       if(partyPanel===albumView)buildAlbum();
       if(focused)describe();
       prev=performance.now();screenW=0;notice();labels();
       controller?.refresh?.();
     }
     const node=focusedWidget?.isConnected?focusedWidget:before?.isConnected?before:canvas;
     node?.focus?.({preventScroll:true})
   }
   function onControl(e){if(closed)return;if(e.code==='Escape'){e.preventDefault();release(true)}e.stopImmediatePropagation()}
   addEventListener('message',onPageEvent);
   addEventListener('popstate',onBack);
   addEventListener('keydown',onControl,true);
   returnPage=release;
   by('retry').onclick=launch;back.onclick=()=>release(true);back.focus({preventScroll:true});
   if(typeof mixVolume==='function')mixVolume(.14);window.updateWalkAudio?.();
   launch();immersive();return true
 }
 function routeFromHash(){
   if(staging||!active||pageKey||routedPage)return;
   routedPage=true;
   if(farm&&['farmer','host','pig'].includes(q.get('focus'))){
     let h=q.get('focus')==='host';
     jump(h?0:2,true);facePerson(h?1:0);
     if(q.get('focus')==='pig')tell('小猪听到哨声，正往这里跑呢。');
     return
   }
   let k=q.get('person');
   if(hasPage(k))openNative(k);else if(k==='album')openAlbum();else if(k==='extras')openAlbum(true)
 }

 // The academy bath uses only the five event switches with a positive match.
 const bathSalts=STAR_EDITION.salts,spaPanel=sel('spring'),tray=sel('brews'),saySpa=sel('springWhisper'),pour=sel('infuse'),spaOpts=sel('springChoice');
 const scentOf=k=>bathSalts.find(a=>a.ids.includes(+k));
 const tint=['#ffa1b4','#a5eedc','#ffd37d','#cfb2ff','#ffeab4'];
 const petalsOnWater=['十里桃花','青枝浮光','琥珀涟漪','紫雾星尘','一池小白花'];
 const clue=['春天刚熟的桃子，隔得很远也闻得着。','我想闻闻雨后还带着露水的草叶。','把金黄的果皮折一下，屋子就香了。','试试紫色那瓶？听说能做一个很长的梦。','山里那种白色小花，泡在热水里很香。'];
 const replies=['摘一片落在水上的桃花，夹在书里吧。','像在林子里走了很远，连衣袖上都是草叶的清香。','有一点酸。闻到最后，又有点甜。','水面都变成紫的了。你说，梦会是什么颜色？','好小一朵。你看，水一动，它们就排成一队了。'];
 const springLines={
   88:['白花瓣，黄花心。猜对了，今晚的蜜莓分你一半！','这朵花漂到你那儿去啦！啊，怎么又拐回来了？'],
   97:['哈唔，俺想起了山坡上开着的小白花。','对，就是这个！俺小时候跑过那片山坡，身上沾的都是这味儿。'],
   68:['从石缝里冒出来的白花，别看它小，香得很。','这一池像极了山上的春天。难为你还记得。'],
   120:['最迟谢的那一朵，白的。','有一朵还没开。陪我等一会儿？'],
   111:['下雪似的一片白，不过……倒是暖的。','比上回的初雪更好看。你也凑近点。'],
   92:['今天练得有点久。闻点酸甜的，提提神。','柠香刚刚好。今天连最后那几组也值得了。'],
   85:['想去林子里走走。香气凛冽一点最好。','这下饭团也该沾上香气了。你闻闻？'],
   115:['我喜欢带着清晨露水的那一种。','闻起来像林间的早晨。再陪我走一段吧。'],
   44:['青色那一包，闻着像走过很远的路。','停下来才发现，最想念的就是这个味道。'],
   42:['跟苹果花有点儿像。它的花心是黄的。','嘿嘿，苹果也要有个花冠。给它挑一朵吧。'],
   50:['你来选。我看着火，水不会凉。','火光照在水面上，连花瓣都像点着了。'],
   98:['挑你喜欢的吧。我想看看它落在雾里是什么样。','一片就好。等出门，我把它藏进一小块冰里。'],
   63:['选你喜欢的。颜色我记着，回去好调。','别动。我在看那一圈水纹……好，记住了。'],
   112:['我在跟那条水纹赛跑。你帮我挑吧。','它又跑了！看，绕到你那边了。'],
   122:['哪种香味最像今晚的月亮？','果然，水面上的月亮比窗外那轮好闻。'],
   125:['闭眼闻香，我数到三再猜。','一、二……等下！这么香，一下就猜出来了。'],
   201:['地里的活儿做完了，轮到你拿主意了。','闻着真好。明天也在院里种上一些吧。'],
   202:['茶壶先温着。你选一样，待会我挑茶配它。','我想好泡什么茶了。回去，就坐在老地方吧。']
 };
 let springPool={salt:0,since:-120,sent:-1},lastVisitor=null;
 function spaLight(){
   return [springPool.salt,Math.max(0,tick-springPool.since),springPool.sent<0?-1:Math.max(0,tick-springPool.sent)]
 }
 function springGuests(mesh){
   if(mini.table)return seatedVisitor(mesh);
   const k=mini.visitor,other=activeParty.find(v=>v!==k),castHere=other?[k,other]:[k];
   const h=158,dist=h-mini.g.forward(cam.x,cam.z),x=min(53,dist*tan(cam.fov*.5)*(innerWidth/innerHeight)*(small()?.528:.627));
   for(let i=0;i<castHere.length;i++){
     const r=travelers.get(castHere[i]),move=mini.start==null?9:tick-mini.start;
     const p=mini.g.point(bathAxis+(i?x:-x),h-3,.43);
     const raise=!i&&!reduced&&move<.7?abs(sin(PI*move/.7))*4.7:0;
     let height=pixel(mesh,p,r,0,1,raise+.35*sin(tick*2.23+i),1.01);
     if(!i&&mini.correct&&move>0&&move<2.45){
       const size=9.1*min(1,move*4,(2.45-move)*3);
       mesh.card('heart',[p[0],height+2.8+move*3,p[2]],size,size,1.08,1)
     }
   }
 }
 function openSpring(g,guest){
   const k=travelers.has(guest)?guest:activeParty[0]||lastVisitor||88,who=travelers.get(k);
   const match=scentOf(k);
   placeAt(g,93,bathAxis,g.heading,-.122,small()?1.294:1.119);
   signals.clear();cinema=lightShow=null;mini={g,spa:true,visitor:k,count:0,index:match?match.n-35:0,part:'select'};
   lastVisitor=k;
   el.classList.add('inGame');zone.classList.add('inGame');spaPanel.hidden=false;
   root.querySelector('.trim').inert=true;tray.replaceChildren();
   for(let [i,salt] of bathSalts.entries()){
    const b=element('button',null,'grain');b.type='button';b.dataset.salt=salt.n;
    const icon=element('img');icon.alt='';icon.src=salt.icon;
    b.append(icon,element('span',salt.label));b.style.setProperty('--hue',tint[i]);
    b.setAttribute('aria-label',salt.label+' · '+salt.for);b.onclick=()=>{if(!mini?.spa)return;mini.index=i;springSelect();playNote([440,493.88,587.33,659.26,784][i],.45,0,.046)};
    tray.append(b)
   }
   springSelect();render(0);tray.children[mini.index]?.focus({preventScroll:true});root.activeElement?.blur()
 }
 function springHead(){
   const k=mini.visitor,r=travelers.get(k);
   sel('springFace').replaceChildren(portraitDisc(k));
   sel('springName').textContent=r.name;
   sel('changeBather').disabled=mini.part!=='select'&&mini.part!=='guests';
   sel('guests').hidden=mini.part!=='guests';spaPanel.dataset.step=mini.part;
   tray.hidden=mini.part!=='select';spaOpts.replaceChildren();spaOpts.hidden=true;
   pour.hidden=false;pour.disabled=false;pour.onclick=null;sel('saltCaption').replaceChildren()
 }
 function springSelect(){
   mini.part='select';springHead();const i=mini.index,salt=bathSalts[i],k=mini.visitor,m=scentOf(k);
   for(let [j,b]of Array.from(tray.children).entries())b.setAttribute('aria-pressed',i===j?'true':'false');
   sel('springMark').textContent=m?'偏爱 · '+m.label:'选你喜欢的香气';
   saySpa.textContent=springLines[k]?.[0]||(m?clue[m.n-35]:'你决定吧，我想记住今天的味道。');
   const cap=sel('saltCaption'),b=element('button');
   b.append(element('b',salt.for),element('span','适合的旅伴 '+salt.ids.length+' 人 ›'));
   b.onclick=()=>chooseVisitor(true);cap.append(b);
   pour.textContent='洒入浴盐';pour.onclick=infuse;
   spaPanel.style.setProperty('--salt',tint[i])
 }
 function chooseVisitor(only=false){
    if(!mini?.spa)return;
    mini.part='guests';springHead();
    const a=bathSalts[mini.index],k=mini.visitor;
    const keys=only?a.ids:[...new Set([k,...activeParty,...partyOrder])].filter(x=>travelers.has(x));
    sel('springMark').textContent='在池边坐一会儿';
    saySpa.textContent='请谁一起来？';const bar=sel('guestFilter');bar.replaceChildren();
    for(let [label,flag] of [['全部旅伴',false],[a.label+' · '+a.for,true]]){
      const b=element('button',label);b.setAttribute('aria-pressed',String(only===flag));b.onclick=()=>chooseVisitor(flag);bar.append(b)
    }
    const list=sel('guestRoll');list.replaceChildren();
    for(let x of keys){
      const r=travelers.get(x),b=element('button');
      b.dataset.guest=x;b.append(portraitDisc(x),element('span',r.name));
      b.setAttribute('aria-pressed',String(k===x));
      b.onclick=()=>{
       mini.visitor=x;lastVisitor=x;
       const opt=scentOf(x);if(opt&&!only)mini.index=opt.n-35;
       playNote(523,.6);springSelect();render(0)
      };
      list.append(b)
    }
    list.scrollTop=0;
    sel('saltCaption').textContent='这次只在池畔碰面，原队伍会保留。';
    pour.textContent='回到池边';pour.onclick=springSelect
 }
 sel('changeBather').onclick=()=>mini.part==='guests'?springSelect():chooseVisitor();
 function resetSalt(){
    springPool={salt:0,since:-120,sent:-1};mini.start=null;mini.correct=false;
    springSelect()
 }
 function infuse(){
   if(!mini?.spa||mini.part!=='select')return;
   const session=mini,i=mini.index,k=mini.visitor,m=scentOf(k),salt=bathSalts[i];
   const yes=m===salt;
   mini.part='bloom';mini.start=tick;mini.correct=yes;
   springPool={salt:i+1,since:tick,sent:-1};springHead();
   steamPhrase(i);
   sel('springMark').textContent=salt.label+' · '+petalsOnWater[i];
   saySpa.textContent=(!m||yes)?springLines[k]?.[1]||replies[i]:replies[i]+'下次试试'+m.label+'吧。';
   const b=element('button','换一种香气');b.onclick=resetSalt;sel('saltCaption').append(b);
   pour.textContent='折一只纸舟';pour.onclick=askOnPaper;
   const r=travelers.get(k),skin=Object.keys(r.looks).find(v=>r.looks[v]===knownLook(r))||r.default;
   const clip=window.SpringScene?.find?.(k,skin,salt.n);
   if(clip){
     const opt=element('button','看池畔片段');
     opt.onclick=()=>{
       if(mini!==session||mini.clip)return;
       const ac=new AbortController();mini.clip=ac;spaPanel.hidden=true;
       const close=()=>{ac.abort();if(mini===session){mini.clip=null;spaPanel.hidden=false;pour.focus({preventScroll:true})}};
       try{const p=clip({actorId:k,skin,saltId:salt.n,match:yes,signal:ac.signal,close});if(p?.then)p.then(close,close)}catch{close()}
     };
     sel('saltCaption').append(opt)
   }
   spaButton('浴后喝茶',()=>springRest(i,k),'cupAfter')
 }
 function askOnPaper(){
   if(!mini?.spa)return;
   if(mini.table)leaveTable();
   mini.part='ask';springHead();spaOpts.hidden=false;
   sel('springMark').textContent='寄给'+travelers.get(mini.visitor).name;
   saySpa.textContent='给纸舟捎一句话，它会把回信带到木莲湖。';
   for(let [j,s]of paperChoices.entries()){
     const b=element('button',s);b.dataset.ask=j;b.onclick=()=>sendPaper(j);
     spaOpts.append(b)
   }
   pour.hidden=true
 }
 function sendPaper(j){
   if(!mini?.spa||mini.part!=='ask')return;
   const k=mini.visitor,name=travelers.get(k).name;
   const letter=sealLetter(k,mini.index,j);
   mini.part='sent';springHead();springPool.sent=tick;
   sel('springMark').textContent='纸舟已寄出 · '+name;
   saySpa.textContent='「'+paperChoices[j]+'」';
   sel('saltCaption').textContent=letter.cached?'回信会收在同行手记里。':'趁纸舟还在，去湖边读信吧。';
   pour.textContent='去木莲湖收信';pour.onclick=()=>{stopActivity();sailToLake()};
   playNote(587.33,1);playNote(880,1.54,.19)
 }
 function closeSpring(){
    mini?.clip?.abort();spaPanel.hidden=true;root.querySelector('.trim').inert=clean()||invitation;
    signals.clear();refreshDock()
 }
 function springKey(e){
    if(e.code==='Escape'){
     e.preventDefault();if(mini.clip){mini.clip.abort();mini.clip=null;spaPanel.hidden=false}
     else if(mini.part==='guests')springSelect();else stopActivity();return
    }
    if(!e.repeat&&!mini.clip&&e.code.startsWith('Digit')){
      const p=mini.part==='select'?tray:mini.part==='ask'?spaOpts:null;p?.children[Number(e.code.slice(5))-1]?.click()
    }
    if((e.code==='Enter'||e.code==='KeyE')&&!e.repeat&&!mini.clip&&(e.code==='KeyE'||!spaPanel.contains(root.activeElement))){
     e.preventDefault();if(!pour.hidden)pour.click()
    }
    if(e.key==='Tab'){
     const buttons=Array.from(spaPanel.querySelectorAll('button:not(:disabled)')).filter(v=>v.offsetParent);
     if(!buttons.includes(root.activeElement)||e.shiftKey&&root.activeElement===buttons[0]||!e.shiftKey&&root.activeElement===buttons.at(-1)){
      e.preventDefault();buttons[e.shiftKey?buttons.length-1:0]?.focus()
     }
    }
 }
 sel('springBack').onclick=()=>mini?.part==='guests'?springSelect():stopActivity();

 // The teapot is filled in the dry gallery. Only the scent is shared with the bath.
 const teaFlights=[
   ['白桃冰茶','我把最大的那片桃子留给了你。咬一口，再喝茶。','桃瓣书签','书签里夹着一朵白桃花。那天的冰块撞了两声杯沿。',[392,494,587,740,659]],
   ['迷迭香薄荷茶','茶里倒映着屋梁，晃一晃，像走过一条满是绿荫的路。','编好的香草环','细枝在你手腕上绕过一圈才打的结。',[330,494,440,659,494]],
   ['蜂蜜柠檬茶','这杯只放了半勺蜂蜜。另一半留着，给你画一个笑脸。','晒干的柠檬片','透过它看月亮，月亮也是橙金色的。',[440,554,659,880,831]],
   ['晚安蝶豆花茶','挤一点柠檬汁，蓝色就变成紫色了。明早起来，告诉我梦见了什么。','一小瓶暮色','合上瓶塞前，最后一丝蓝色才慢慢转成紫色。',[294,440,523,659,784]],
   ['苹果甘菊茶','杯子里的花一点点打开了。等它开好，我们再走。','甘菊小花冠','两个人把干花串起来，大小正好套住床头的灯。',[349,523,659,784,698]]
 ];
 const tableLines={
   68:'别出声。听见没？水车那儿有两只青蛙，茶杯里还有一只。呱。',
   88:'我泡了两杯。猜猜看，我把最后一颗蜜莓放在哪杯里？',
   92:'训练后的第一杯，慢一点喝。……我的意思是，你不用急着走。',
   97:'俺没偷喝！刚刚试了一口，替你看看烫不烫。',
   98:'这次，我能让冰块在你的杯里多留一会儿。数到十，别眨眼。',
   58:'听，刚才那是杯子碰到一起的声音。今天的雷，都落得很远。',
   42:'小心别吞下苹果籽！有一颗的话，就又能多长一棵树。',
   201:'这茶配得不错。明早我把空花盆带到庄园去，你来挑种子。',
   202:'水温低两度，果香会更明显。这杯你试试，另一杯我拿去同他比。'
 };
 function steamPhrase(i){
   const notes=teaFlights[i][4];
   const onset=[[0,.12,.26,.58,.82],[0,.27,.42,.76,.99],[0,.09,.18,.51,.79],[0,.24,.51,.86,1.19],[0,.16,.32,.68,1.02]][i];
   notes.forEach((n,j)=>playNote(n,j>2?1.78:1.05,onset[j],j===0?.05:.037))
 }
 function spaButton(label,fn,ident=''){
   const b=element('button',label);b.type='button';if(ident)b.id=ident;b.onclick=fn;sel('saltCaption').append(b);return b
 }
 function leaveTable(){
   if(!mini?.table)return;
   mini.table=false;mini.sip=null;
   placeAt(mini.g,93,bathAxis,mini.g.heading,-.122,small()?1.294:1.119);
   render(0)
 }
 function springRest(i,k){
   if(!mini?.spa||mini.clip)return;
   mini.table=true;mini.part='table';mini.sip=null;mini.index=i;mini.visitor=k;
   mini.correct=scentOf(k)===bathSalts[i];mini.start=tick;
   const g=mini.g,t=teaFlights[i],short=innerHeight<480,slim=innerWidth<innerHeight;
   placeAt(g,slim?90:short?91:92,bathAxis-51,g.heading-.076,slim?-.107:short?-.226:-.135,slim?1.39:short?1.21:1.06);
   cam.y=targetHeight=lift=35;Object.assign(aim,cam);
   springHead();spaPanel.style.setProperty('--salt',tint[i]);
   sel('springMark').textContent='池边茶座　·　'+t[0];
   const tasted=dawnBook.flags['spa'+i]===k;
   saySpa.textContent=tasted?'还是上次那一壶。今天换我来替你倒，好吗？':t[1];
   spaButton('回池畔',()=>{leaveTable();resetSalt()});
   spaButton('折纸舟',askOnPaper);
   pour.textContent='碰一下杯';pour.onclick=sipTogether;
   if(!reduced)canvas.animate?.([{opacity:.42},{opacity:1}],{duration:385});
   dawnSound('pour');render(0)
 }
 function sipTogether(){
   if(!mini?.table||mini.sip!=null)return;
   const k=mini.visitor,i=mini.index,t=teaFlights[i],who=travelers.get(k);
   mini.sip=tick;mini.part='clink';springHead();
   const flag=dawnBook.flags,fresh=dawnGift('petal'+i,t[2],t[3],k);
   flag['spa'+i]=k;
   const n=teaFlights.filter((_,j)=>flag['spa'+j]).length;
   flag.spaCup=n;
   const secret=n===5&&dawnGift('tealight','五色走马灯','五杯茶，五扇有颜色的小窗。坐在灯下，喝过的茶又香了一遍。',k);
   const remark=tableLines[k]||[replies[i],t[3],'这顿茶慢慢喝。你看，池边的窗那儿又亮起一盏灯。'][(k+i)%3];
   const summary='和'+displayName(who)+'碰了杯。'+(mini.correct?'记住了对方喜欢的'+bathSalts[i].label+'。':'')+t[3];
   meetRecord('teatable'+i+'p'+k,summary,t[0],k);
   sel('springMark').textContent=secret?'收到了五色走马灯':(fresh?'收下'+t[2]:t[0])+'　·　花茶 '+n+'/5';
   saySpa.textContent=secret?'把灯转起来吧。每一面的颜色，都是我们喝过的一杯茶。':remark;
   dawnSound('clink',reduced?0:.48);playNote(t[4][1],1.2,.88,.032);
   if(secret)for(let j=0;j<5;j++)playNote(teaFlights[4][4][j],1.37,.99+j*.185,.043);
   spaButton('换种香气',()=>{leaveTable();resetSalt()});
   spaButton('聊到月升',()=>{const i=mini.index;stopActivity();springStargaze(k,i)},'springMoon');
   pour.textContent='折一只纸舟';pour.onclick=askOnPaper;render(0)
 }
 function springStargaze(k,i){
   const g=district;if(g?.key!=='BATH')return;
   const who=displayName(travelers.get(k));
   dawnShade(()=>{
      placeAt(g,91,bathAxis-3,g.heading+.019,.223,small()?1.236:1.075);
      const key=meetKey[k];
      const options=[];
      if(key)options.push(['一起去赴约',()=>meetBegin(key)]);
      options.push(['请他同行',()=>{
        if(!activeParty.includes(k))meetSetParty([k,...activeParty.slice(0,1)]);
        dawnCaption('和'+who+'一起。');
        if(!reduced)playNote(587,.66)
      }],['听水声']);
      lightStage=2;night=1;dusk=0;dawnMorning=false;wet=false;rain=0;sync();labels();render(0);
      dawnTalk(k,'月亮照到杯底',who+'把杯子慢慢转了一圈。\n「'+(tableLines[k]||teaFlights[i][1])+'」',options)
   })
 }
 function seatedVisitor(m){
   const k=mini.visitor,g=mini.g,t=reduced?0:tick,age=mini.sip==null?99:tick-mini.sip;
   const p=g.point(bathAxis-46,161,.3),r=travelers.get(k),bounce=!reduced&&age<.91?2.3*sin(age/.91*PI):0;
   const h=pixel(m,p,r,0,1,bounce+.25*sin(t*2.3),1.092);
   if(typeof buddyBlink==='function')buddyBlink(m,p,h,k,1.092,1,true);
   if(mini.correct&&age<2.66&&!reduced){
     const r=8*min(1,age*3.6,(2.66-age)*2);
     m.card('heart',g.point(bathAxis-43,161,h+3+age*3.3),r,r,1.18,1)
   }
 }
 function afterCups(m){
   if(hypot(cam.x-m.g.x-bathAxis,cam.z-m.g.z)>352)return;
   const {at,cone,halo}=m,t=reduced?0:tick,b=mini?.table,age=!b||mini.sip==null?6:tick-mini.sip;
   const r=reduced?0:sin(clamp(age/1.28)*PI),clink=reduced?0:sin(clamp(age/.995)*PI);
   const swatch=mini?.index??Math.max(0,springPool.salt-1),ink=tint[swatch];
   for(const side of [-1,1]){
     const x=bathAxis-46+side*(8.42-5.18*clink),s=139.8+side*2.23*(1-clink),y=19.45+8.2*r;
     cone('#f1c675',bathAxis-46+side*8.42,19.02,139.8+side*2.23,4,4.93,.35,12,1.07);
     cone('#ecdac1',x,y,s,2.35,3.24,4.32,12,1.1);
     cone('#b47837',x,y+4.32,s,3.25,3.27,.42,12);
     cone(b||springPool.salt?ink:'#ffad61',x,y+4.74,s,2.84,2.84,.075,12,1.05,11);
     if(b||springPool.salt)for(let j=0;j<5;j++){
       const v=(t*.34+j*.2+side+1)%1;
       halo(at(x+sin(t*1.2+j*2+side)*v*2.8,y+5+v*12,s),1.7+v*2.3,2+v*3,ink,.14*sin(v*PI))
     }
   }
   if(b&&age<4.8&&!reduced){
     for(let j=0;j<15;j++){
       const u=j*.78+t*.84,v=(age*.48+j*.067)%1;
       halo(at(bathAxis-46+sin(u)*(v*31+4),26+v*37,153+cos(u)*11),1.14,.95,tint[dawnBook.gifts.tealight?j%5:swatch],.81*sin(v*PI)*clamp((4.8-age)*1.9))
     }
   }
 }

// These small, original night-walk vignettes live outside the archival character pages.
const paperChoices=['明天还一起吗？','累了就歇一会儿。','说个秘密给我听。'];
const lettersFrom={
 88:['明天我来敲你的窗子。听见两声就开窗，第三声得留着敲醒还在睡懒觉的戮路库。','刚刚差点睡着，手还攥着两颗蜜莓。这张纸上要是有个紫点，那就分你一颗啦。','你猜对过好多次的。只要你伸手，我就偷偷把蜜莓换到你猜的那一边。'],
 97:['行！明天俺走慢点。你要是走在前头，也记得回头瞧瞧俺。','俺靠着柱子打了个盹，梦见你把香喷肉全分完了。一醒，俺那份还热着呢。','那包香喷肉还剩最后一片。俺总说吃饱了，其实是舍不得让你看着空盘子。'],
 68:['你沿着溪走，听见两声蛙叫就回头。第三声是我学的，准保吓你一跳。','我在桥边找了块平石头，把上面的青苔拂干净了。正好坐得下两个人。','你说过喜欢听雨。林子里有一片叶子，雨停很久还在滴答。我知道路。'],
 120:['明天啊……这两个字听起来不错。好，天暗下去以前，我来找你。','嗯。今晚就让钟慢一刻吧。你闭眼，我替你听着。','有些花只开一晚。以前我总记着它们凋谢的时辰，今天只记得你叫我看它。'],
 111:['说定了。明早我先去看看山顶，万一下雪了，得给你留一片没人踩过的。','你去歇吧。我刚才仰面躺着，天上的云游得比我还慢。','其实我会故意游歪一点。这样到岸的时候，正好停在你脚边。'],
 92:['在早课以前给我十分钟。我想带你去看看还没被脚印踩乱的操场。','难得有人替我喊停。今天最后一圈，我们走回去就好。','我把明天的训练提前了一刻钟。傍晚那一刻钟，留给你安排。'],
 85:['一起。你把水壶带上，饭团归我。这回给你捏个圆月亮。','我坐在台阶上，把饭团捏成了两个。你过来，最平的那一级还空着。','饭团包得再紧，也会漏出几粒米。后来我发现，你每次都替我捡干净了。'],
 115:['愿意赴约。明天换我来邀你，下过雨的小路最适合走慢一点。','我把披风铺好了。这里只能听见松枝轻响，你不必找话说。','我知道最近的路。可跟你并肩的时候，我每回都挑最远的。'],
 44:['我来领路。过桥，沿着右手边的水声走，最后一段你一定认得。','掌心松开才知道，原来我一直握着那张餐券。明天留着两个人用。','你每次说记不住路，我都很高兴。这样，下次我又能带你走一遍。'],
 42:['可以！明天带一把小铲子，我想把苹果籽种在我们都能看见的地方。','小太阳已经睡着了。我把苹果搁在你枕边，醒来千万别一翻身把它压扁。','我把苹果藏进你包里以后，又藏进去一个。这样你就能分我一个了。'],
 50:['把那盏最暗的灯留给我。等你来了，咱们一起把它点起来。','火小了，水还暖着。把手搁在杯沿，数到十再起身吧。','你给的糖我偷偷留了一颗。捧在手里，怕化。放下，又舍不得。'],
 98:['好。晨光照进窗子的时候，我会在玻璃上留一朵霜花给你认路。','听，冰块落在杯底。等最后一声响完，我们再走。','我把一朵小花冻在冰里。原本想留一整个冬天，后来想，明早就送你。'],
 63:['明天你来挑颜色。画纸我带，临走前别忘了在画角签上名字。','画笔搁下了。闭上眼，水面上那一圈金色还在。','那张没给你看的画，空白的地方很多。我一直在等你走进来。'],
 112:['咱们沿着湖走，谁都不许踩到对方的影子。踩到的人请吃烤鱼。','我数过了。水面闪了十七下，你才把眼睛闭上。接下来换我。','我试过朝水面眨眼。你在旁边跟着眨了一下，我就当是湖答应我啦。'],
 122:['明天也行。要是赶不上月亮出门，咱们就送它回家。','我去借条毯子。说好了，谁先睡着，另一个就替他看星星。','上回说路滑，是我想多牵一会儿你的手。那一段我走过好多回了。'],
 125:['一言为定！我先去门口等。提前去等你，应该不算抢跑吧？','我坐下了。真的。你要快点过来，我怕脚自己又跑出去找你。','我跑得最快的那次，压根没人发令。是隔着人群看见你冲我招手。'],
 201:['鸡叫过第二遍我就在菜地边。记得带个篮子，咱俩摘最红的那一垄。','锄头靠在墙根，草帽盖在脸上。听着你走过来，就知道该喝茶了。','我留了一小块地，种什么都行。来年春天，第一把种子由你来撒。'],
 202:['庄园的门会开着。等茶叶在杯底站起来，你差不多就到了。','茶已经续上了。走得再慢一点也好，第二泡往往更香。','那只杯子从没收进过柜子。省得你哪天突然来了，我还要踮着脚去拿。']
};
const littleThings={
 118:'我把训练时落在肩上的花瓣夹进了本子。今天翻到那页，居然还闻得见。',114:'每回抬头看月亮，我都试着数它缺了几口。今晚一口也没少。',123:'屋檐上那一只鸟，听懂了我的口哨。等天一亮，我让它叫你起床。',31:'我记得山上每一处上升的气流。可今天想跟着你，贴着地面多走一会儿。',126:'我知道哪片羽毛能在空中转最久。等下次起风，放给你看。',25:'上回在湖边拾到的贝壳，贴近耳朵，听着有点像你的笑声。',58:'那道雷响之前，我就替你捂好了耳朵。你那时在看萤火，没发觉吧。',75:'我给门前那块总绊人的石头画了张笑脸。明天走过记得低头。',49:'练步法的时候，我偶尔跟着屋瓦上的雨声走。最后两步总是雨先停。',108:'我早就闻到那包柠香了，装作猜不出，是想看你再给一个提示。',84:'有句道谢我练了好多遍。到了你跟前，只剩一句，明天见。',80:'我给月相表多画了一个圆。留着记一个值得再过一遍的夜晚。',91:'桃花落下来时，最先接住它的总是池边那只空碗。我换过三次位置。',73:'我会认一点星星。你问的那一颗没名字，想借你的用一天。',121:'今天的晚风把你说的前半句吹跑了。幸好后半句是，一起走。',105:'梦里那条路，尽头也有一扇这样的圆窗。只是那次窗边空着。',69:'我在起雾的窗子上画了小船。明早水汽回来，它还会再出现。',93:'蜡泪凝成了一朵花。我用纸包着，怕回去路上被风捏碎。',103:'我听得出潮水转向的时辰。今晚这条小船，会比月亮先到岸。',89:'水跑得最快的地方也藏着一小片平静。我把船放在那里等你。',27:'刚才水底发亮的那一下，是我藏进去的一枚鳞片。',26:'我把练习用的计数绳多打了一个结。那个数只算我们散步的次数。',30:'半梦半醒间，听见有人连喊了两声我的名字。醒来是你在窗外。',51:'沙漏里最后几粒沙落下时，跟今晚浴盐落进水里的声音一模一样。',52:'我在山顶见过一整片雾变成紫色。那天要是也能带你去就好了。',24:'我折了六次才学会这只船。前五只放在窗台，排成了小小的船队。',104:'我记得最牢的一句话，是你说今天已经做得很好了。',99:'今晚月亮边上那小团云，像一只蹲着的兔子。我等它动耳朵等了好久。',102:'我写了两小节曲子。第一小节是屋檐滴水，第二小节是你的脚步。',78:'那棵桃树底下藏了个小木盒。里面都是没舍得丢的漂亮石头。',54:'我总比太阳起得早一点。这样能看见整座学院第一扇亮起来的窗。',67:'我在桃核上刻了一条歪歪扭扭的小鱼。背面还有个更小的你。',39:'我听说梦里数完七盏灯就能醒。我数到第六盏，总是停一停。',37:'刚刚看你低头折纸，我也悄悄把衣角折成了同一个样子。',18:'最小的花瓣我收下了，刚好够给那只躲雨的小虫当伞。',28:'我把地图翻到背面，画了一条沿着香气就能走回来的路。',35:'夜里的风带着迷迭香，我不用睁眼，也知道你已经把窗推开了。',19:'我说不怕酸。其实第一口闭眼闭得太紧，没看见你在笑。',90:'我在一排书里留了个空位，正好够放今晚这只纸船。',12:'最难的训练是把力道收住。就像折这只船，指尖只要很轻一点。',72:'我学会了编一顶小花冠。今晚没找到足够的花，先戴在纸船上。',36:'那片杉林里有一条路，阳光能一直落在右肩。下回带你走。',62:'我给湖上的灯挨个起过名字。总有两盏，绕多远都能漂回一块儿。',82:'我把香气留在袖口，回来时一抬手，就又想起我们笑的那一阵。',95:'我能把桃子削成一整条皮。刚才你一喊我，我差一点就断了。',96:'窗台上那颗星星是我画上去的。这样阴天也能找到它。',113:'我把今晚切成上下两半，前半段拿去赶路，后半段一寸也没舍得用。',119:'我知道两颗看起来挨得很近的星，隔得其实很远。今晚我们倒是真的很近。',65:'一池水安静下来需要七次呼吸。我刚才数到六，你就又笑了。',16:'高处的风会把声音吹得很远。所以我一直等到落地，才对你说那句晚安。',106:'我把一枝迷迭香别在行囊上。这样无论走去哪儿，抬头都像刚出门。',74:'我能只用一根线给这只船缝面小旗。下一艘，我们试试吧。',43:'那张空白的纸我留了好久。今天终于等到值得写下来的一句话。',55:'我不喜欢赶路。可一想到有人在渡口等，脚步就不听话了。',48:'我留着一块干净的手帕。纸舟靠岸时，先替你把水珠擦干。',77:'我拿火光照着这封信读了一遍。念到你的名字，灯芯忽然跳了一下。',110:'天快亮的那段时间最安静。我有时会坐在台阶上，等第一声早安。',23:'纸舟最后那一道折痕，是照着你刚刚在水上划出的线折的。',117:'我把一块木头削成了小船。虽然沉了三次，第四次终于稳稳浮起来了。','-1':'训练场里其实有块地方看不见钟。我常站在那里，多给大家留一会儿休息。','-2':'我把今天走过的路又走了一遍。那些笑过的地方，脚步自然就慢了。'
};
function letterCopy(letter){
 const {who:k,ask:j}=letter;
 if(lettersFrom[k])return lettersFrom[k][j];
 const n=abs(k),s=petalsOnWater[letter.salt];
 if(j===2)return littleThings[k]||'我没把这只船放在水最急的地方。总想让它在手心里，再多停一会儿。';
 if(j===0)return [
   '一起。明天你来挑一条小路，我负责把那条路上开的花都认出来。',
   '我把明天的傍晚空出来了。晚霞照到学院门前的石阶时，就在那里见。',
   '太阳落山以前，来桥头吧。把手里的事做完再来，我等得住。',
   '明天换我来找你。你只要像今天这样，回头应我一声就好。',
   '好啊。今晚的'+s+'还没看够。明天早点来，看看白天的颜色。',
   '我想从食堂出发，绕着学院走一圈。给你带一份'+fav(k)+'，好不好？',
   '那就明天见。我会把灯挂在窗边，你从院子里一眼就能认出来。'
 ][n%7];
 return [
   '嗯。我把鞋子放在干燥的石阶上，听着水声，一时竟分不清现在是几点。',
   '我替你也留了个靠窗的位置。就坐一小会，等眼前这阵雾散开。',
   '原本还想再练一组。看见你的字，忽然觉得坐下来喝杯茶也很好。',
   '那就停在这里。你看，一阵风过去，连水面都要好久才舍得铺平。',
   '刚刚闭了会儿眼睛。醒来第一件事，想问你有没有好好睡一觉。',
   '纸上还带着'+bathSalts[letter.salt].label+'的香气。我读得很慢，想让它再多留一会儿。'
 ][n%6]
}

 // Letters are local to this copy of the walk. They never touch the RPG save.
 const paperKey='elias.starlit.river-mail.1',sheet=sel('letters'),reach=sel('pickPost');
 let shoreOpen=false,newMail=false,previewLetter=null;
 function properNote(t){
  return t&&Number.isSafeInteger(t.when)&&t.when>0&&travelers.has(t.who)&&Number.isInteger(t.ask)&&Number.isInteger(t.salt)&&paperChoices[t.ask]&&bathSalts[t.salt]&&typeof t.read==='boolean'
 }
 function readPost(){
  const source=safeRead(paperKey,[]);
  return Array.isArray(source)?source.filter(properNote).slice(0,237):[]
 }
 let postbox=readPost();
 const unreadNote=()=>postbox.find(v=>!v.read),newestRead=()=>postbox.find(v=>v.read);
 const addressOf=v=>travelers.get(v.who).name;
 function filePost(){
   try{localStorage.setItem(paperKey,JSON.stringify(postbox));return true}catch{return false}
 }
 function sealLetter(who,salt,ask){
    const letter={who,salt,ask,when:Date.now(),read:false};
    // Keep the latest response for each question; revisiting won't fill up storage.
    postbox=[letter,...postbox.filter(a=>a.who!==who||a.ask!==ask)].slice(0,237);
    const cached=filePost();markPost();
    return {cached,letter}
 }
 function markPost(){
   const letter=unreadNote();
   sel('keeps').classList.toggle('withMail',!!letter);
   sel('keeps').setAttribute('aria-label',letter?'同行手记，有待收回信':'同行手记')
 }
 addEventListener('storage',e=>{if(e.key===paperKey){postbox=readPost();markPost()}});
 addEventListener('pageshow',e=>{if(e.persisted){postbox=readPost();markPost()}});
 function bindMail(holder){
   let t=unreadNote(),all=postbox.filter(v=>v.read),each=(b,label,hint,title,fn)=>{
     const card=element('button');card.type='button';card.dataset.mail=b;const sign=element('i');
     sign.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zM2 6l10 7L22 6"/></svg>';
     let center=element('div');center.append(element('strong',label),element('small',hint));
     card.append(sign,center,element('span',title));card.onclick=fn;holder.prepend(card)
   };
   if(all.length)each('box','漂流纸舟 · '+all.length+' 封','最近一封来自'+addressOf(all[0])+'。','翻看',()=>showLetter(all[0]));
   if(t)each('lake',addressOf(t)+'的回信','听水台边，有一只纸舟靠岸了。','去收信',sailToLake);
   if(!t&&!all.length)each('spring','漂流纸舟','在浴场寄出一只纸舟，去木莲湖收回信。','去浴场',()=>visitSpa())
 }
 function visitSpa(who){
   partyClose();
   if(hall){launchWay('BATH');if(who)openSpring(district,who)}
   else{ui.map();ui.openLane('BATH',who)}
 }
 function sailToLake(){
   partyClose();if(!unreadNote())return;
   if(lake)arriveShore();
   else{ui.map();ui.readMail(mailRoute())}
 }
 function mailRoute(){
   const v=unreadNote();
   if(!v)return '';
   return [v.who,v.salt,v.ask,v.when].join('.')
 }
 function mailStart(){
   if(staging||newMail)return;
   newMail=true;markPost();
   // Pass four numeric fields to preserve a freshly sent note even across file:// origins.
   if(lake&&q.has('letter')){
     const [who,salt,ask,when]=q.get('letter').split('.').map(Number),v={who,salt,ask,when,read:false};
     if(properNote(v)&&!postbox.some(a=>a.when===when)&&!postbox.some(a=>a.who===who&&a.ask===ask&&a.when>when)){
       postbox=[v,...postbox.filter(a=>a.who!==who||a.ask!==ask)].slice(0,237);filePost()
     }
     if(unreadNote())arriveShore()
   }
   if(hall&&district?.key==='BATH'&&q.has('visitor')&&travelers.has(+q.get('visitor')))openSpring(district,+q.get('visitor'))
 }
 function arriveShore(){
   if(!lake||!unreadNote())return;
   if(mini)stopActivity();
   if(boat())lakeWorld.row(false);
   jump(2,true);
   shoreOpen=true;night=1;dusk=0;lightStage=2;wet=false;rain=0;
   cam.yaw=-.531;cam.pitch=-.218;cam.fov=small()?1.087:.922;
   Object.assign(aim,cam);sync();signals.clear();
   render(0);labels();notice();how.classList.add('hide');
   if(!reduced&&canvas.animate)canvas.animate([{opacity:.34},{opacity:1}],{duration:590});
   playNote(659,1.7);playNote(880,1.62,.265);playNote(987,1.9,.561)
 }
 function letterPoint(t){return [803+sin(t*.36)*3.8,-8.8,959+cos(t*.27)*2.3]}
 function postOnWater(m,dt){
   if(!lake||district||scenic||welcome||boat()||!unreadNote())return;
   const t=reduced?2:tick,p=letterPoint(t),x=cam.x-p[0],z=cam.z-p[2];
   if(x*x+z*z>565*565)return;
   foldedNote(m,p,t,1.43,'#d05243',.51);
   for(let j=0;j<3;j++){
     const f=(t*.261+j*.3333)%1,r=11+f*14;
     for(let l=0;l<24;l++){
       let a=2*PI*l/24;
       m.halo([p[0]+r*cos(a),-9.31,p[2]+r*sin(a)],2.71,1.21,'#ffe2a4',.46*(1-f))
     }
   }
 }
 function shoreButton(){
    const v=lake&&unreadNote();
    if(shoreOpen&&(district||boat()||hypot(cam.x-752,cam.z-1046)>61))shoreOpen=false;
    const ready=v&&!district&&!boat()&&!mini&&!partyPanel&&!clean()&&!heading&&!scenic&&!welcome&&!invitation&&!focused&&menu.hidden&&learn.hidden&&navigatorList.hidden&&
        (shoreOpen||hypot(cam.x-803,cam.z-959)<136);
    reach.hidden=!ready;
    if(ready){let str='拆开'+addressOf(v)+'的回信';if(reach.lastElementChild.textContent!==str)reach.lastElementChild.textContent=str}
 }
 function readShore(){
    const v=unreadNote();if(!v||!lake)return;
    v.read=true;postbox=[v,...postbox.filter(x=>x!==v)];filePost();markPost();
    reach.hidden=true;playNote(523,.96);playNote(784,1,.123);showLetter(v)
 }
 sel('actions').prepend(reach);reach.onclick=readShore;
 function noteDay(t){
   const a=new Date(t.when);
   return (a.getMonth()+1)+' 月 '+a.getDate()+' 日'
 }
 function showLetter(v){
   if(!v||!v.read)return;
   previewLetter=v;partyOpen(sheet);const who=addressOf(v),chosen=bathSalts[v.salt];
   sel('envelopes').replaceChildren();
   for(let item of postbox){
    if(!item.read)continue;
    const b=element('button'),words=element('div');
    b.append(portraitDisc(item.who),words);b.dataset.letter=item.when;
    words.append(element('b',addressOf(item)),element('small',paperChoices[item.ask]));
    b.onclick=()=>showLetter(item);b.setAttribute('aria-current',String(item===v));sel('envelopes').append(b)
   }
   const at=sel('envelopes').querySelector('[aria-current=true]');
   requestAnimationFrame(()=>at?.scrollIntoView({block:'nearest',inline:'nearest'}));
   const top=element('div',null,'letterMark');top.append(element('span','木莲湖  ·  '+noteDay(v)),element('span',chosen.label));
   const lines=element('p',letterCopy(v));sel('letterText').replaceChildren(top,element('h3','「'+paperChoices[v.ask]+'」'),lines,element('b',who));
   sel('letterSheet').style.setProperty('--wax',tint[v.salt]);sel('waxSeal').replaceChildren(portraitDisc(v.who));
   sel('letterSheet').scrollTop=0;
   sel('respondent').hidden=!hasPage(v.who);sel('respondent').onclick=()=>openNative(v.who);
   sel('writeAgain').onclick=()=>visitSpa(v.who);
   sel('inkDate').onclick=()=>drawTogether(v.who,v.salt);
   meetLetter(v);sel('saveLetter').onclick=()=>saveNote(v)
 }
 sel('letterClose').onclick=partyClose;
 markPost();

 // A self-contained 1200 × 1600 souvenir; only the chosen words and character travel with it.
 function saveNote(v){
   const film=sel('film'),ctx=film.getContext('2d'),who=travelers.get(v.who);
   film.width=1200;film.height=1600;
   let seed=abs(v.who)*4597+v.salt*435+v.ask+1;
   const rnd=()=>((seed=seed*48271%2147483647)/2147483647);
   const color=['#ffb7b0','#b0e8d0','#f5cc77','#d19bec','#ffe7a4'][v.salt],warm='#ffe5a9';
   const {floor}=Math;
   const paper='#fff3d6',ink='#173747',terra='#a4472d',gold='#b08346',tint='#385763';
   const serif='"Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
   const type=(s,x,y,px,c=ink,w=550,align='left',font=serif)=>{
     ctx.font=w+' '+px+'px '+font;ctx.fillStyle=c;ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillText(s,x,y)
   };
   const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
   const circle=(x,y,r,c,f=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,2*PI);if(f){ctx.fillStyle=c;ctx.fill()}else{ctx.strokeStyle=c;ctx.stroke()}};
   const polygon=(coords,c)=>{ctx.beginPath();coords.forEach(([x,y],i)=>(i?ctx.lineTo(x,y):ctx.moveTo(x,y)));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
   const diamond=(x,y,r,c)=>polygon([[x,y-r*1.46],[x+r,y],[x,y+r*1.46],[x-r,y]],c);
   const gradient=(start,end,stops)=>{const g=ctx.createLinearGradient(0,start,0,end);stops.forEach(([n,c])=>g.addColorStop(n,c));return g};
   rect(0,0,1200,1600,paper);
   ctx.strokeStyle='#be9559';ctx.lineWidth=2.5;ctx.strokeRect(35,35,1130,1530);
   ctx.lineWidth=1;ctx.strokeRect(43,43,1114,1514);
   for(let i of [35,1165])for(let j of [35,1565])diamond(i,j,9,gold);
   ctx.save();ctx.beginPath();ctx.rect(62,62,1076,635);ctx.clip();
   rect(62,62,1076,635,gradient(60,590,[[0,'#101d42'],[.38,'#264974'],[.76,'#68afb3'],[1,color]]));
   const glow=ctx.createRadialGradient(763,306,67,763,306,320);
   glow.addColorStop(0,color+'bf');glow.addColorStop(1,color+'00');rect(200,42,976,600,glow);
   ctx.lineWidth=1.4;
   for(let i=0;i<300;i++){
     const x=62+rnd()*1076,y=62+rnd()*418,u=rnd();
     if(u>.936)diamond(x,y,1.6+4*rnd(),u>.972?warm:color);
     else rect(x,y,rnd()*3+1,2,'#ffedd093')
   }
   circle(763,306,101,'#fff2c6');circle(763,306,133,'#ffe3a6ae',0);circle(763,306,144,'#ffe0a576',0);
   for(let j=0;j<3;j++){
     const pts=[[55,555]];
     for(let i=0;i<80;i++){
       let x=i*14+55,y=387+j*55+sin(x*.009+j*2)*37+sin(x*.036+.38*j)*13+(rnd()-.5)*26-57*abs(x-760)/690;
       pts.push([x,y])
     }
     pts.push([1166,552]);polygon(pts,['#536f91','#304c6b','#173553'][j]);
   }
   rect(60,520,1090,183,gradient(520,701,[[0,'#376676'],[.62,'#19425b'],[1,'#142842']]));
   for(let i=0;i<500;i++){
    const y=521+rnd()*176,w=(y-512)*.46,d=rnd()<.58;
    rect(d?752+(rnd()-.5)*w*2:56+rnd()*1075,y,rnd()*(d?49:98)+2,1+rnd()*2.8,d?color+'93':'#81c8cf32')
   }
   for(let d of [1,-1])for(let j=0;j<19;j++){
    const u=rnd(),x=(d>0?55:1145)+d*u*222,h=(197+rnd()*215)*(1-.9*u);
    for(let k=0;k<6;k++){
     const z=524-h*(1-k*.135),r=h*(.05+k*.012);
     polygon([[x,z],[x-r,z+h*.36],[x+r,z+h*.36]],j%2?'#132c44':'#122639')
    }
   }
   for(let i=0;i<16;i++){
    let x=64+rnd()*1064,y=535+rnd()*136,s=rnd()*6+2;
    circle(x,y,s*2.6,color+'27');diamond(x,y,s*.78,warm);rect(x-s,y+1.7*s,2*s,3,color+'75')
   }
   polygon([[54,604],[520,637],[512,656],[56,677]],'#211e31');
   rect(162,628,19,97,'#211e31');rect(440,640,13,66,'#211e31');
   drawPixel(ctx,who,344,627,232,1,6);
   polygon([[713,593],[809,598],[793,623],[744,620]],'#ffa65f');
   polygon([[762,535],[724,602],[778,605]],paper);polygon([[762,535],[797,599],[778,605]],'#edb863');
   polygon([[705,587],[809,594],[793,617],[740,618]],'#ffda90');
   polygon([[705,587],[773,602],[740,618]],'#ffecbd');diamond(762,578,8,terra);
   type('星 灯 同 行',116,132,30,warm,650);
   type('木莲湖',116,207,67,paper,650);
   ctx.restore();
   type('漂 流 纸 舟',112,782,30,gold,600);type(noteDay(v),1084,782,28,tint,450,'right');
   rect(110,832,980,1.7,'#b1855079');diamond(600,832,7,gold);
   type('「'+paperChoices[v.ask]+'」',98,921,46,terra,600);
   ctx.font='550 52px '+serif;
   const lines=[];let text='';
   for(let letter of letterCopy(v)){
     if(text&&ctx.measureText(text+letter).width>919&&!/[。，、。？！…」]/.test(letter)){lines.push(text);text=''}
     text+=letter
   }
   if(text)lines.push(text);
   for(let j=0;j<4;j++){
     if(lines[j])type(lines[j],118,1048+j*94,52,ink,550);
     rect(112,1097+j*94,978,1.25,'#89652948')
   }
   type('学院浴场　·　'+bathSalts[v.salt].label,113,1454,30,tint,550);
   type(who.name,959,1447,53,ink,650,'right');
   ctx.save();ctx.translate(1033,1442);ctx.rotate(-.09);ctx.lineWidth=4.5;ctx.strokeStyle=terra;ctx.strokeRect(-42,-42,84,84);
   type('笺',0,1,54,terra,650,'center');ctx.restore();
   cardBlob=null;cardName='木莲湖回信-'+who.name+'.png';
   sel('downloadFilm').disabled=true;sel('downloadFilm').textContent='存下信笺';sel('shareFilm').hidden=true;
   partyOpen(sel('memo'));
   film.toBlob(b=>{
     cardBlob=b;sel('downloadFilm').disabled=!b;if(!b)return;
     try{const file=new File([b],cardName,{type:'image/png'});sel('shareFilm').hidden=!navigator.canShare?.({files:[file]})}catch{}
   },'image/png')
 }

// A breadcrumb belongs to this walk alone. Never write into a character page
// or an RPG slot. A warm iframe and a title-screen camera are not game saves.
 const stepKey='elias.starlit.place.1',stepNames={HALL:'训练广场',FARM:'庄园',EDGE:'边境村落',LAKE:'木莲湖',INN:'林间酒馆',BATH:'浴场',SUPPER:'食堂',COURT:'月桂回廊',VOW:'朝圣者之道',ASTRA:'观星长阶',PINES:'磐林间道'};
 for(const [key,g]of Object.entries(WALKWAYS))if(g.dawn)stepNames[key]=g.title;
 const persistedKeys=['tea','cup','reply','visits','pose','walk','lotus','returnTime'];
 let nextPause=0,lastPlace='',rejoining=false,landed=false;
 const visited=()=>{let v=safeRead(stepKey,null);return v&&Object.hasOwn(ui.names,v.id)&&Array.isArray(v.eye)&&v.eye.length===8&&v.eye.every(n=>Number.isFinite(n)&&abs(n)<6000)&&
   Array.isArray(v.pals)&&(!v.area||WALKWAYS[v.area]?.ends?.some(e=>e[0]===v.id))?v:null};
 function pinTrail(now=performance.now(),force=false){
   if(!force&&now<nextPause)return;
   nextPause=now+2650;
   if(mini?.ink||!active||!grid||!armed||!firstHome||staging||held||inTransit||rejoining||scenic||welcome||invitation||pageKey||glitch)return;
   const at=boat()?stops[2]:cam;
   if(!at||!grid.walk(at.x,at.z))return;
   const eye=[at.x,at.z,radians(at.yaw,0),at.pitch,at.fov,boat()?37:targetHeight,boat()?2:current,springPool.salt].map(n=>+n.toFixed(4));
   const area=district?.key||'',pals=getParty(),world={},time=worldHour();
   for(const key of persistedKeys)if(q.has(key))world[key]=q.get(key);
   if(lake)world.lotus=lakeWorld.serial();
   if(story)world.walk=tales.serialize();
   if(farm)Object.assign(world,{tea:farmState.tea||'',cup:farmState.cup||'',reply:+!!farmState.reply,visits:farmState.teaGiven||0,pose:['rest','nap'].includes(farmState.pose)?farmState.pose:''});
   const snapshot={id,area,eye,pals,world,time,campusVersion:3,sky:+wet,morning:morningLight()||inn&&dawnMorning&&innHour===0,meet:meetCurrent&&!meetCurrent.done?meetCurrent.key:''};
   if(district?.vistaOnly&&beforeVista)snapshot.viewFrom=vistaBookmark();
   const sig=JSON.stringify(snapshot);
   if(lastPlace===sig)return;
   lastPlace=sig;storeLocal(stepKey,{...snapshot,when:Date.now()})
 }
 let firstHome=false;
 function pickup(){
   if(landed||staging)return false;
   if(hall&&!q.has('footmark')&&!q.has('trail')&&q.get('at')==='stairs'){
     // A public link opens on the courtyard, looking up at the actual gate.
     landed=true;const p=academyEntry.CORRIDOR;
     grid.lock(null);lift=targetHeight=37;
     Object.assign(cam,{x:p.x,z:p.bottom+94,y:37,yaw:0,pitch:.111,fov:innerWidth<innerHeight?1.32:1.103});
     Object.assign(aim,cam);loadArea(true);findPlace(cam.x,cam.z);
     labels();render(0);return true
   }
   if(!q.has('footmark'))return false;
   landed=true;
   const key=q.get('trail'),a=q.get('footmark').split(',').map(Number);
   if(a.length!==8||!a.every(n=>Number.isFinite(n)&&abs(n)<6000))return false;
   const [x,z,yaw,pitch,fov,h,spot,salt]=a;
   const g=key&&gates.find(t=>t.key===key);
   grid.lock(g);
   if(g?.vistaOnly)restoreVista(q.get('viewFrom'));
   if(g?.campus||g?.vistaOnly){
     if(g.key==='BATH'&&Number.isInteger(salt)&&salt>=0&&salt<=5)springPool={salt,since:tick-20,sent:-1};
     const [u,s]=g.local(x,z);
     if(q.get('campus')==='legacy'||!g.pass(u,s)||s<0||s>g.L){
       bootArrived=true;placeAt(g,...viewFor(g));tell('接着走吧　·　'+stepNames[key],2400);return true
     }
   }
   if((key&&!g)||!grid.walk(x,z)||!key&&!grid.old.walk(x,z))return false;
   if(g){let [u,s]=g.local(x,z);if(!g.pass(u,s)||s<0||s>g.L)return false;bootArrived=true}
   if(inn)loft.check(!g&&loft.valid(x,z));
   if(g?.key==='BATH'&&Number.isInteger(salt)&&salt>=0&&salt<=5)springPool={salt,since:tick-20,sent:-1};
   current=clamp(Math.round(spot),0,stops.length-1);lift=targetHeight=clamp(h,22,60);
   Object.assign(cam,{x,y:grid.stepLevel(x,z)+lift,z,yaw,pitch:clamp(pitch,-1,1),fov:clamp(fov,.58,1.45)});
   Object.assign(aim,cam);loadArea(true);if(!g)findPlace(x,z);
   const o=roads.find(r=>distanceTo(r)<r.r+4);
   hiddenRoad=o||null;reentry=o?{distance:distanceTo(o)}:null;
   labels();render(0);how.classList.add('hide');notice();
   tell('接着走吧　·　'+stepNames[key||id],2400);return true
 }
 function followLocal(target,replace=false){
   // A bookmark on the same map changes only the fragment. Browsers otherwise
   // leave the opening scene running and never initialise the destination.
   if(edition.build!=='bag'&&target.href.split('#')[0]===location.href.split('#')[0]){
     try{history.replaceState(null,'',target.href)}
     catch{location.replace(target.href)}
     location.reload();return
   }
   if(replace)location.replace(target.href);else location.assign(target.href)
 }
 function openingChoices(){
   const saved=visited(),proceed=sel('resumeStop'),spring=sel('springStart'),letter=unreadNote();
   proceed.hidden=!saved;
   if(saved){
     const dest=stepNames[saved.area||saved.id];
     proceed.querySelector('b').textContent='继续 · '+dest;
     proceed.title='回到上次停下来的地方'+(saved.pals.length?'，和'+filterParty(saved.pals).map(k=>travelers.get(k).name).join('、')+'同行':'');
     proceed.onclick=()=>{
        if(rejoining||!invitation)return;
        const s=visited()||saved;
        proceed.disabled=true;resumeSatchel(s)
     }
   }
   spring.querySelector('b').textContent=letter?'去收信':'去浴场';
   spring.hidden=!letter&&saved?.area==='BATH';
   spring.title=letter?'去木莲湖收'+addressOf(letter)+'的回信':'去训练场的浴场，和旅伴放一只纸舟';
   spring.classList.toggle('hasLetter',!!letter);
   spring.onclick=()=>{
     if(!invitation||rejoining)return;
     if(letter){startWalk(false);sailToLake();pinTrail(performance.now(),true)}
     else{rejoining=true;storeLocal(profileKey,getParty());ui.bathe()}
   }
 }
 function homeReady(){
   firstHome=true;
   if(invitation)openingChoices();
   else if(!staging)nextPause=performance.now()+720
 }
 addEventListener('pagehide',()=>pinTrail(performance.now(),true));
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)pinTrail(performance.now(),true);
   else if(invitation&&firstHome)openingChoices()
 });
 addEventListener('pageshow',e=>{
   if(!e.persisted)return;
   rejoining=false;sel('resumeStop').disabled=false;
   if(invitation){postbox=readPost();markPost();openingChoices()}
 });
 

// A little drawing on the lake becomes an array of lights in the sky.
// Paths are drawn for this walk. Nothing is loaded from a recipient's save.
 const sparkHead='elias.starlit.sketch.1';
 const skyPapers=[
  ['星鲸','M24,60 Q46,28 84,32 Q105,31 129,54 Q145,67 158,55 Q143,35 157,20 Q169,23 172,38 Q181,25 196,29 Q194,53 170,56 Q149,98 98,93 L78,101 Q76,92 83,87 Q27,89 24,60 Z M28,69 Q42,74 52,66 M52,55 l2,0 M79,25 Q78,12 68,9 M83,24 Q85,13 95,9 M88,76 Q111,77 121,61 M171,88 l4,4 4,-4 -4,-4 Z'],
  ['蜜莓','M97,29 C73,4 61,13 61,13 Q64,28 78,33 Q34,38 31,66 Q30,94 72,104 Q105,110 122,94 Q149,100 165,74 Q181,42 137,32 Q136,25 155,15 Q128,4 109,27 Q118,16 113,6 Q96,7 97,29 Z M78,34 Q85,46 98,38 Q113,47 124,35 M102,41 Q84,48 89,72 Q92,90 123,94 M50,57 l3,-3 M70,73 l3,-4 M58,86 l2,-2 M114,61 l3,-4 M142,50 l2,-2 M143,71 l3,-3 M18,27 l3,5 6,3 -6,2 -3,6 -2,-6 -6,-2 6,-3 Z M180,86 l4,7 7,3 -7,3 -4,6 -2,-6 -7,-3 7,-3 Z'],
  ['掌印','M70,71 C50,86 64,111 86,103 Q100,98 113,103 C138,112 152,85 130,70 Q98,26 70,71 Z M54,68 C34,68 27,36 44,35 C61,34 71,65 54,68 Z M88,46 C66,53 55,13 75,11 C92,7 104,39 88,46 Z M114,46 C98,42 110,6 127,10 C149,12 137,52 114,46 Z M149,66 C132,61 142,35 158,35 C180,39 163,71 149,66 Z M91,78 Q94,72 101,78 Q113,73 109,81 L100,89 Z'],
  ['两颗心','M76,99 C18,61 16,23 46,21 Q64,19 76,43 Q90,12 113,24 C149,41 108,86 76,99 Z M137,91 Q123,82 117,73 M120,46 Q128,46 137,59 C171,15 196,62 137,91 M160,10 L164,19 L173,23 L164,27 L160,36 L156,27 L147,23 L156,19 Z'],
  ['水纹','M10,70 Q29,53 47,70 T84,70 T121,70 T158,70 T195,70 M19,90 Q39,74 58,90 T96,90 T134,90 T172,90 M43,50 Q54,24 77,42 Q90,30 108,37 Q131,12 155,46 M77,42 l-4,3 M131,44 l3,3 M107,12 L111,21 L119,24 L111,27 L107,35 L103,27 L95,24 L103,21 Z'],
  ['半月','M105,11 A48,48 0 1,0 149,79 Q111,95 92,66 Q72,36 105,11 Z M137,20 L143,35 L159,42 L143,48 L137,65 L131,48 L116,42 L131,35 Z M165,64 l3,6 7,3 -7,3 -3,8 -3,-8 -7,-3 7,-3 Z M33,36 l3,5 6,2 -6,3 -3,6 -3,-6 -5,-3 5,-2 Z'],
  ['桂冠','M78,106 Q151,92 157,39 Q173,24 170,11 Q155,13 157,39 M126,106 Q53,92 47,39 Q31,24 34,11 Q49,13 47,39 M62,76 Q37,72 29,55 Q46,53 53,65 Q45,35 52,27 Q68,43 57,66 M142,76 Q167,72 175,55 Q158,53 151,65 Q159,35 152,27 Q136,43 147,66 M102,12 L112,35 L136,38 L118,55 L123,78 L102,66 L81,78 L86,55 L68,38 L92,35 Z'],
  ['饭团','M43,82 Q53,53 87,20 Q103,5 119,20 Q158,59 161,85 Q162,102 140,102 H64 Q37,101 43,82 Z M82,102 V70 H121 V102 M65,66 l5,-5 M132,49 l3,5 M91,44 l5,-5 M109,26 l2,3 M14,53 l5,6 7,4 -7,3 -5,6 -3,-6 -6,-3 6,-4 Z M181,16 l3,7 8,4 -8,4 -3,6 -4,-6 -8,-4 8,-4 Z'],
  ['羽翼','M102,102 Q72,94 68,74 Q25,80 18,58 Q25,62 36,59 Q6,44 11,17 Q27,31 55,30 Q86,31 102,68 Q118,31 149,30 Q177,31 193,17 Q198,44 168,59 Q179,62 186,58 Q179,80 136,74 Q132,94 102,102 Z M41,45 Q64,44 78,62 M163,45 Q140,44 126,62 M102,12 L106,23 L118,29 L106,34 L102,45 L98,34 L86,29 L98,23 Z'],
  ['路标','M102,9 L139,95 L100,72 L60,95 Z M100,72 L102,9 M65,27 A49,49 0 0,0 61,90 M140,89 A49,49 0 0,0 136,27 M21,61 H47 M157,61 H183 M88,103 Q101,110 117,103'],
  ['新芽','M102,93 Q104,52 69,28 M99,65 Q44,73 34,15 Q98,11 99,65 Z M101,70 Q123,34 151,31 M109,60 Q117,3 175,19 Q169,78 109,60 Z M42,102 Q102,70 162,102 M17,64 l3,7 7,3 -7,3 -3,7 -3,-7 -7,-3 7,-3 Z'],
  ['暖焰','M101,109 C39,98 54,47 71,39 Q69,60 84,62 Q71,35 105,7 Q101,32 128,46 Q134,35 130,25 C166,57 146,102 101,109 Z M99,105 Q76,92 95,79 Q102,73 103,61 Q121,85 113,94 M39,22 l4,9 9,4 -9,4 -4,8 -4,-8 -9,-4 9,-4 Z M168,71 l3,5 6,3 -6,2 -3,6 -3,-6 -6,-2 6,-3 Z'],
  ['霜花',Array.from({length:6},(_,i)=>{let a=i*PI/3,p=(x,y)=>[102+x*cos(a)-y*sin(a),60+y*cos(a)+x*sin(a)].map(Math.round).join(',');return 'M102,60 L'+p(0,51)+' M'+p(-14,43)+' L'+p(0,31)+' '+p(14,43)+' M'+p(-11,21)+' L'+p(0,15)+' '+p(11,21)}).join(' ')],
  ['画笔','M67,78 L145,12 Q161,6 157,24 L91,89 Z M74,72 L96,83 M68,79 Q55,73 45,88 Q34,104 24,103 Q83,119 91,90 M127,75 l5,9 11,5 -11,4 -5,12 -4,-12 -12,-4 12,-5 Z M53,17 l3,7 9,3 -9,5 -3,8 -3,-8 -8,-5 8,-3 Z'],
  ['双鱼','M28,34 Q83,3 131,38 L162,15 V61 L131,38 Q92,76 28,34 Z M54,32 l2,1 M74,17 Q57,14 54,9 M176,84 Q121,115 73,80 L42,103 V57 L73,80 Q112,42 176,84 Z M150,83 l-2,-1 M126,98 Q140,101 146,109'],
  ['花枝','M102,62 C76,2 136,2 102,62 C133,3 175,43 102,62 C169,35 163,89 102,62 C171,82 130,118 102,62 C131,119 71,121 102,62 C74,116 36,82 102,62 C41,91 29,36 102,62 C43,47 69,0 102,62 Z M25,18 l3,6 6,3 -6,2 -3,7 -2,-7 -6,-2 6,-3 Z M177,83 l3,6 7,3 -7,3 -3,7 -3,-7 -7,-3 7,-3 Z'],
  ['流星','M129,9 L143,38 L176,42 L152,65 L157,98 L129,83 L100,98 L106,65 L81,42 L115,38 Z M22,83 L78,52 M46,91 L95,58 M49,109 L92,81 M61,19 l4,8 9,3 -9,3 -4,9 -4,-9 -9,-3 9,-3 Z M18,50 H43'],
  ['稻穗','M47,106 Q98,79 139,25 Q145,9 162,7 Q158,24 139,25 M120,47 Q112,23 122,16 Q130,31 120,47 Q141,26 164,35 Q144,52 120,47 M96,70 Q84,46 96,35 Q106,52 96,70 Q115,48 140,58 Q125,74 96,70 M72,90 Q58,70 67,58 Q81,72 72,90 Q97,72 116,81 Q97,97 72,90'],
  ['热茶','M54,53 H147 Q144,96 101,96 Q58,96 54,53 Z M147,61 Q175,49 163,73 Q159,82 139,81 M31,99 Q101,116 171,99 M81,41 C63,27 96,24 78,11 M103,41 C85,27 118,24 100,11 M125,41 C107,27 140,24 122,11']
 ];
 const nightInk={
  88:[1,'这颗蜜莓比我的头还大。能分你一半，另一半留给我吗？'],
  97:[2,'你快瞧！俺伸出手来，正好能和它击个掌。'],
  68:[4,'刚才水里动了一下。连鱼都浮上来看了。'],
  120:[5,'我替你数过了。落进湖里的那一半，比天上的多亮了一秒。'],
  111:[0,'它游到天上去了。水里的那一只，留给我来追。'],
  92:[6,'这次的奖品？我看，留在船头再看一遍就很好。'],
  85:[7,'这么圆的饭团，下次真给你做一个。'],
  115:[8,'你看，我的影子也有翅膀了。'],
  44:[9,'把这片星空记好。下回你来带路。'],
  42:[10,'只要抬头就看得见。我们种下的第一棵树！'],
  50:[11,'这一次我听你的，留最后一点火，好让你看清我的脸。'],
  98:[12,'有一片落在你肩上了。别动，我给你接着。'],
  63:[13,'这幅画的落款，该写两个人的名字。'],
  112:[14,'它们是不是也在玩踩影子的游戏？'],
  122:[15,'花落下来以前，先许个愿。好了，我闭着眼。'],
  125:[16,'我刚才想追，跑了两步才想起来，咱们在船上。'],
  201:[17,'我种了半辈子的地，头回看见穗子长到月亮边上。'],
  202:[18,'杯子别收，等最后一颗星落进去再喝。']
 };
 const inkTones=[
   ['晴桃','#ff8586','#ffde93','#ff9dc2'],['松露','#70ffcd','#b9eab2','#56c9ff'],['柠金','#ffce65','#ffe9b8','#ffc478'],['幻梦','#cc93ff','#ffbffd','#75baff'],['月白','#77dfff','#eff4f2','#cbbfff']
 ];
 const paperOf=k=>nightInk[k]?.[0]??((+k||0)*11%skyPapers.length);
 const inkBytes=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const unink=s=>{
   let str=s.replace(/-/g,'+').replace(/_/g,'/');
   try{return Uint8Array.from(atob(str),c=>c.charCodeAt(0))}catch{return new Uint8Array()}
 };
 // One point uses two bytes. The high bit of y lifts the pen.
 function compressShape(strokes,mode,colors=null){
   // Format 7 keeps existing links stable. Format 8 also stores a palette
   // index per pen stroke so a reply preserves the first artist's colours.
   if(colors?.some(c=>c!==mode)){
     const raw=[8,mode,strokes.length];
     for(let [i,p] of strokes.entries()){
       if(!p.length||p.length>248)return '';
       raw.push(colors[i]??mode,p.length);
       for(let [x,y] of p)raw.push(round(clamp(x,0,204)),round(clamp(y,0,122)))
     }
     return raw.length>514?'':inkBytes(raw)
   }
   let flat=[7,mode];
   for(const path of strokes)for(let i=0;i<path.length;i++)flat.push(round(clamp(path[i][0],0,204)),round(clamp(path[i][1],0,122))+(i===0?128:0));
   return inkBytes(flat)
 }
 function inkMessage(code){
   if(typeof code!=='string'||!code||code.length>704||!/^[A-Za-z0-9_-]+$/.test(code))return null;
   let raw=unink(code);
   if(raw.length<4||raw.length>514||raw[1]>=inkTones.length)return null;
   if(raw[0]===8){
     let n=raw[2],i=3,lines=[],colors=[];if(n<1||n>35)return null;
     for(let j=0;j<n;j++){
       if(i+2>raw.length)return null;
       const hue=raw[i++],size=raw[i++];
       if(hue>=inkTones.length||size<1||size>248||i+size*2>raw.length)return null;
       const p=[];for(let t=0;t<size;t++){
         const x=raw[i++],y=raw[i++];if(x>204||y>122)return null;p.push([x,y])
       }
       lines.push(p);colors.push(hue)
     }
     return i===raw.length?{mode:raw[1],colors,lines}:null
   }
   if(raw.length%2||raw[0]!==7)return null;
   let lines=[];
   for(let i=2;i<raw.length;i+=2){
     let x=raw[i],b=raw[i+1],y=b&127;
     if(x>204||y>122)return null;
     if(b>127)lines.push([]);if(!lines.length||lines.length>40)return null;
     lines.at(-1).push([x,y])
   }
   return {mode:raw[1],lines}
 }
 // Match point density to arc length. Endpoints survive re-sampling, even
 // when a finger starts a separate stroke with a single dot.
 function evenInk(arr,budget=210){
   const walks=arr.map(pts=>{
     let d=0,p=pts.map(([x,y],i)=>{if(i)d+=hypot(x-pts[i-1][0],y-pts[i-1][1]);return [x,y,d]});
     return {p,d}
   });
   const sum=walks.reduce((t,v)=>t+v.d,0),used=arr.length*2;
   const gap=max(3.05,sum/max(1,budget-used));
   return walks.map(({p,d})=>{
    if(!d)return [p[0].slice(0,2)];
    let n=Math.ceil(d/gap),out=[],j=1;
    for(let i=0;i<=n;i++){
      let f=d*i/n;
      while(j<p.length-1&&p[j][2]<f)j++;
      let a=p[j-1],b=p[j],t=(f-a[2])/max(.000001,b[2]-a[2]);
      out.push([round(a[0]+(b[0]-a[0])*t),round(a[1]+(b[1]-a[1])*t)])
    }
    return out
   })
 }
 function sampleDrawing(index){
   let paths=[];
   for(let part of skyPapers[index][1].split('M').slice(1)){
     const curve=document.createElementNS('http://www.w3.org/2000/svg','path');
     curve.setAttribute('d','M'+part);
     let len=curve.getTotalLength(),n=Math.max(1,Math.ceil(len*1.1)),p=[];
     for(let i=0;i<=n;i++){
       const v=curve.getPointAtLength(len*i/n);p.push([v.x,v.y])
     }
     paths.push(p)
   }
   return evenInk(paths)
 }


// A sketch, a little boat and a private, replayable invitation.
// Only the coloured dots & companion numbers go into the share URL.
 const inkScreen=sel('wishLake'),padSky=sel('skyPad'),lineSky=sel('inkLine'),inks=sel('inkPaint'),skyDesk=sel('draftDesk'),barSky=sel('sparkBar');
 let inkBooted=false,inkRepaint=0,sketchFinger=-1;
 function skyReady(){
   if(staging||!active||!lake||inkBooted||invitation||!q.has('spark'))return;
   inkBooted=true;
   const query=q.get('spark');
   if(query.length>730)return;
   const local=/^album-(\d{0,3}(?:_\d{1,3})?)\.([A-Za-z0-9_-]+)$/.exec(query);
   let gift=unpackDrawing(local?local[2]:query);
   if(gift&&local){gift.saved=true;gift.team=filterParty(local[1].split('_'))}
   if(gift||query==='paint'||/^paint-\d{1,3}-[0-4]$/.test(query)){
     const [,letter,salt]=query.split('-');
     openInk(gift?0:+letter||0,gift?null:salt!=null?+salt:null,gift)
   }
 }
 function drawTogether(who=0,salt=null){
   partyClose();
   if(!lake){ui.skyLetter(who?'paint-'+who+'-'+(salt??2):'paint');return}
   openInk(who,salt)
 }
 function skyStory(holder){
   const b=element('button'),l=element('div'),i=element('i');
   b.dataset.sky='paint';
   i.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 1v4M12 13v4M4 9h4M16 9h4M9 6 6 3m9 3 3-3M9 12l-3 3m9-3 3 3M5 18l-2 3m14-2 2 3M12 20v2"/></svg>';
   l.append(element('strong','湖上烟花'),element('small','用手指画一笔。把这片夜空送给朋友。'));
   b.append(i,l,element('span','登船'));b.onclick=()=>drawTogether();holder.prepend(b);skyBookEntry(holder)
 }
 function openInk(who=0,salt=null,gift=null){
   if(!lake||!active||staging||mini||welcome||scenic||invitation)return;
   clearKeys();clearFocus();halt();showWays(false);silence();notice();partyClose();speech.hidden=true;
   if(boat())lakeWorld.row(false);
   if(district||!grid.old.walk(cam.x,cam.z))jump(0,true);
   const party=gift?.team??filterParty([who,...getParty()]),k=party[0]||0;
   lightShow=cinema=null;lakeConcert=-1;menu.hidden=learn.hidden=true;signals.clear();if(story)tales.hidePop();
   const design=gift?.design??paperOf(k),mode=gift?.mode??salt??({88:0,97:2,98:4,50:0,120:3,68:1}[k]??(k%5));
   mini={ink:true,phase:'',clock:0,previous:{...cam},light:[lightStage,wet,night,dusk,rain,lift,targetHeight],party,design,mode,guest:!!gift,crafted:!!gift&&gift.design==null,sketch:gift?.lines||sampleDrawing(design),colors:gift?.colors?.slice()||[],saved:!!gift?.saved,reply:false,started:false,fromLetter:!!who};
   const v=mini;
   district=region=null;lightStage=2;night=1;dusk=0;rain=0;wet=false;
   inkScreen.hidden=false;el.classList.add('inGame');zone.classList.add('inGame');root.querySelector('.trim').inert=true;reach.hidden=true;
   const names=party.map(i=>travelers.get(i).name);
   sel('skyNames').querySelector('b').textContent=(names.length?names.join('、')+'　·　':'')+'木莲湖';
   sel('skyFaces').replaceChildren(...party.map(i=>portraitDisc(i)));
   sel('skyFaces').hidden=!party.length;
   icon('inkAudio',sound()?'music':'mute',sound()?'关闭声音':'开启声音',sound());
   sel('inBottle').querySelector('h2').textContent=gift?.saved?'重温这一晚的烟花':gift?.colors?'有人送你一场彩色烟花':'有人给你留了一场烟花';
   sel('lightGift').textContent=gift?.saved?'再看一次':'一起看';
   prepareInk();inkPhase(gift?'gift':'edit');
   frameSky(0);sync();render(0);prev=performance.now();
   (gift?sel('lightGift'):sel('liftOff')).focus({preventScroll:true})
 }
 function closeInk(){
   const v=mini;if(!v?.ink)return;
   sketchFinger=-1;cancelAnimationFrame(inkRepaint);inkRepaint=0;
   sel('shareSketch').hidden=true;inkScreen.hidden=true;signals.clear();
   [lightStage,wet,night,dusk,rain,lift,targetHeight]=v.light;
   Object.assign(cam,v.previous);Object.assign(aim,cam);root.querySelector('.trim').inert=clean();
   sync();refreshDock();how.classList.add('hide')
 }
 function inkPhase(phase){
   if(!mini?.ink)return;
   mini.phase=phase;inkScreen.dataset.phase=phase;lineSky.hidden=true;sel('sparkNews').hidden=true;paintKeep();
   skyDesk.hidden=phase!=='edit';sel('inBottle').hidden=phase!=='gift';
   barSky.hidden=phase!=='hold';sel('shareSketch').hidden=true;
   sel('sendInk').textContent='分享烟花';
   if(phase==='edit')paintInk()
 }
 function prepareInk(){
    let v=mini;if(!v?.ink)return;
    if(!inks.children.length)for(let [i,p] of inkTones.entries()){
     let b=element('button'),swatch=element('i');b.title=bathSalts[i].label+' · '+p[0];b.setAttribute('aria-label',b.title);
     swatch.style.setProperty('--tone',p[1]);swatch.style.setProperty('--edge',p[3]);
     b.append(swatch);inks.append(b);
     b.onclick=()=>{if(mini?.ink){mini.mode=i;paintInk();playNote([392,493,587,659,784][i],.36,0,.038)}}
    }
    paintInk()
 }
 function paintInk(){
   let v=mini;if(!v?.ink)return;
   const paper=padSky.getContext('2d'),tone=inkTones[v.mode],seed=skyPapers[v.design];
   const hint=sel('inkHint'),n=v.party[0],by=n&&v.design===paperOf(n)?travelers.get(n).name+'的':'';
   let label=v.reply?'换支颜色，接着画。放完烟花就能发回去。':v.crafted?'每一笔都能换颜色。':by+'「'+seed[0]+'」。试着画一笔，换成你自己的。';
   if(hint.textContent!==label)hint.textContent=label;
   for(const [j,b]of [...inks.children].entries())b.setAttribute('aria-pressed',String(j===v.mode));
   sel('skyPlaceholder').hidden=!!v.sketch.length;sel('liftOff').disabled=!v.sketch.length;
   sel('inkUndo').disabled=!v.crafted||!v.sketch.length;sel('inkClear').disabled=!v.sketch.length;
   paper.save();paper.setTransform(5,0,0,5,0,0);paper.clearRect(0,0,204,122);
   for(let i=0;i<164;i++){
     const a=(2+i*29.7247)%204,b=(2+17.56*i+.11*i*i)%122;
     paper.fillStyle=i%5?'#bce5ff78':'#ffe9a490';
     paper.beginPath();paper.arc(a,b,i%15?.254:.61,0,2*PI);paper.fill()
   }
   paper.beginPath();paper.lineWidth=.34;paper.strokeStyle='#82bdc93d';paper.setLineDash([1.3,2.6]);
   for(let r of [24.3,47]){paper.moveTo(102+r,61);paper.arc(102,61,r,0,2*PI)}paper.stroke();paper.setLineDash([]);
   for(let [j,path]of v.sketch.entries()){
     const hue=(v.colors[j]==null?tone:inkTones[v.colors[j]])[j%3+1];paper.lineWidth=.88;paper.strokeStyle=hue;paper.fillStyle='#fff3ca';
     paper.lineCap='round';paper.lineJoin='round';paper.shadowColor=hue;paper.shadowBlur=13;paper.beginPath();
     path.forEach(([x,y],i)=>i?paper.lineTo(x,y):paper.moveTo(x,y));paper.stroke();
     paper.shadowBlur=6;
     let d=0;for(let [i,[x,y]]of path.entries()){
       d+=i?hypot(x-path[i-1][0],y-path[i-1][1]):0;
       if(i&&d<6.2&&i!==path.length-1)continue;
       d=0;paper.beginPath();paper.arc(x,y,i?.54:1.13,0,2*PI);paper.fill()
     }
   }
   paper.restore()
 }
 function drawDot(e,first=false){
   const v=mini;if(!v?.ink||v.phase!=='edit')return;
   if(first){
      if(sketchFinger!==-1||e.button!==0)return;
      e.preventDefault();
      if(!v.crafted){v.sketch=[];v.colors=[];v.crafted=true}
      if(v.sketch.length>=35){sel('inkHint').textContent='画得够满啦。可以撤回上一笔，也可以点亮夜空。';return}
      sketchFinger=e.pointerId;padSky.setPointerCapture?.(e.pointerId);v.sketch.push([]);v.colors.push(v.mode);
   }
   if(e.pointerId!==sketchFinger)return;
   let r=padSky.getBoundingClientRect(),path=v.sketch.at(-1);if(!r.width||!path)return;
   let x=clamp((e.clientX-r.left)/r.width*204,1.5,202.5),y=clamp((e.clientY-r.top)/r.height*122,1.5,120.5);
   const last=path.at(-1);
   if(!last||path.length<860&&hypot(x-last[0],y-last[1])>.91)path.push([x,y]);
   if(!inkRepaint)inkRepaint=requestAnimationFrame(()=>{inkRepaint=0;paintInk()})
 }
 padSky.addEventListener('pointerdown',e=>drawDot(e,true));
 padSky.addEventListener('pointermove',e=>{if(e.pointerId===sketchFinger)drawDot(e)});
 for(let ev of ['pointerup','lostpointercapture','pointercancel'])padSky.addEventListener(ev,e=>{
   if(e.pointerId===sketchFinger){
    sketchFinger=-1;if(mini?.ink){
      if(mini.sketch.at(-1)?.length>310)mini.sketch[mini.sketch.length-1]=evenInk([mini.sketch.at(-1)],244)[0];
      playNote(390+40*(mini.sketch.length%7),.37,0,.028);paintInk()
    }
   }
 });
 sel('nextSketch').onclick=()=>{
   let v=mini;if(!v?.ink)return;
   v.order??=[...new Set([paperOf(v.party[0]),paperOf(v.party[1]),3,0,16,5,...skyPapers.keys()])];
   v.design=v.order[(v.order.indexOf(v.design)+1)%v.order.length];
   v.crafted=v.guest=v.reply=false;v.colors=[];v.sketch=sampleDrawing(v.design);paintInk()
 };
 sel('inkUndo').onclick=()=>{if(mini?.ink){mini.sketch.pop();mini.colors.pop();paintInk()}};
 sel('inkClear').onclick=()=>{if(mini?.ink){mini.sketch=[];mini.colors=[];mini.crafted=true;mini.guest=mini.reply=false;paintInk()}};
 sel('editInk').onclick=()=>{
    const v=mini;if(!v?.ink||!v.rings)return;
    // Bring the same art back onto the drawing pad. Existing lines keep their ink.
    v.sketch=v.rings.map(path=>path.slice());
    v.colors=v.rings.map((_,i)=>v.ringColors?.[i]??v.mode);
    if(v.guest||!v.crafted)v.mode=(v.mode+3)%inkTones.length;
    v.reply=v.guest&&!v.saved;v.guest=false;v.crafted=true;
    inkPhase('edit')
 };
 sel('inkAudio').onclick=()=>{toggleMusic();icon('inkAudio',sound()?'music':'mute',sound()?'关闭声音':'开启声音',sound())};
 sel('inkOut').onclick=()=>stopActivity();
 function readyShow(){
    const v=mini;if(!v?.ink||!v.sketch.length)return;
    const lines=v.crafted&&!v.guest?evenInk(v.sketch):v.sketch;
    const msg=compressShape(lines,v.mode,v.colors);
    const decoded=inkMessage(msg);if(!decoded){sel('inkHint').textContent='这一笔有点长。试试撤一笔。';return}
    v.rings=decoded.lines;v.ringColors=decoded.colors;v.letter=v.crafted?msg:'night-'+v.design+'-'+v.mode;v.clock=0;v.noteStep=0;
    v.particles=v.rings.flatMap((r,j)=>r.map(([x,y],i)=>({x,y,p:i?r[i-1]:null,j})));
    v.total=v.particles.length;v.lineSaid=false;
    inkPhase('show');playNote(392,.89,0,.05);playNote(587.33,1.37,.18,.048);
    canvas.focus({preventScroll:true})
 }
 for(let id of ['againInk','lightGift','liftOff'])sel(id).onclick=readyShow;
 function inkLink(){
    if(!mini?.ink||!mini.letter)return '';
    const link=new URL(STAR_BASE);
    link.hash=new URLSearchParams({spark:mini.letter,pals:mini.party.join(',')});
    return link.href
 }
 async function sendSky(){
   const link=inkLink(),me=mini;
   if(!link)return;
   if(navigator.share&&coarse){
     try{await navigator.share({title:'星灯同行 · 湖上烟花',text:me.reply?'我又添了一笔，一起看！':'我在木莲湖给你留了一场烟花。',url:link});return}
     catch(err){if(err.name==='AbortError')return}
   }
   const hint=sel('shareHint'),field=sel('skyInvite');
   let okay=false;
   try{await navigator.clipboard.writeText(link);okay=true}catch{}
   if(me!==mini)return;
   if(!okay){
     field.value=link;sel('shareSketch').hidden=false;field.focus();field.select();field.setSelectionRange(0,link.length);
     try{okay=document.execCommand('copy')}catch{}
   }
   if(okay){sel('shareSketch').hidden=true;sel('sendInk').textContent='链接已复制';playNote(880,.4)}
   else hint.textContent='复制这条链接，朋友打开就能看。'
 }
 sel('sendInk').onclick=sendSky;sel('closeSketch').onclick=()=>sel('shareSketch').hidden=true;
 sel('stillInk').onclick=()=>takeCard();
 function inkKey(e){
   if(e.code==='Escape'){
     e.preventDefault();
     if(!sel('shareSketch').hidden)sel('shareSketch').hidden=true;
     else stopActivity();return
   }
   if(e.repeat)return;
   if(e.code==='KeyM')sel('inkAudio').click();
   if(e.code==='KeyK'&&['show','hold'].includes(mini.phase))takeCard();
   if(e.code==='Enter'&&root.activeElement?.tagName!=='BUTTON'&&['edit','gift','hold'].includes(mini.phase)){e.preventDefault();readyShow()}
   if(e.code==='Tab'){
      let list=[...inkScreen.querySelectorAll('button:enabled,input')].filter(n=>n.offsetParent);
      if(!e.shiftKey&&root.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}
      else if(e.shiftKey&&root.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}
   }
 }


 // Favourites live in this browser. A replay borrows its own cast, never the walking party.
 const keepButton=sel('keepInk'),skyBook=sel('skyBook'),skyShelf=sel('skyShelf');
 const sketchLimit=36;
 let praiseTimer=0;
 function unpackDrawing(token){
   if(typeof token!=='string'||token.length>704)return null;
   const fixed=/^night-(\d\d?)-([0-4])$/.exec(token);
   if(fixed&&+fixed[1]<skyPapers.length)return {mode:+fixed[2],design:+fixed[1],lines:sampleDrawing(+fixed[1])};
   return inkMessage(token)
 }
 function collectSkies(){
   let arr=safeRead(sparkHead,[]);
   if(!Array.isArray(arr))return [];
   return arr.slice(0,sketchLimit).filter(e=>{
     if(!e||!Number.isSafeInteger(e.time)||e.time<1||e.time>8640000000000000||!Array.isArray(e.team)||e.team.length>2)return false;
     if(!e.team.every(i=>travelers.has(i))||typeof e.shape!=='string'||e.shape.length>704)return false;
     let fixed=/^night-(\d\d?)-([0-4])$/.exec(e.shape);
     return fixed?+fixed[1]<skyPapers.length:!!inkMessage(e.shape)
   })
 }
 function sameNight(a,v){return v.letter===a.shape&&a.team.join(',')===v.party.join(',')}
 function paintKeep(){
    const v=mini;
    keepButton.hidden=!(v?.ink&&v.phase==='hold');
    if(keepButton.hidden)return;
    const got=collectSkies().some(e=>sameNight(e,v));
    keepButton.setAttribute('aria-pressed',String(got));
    keepButton.querySelector('b').textContent=got?'已收藏':'收藏';
    keepButton.title=got?'从烟花收藏中取下':'收藏到同行手记';
    keepButton.setAttribute('aria-label',keepButton.title);
    sel('editInk').textContent=v.guest?'接着画':'再画一笔'
 }
 function inkStatus(text){
   const b=sel('sparkNews');clearTimeout(praiseTimer);
   b.textContent=text;b.hidden=false;
   praiseTimer=setTimeout(()=>{b.hidden=true},2770)
 }
 keepButton.onclick=()=>{
   const v=mini;if(!v?.ink||v.phase!=='hold'||!v.letter)return;
   let saved=collectSkies(),index=saved.findIndex(e=>sameNight(e,v));
   if(index>=0)saved.splice(index,1);
   else{
     if(saved.length>=sketchLimit){inkStatus('已经收了 36 场烟花。打开一场旧作，点「已收藏」就能取下。');return}
     saved.unshift({team:[...v.party],shape:v.letter,time:Date.now()})
   }
   try{localStorage.setItem(sparkHead,JSON.stringify(saved))}
   catch{inkStatus('浏览器没有存下。可以先用「分享烟花」复制链接。');return}
   paintKeep();
   if(index<0){playNote(587,.54);playNote(880,.61,.135);inkStatus('收好了，来「手记」里再看。')}
   else{playNote(440,.41);inkStatus('已从手记取下。再点收藏可以放回去。')}
 };
 addEventListener('storage',e=>{if(e.key===sparkHead&&mini?.ink)paintKeep()});
 function previewSketch(c,art){
    c.width=408;c.height=244;
    const g=c.getContext('2d');g.scale(2,2);
    const mist=g.createRadialGradient(116,106,0,105,86,143);
    mist.addColorStop(0,'#25475e');mist.addColorStop(.6,'#102540');mist.addColorStop(1,'#081225');
    g.fillStyle=mist;g.fillRect(0,0,204,122);
    for(let i=0;i<150;i++){g.fillStyle=i%12?'#d9ffff8a':'#fce194fc';g.fillRect((23+i*7.81)%204,(37+21.59*i+.27*i*i)%122,i%12?.52:1.04,i%12?.52:1.04)}
    g.lineJoin=g.lineCap='round';g.lineWidth=.94;
    for(const [j,p]of art.lines.entries()){
       const color=inkTones[art.colors?.[j]??art.mode][j%3+1];
       g.beginPath();g.moveTo(...p[0]);for(let loc of p)g.lineTo(...loc);
       g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=9;g.stroke();g.shadowBlur=4;
       g.fillStyle='#fffadc';for(let [i,[x,y]]of p.entries())if(i%2===0){
        g.beginPath();g.arc(x,y,i%8===0?1.07:.59,0,2*PI);g.fill()
       }
    }
 }
 function replaySaved(e){
   const gift=unpackDrawing(e.shape);if(!gift)return;
   partyClose();
   if(!lake){ui.skyLetter('album-'+e.team.join('_')+'.'+e.shape);return}
   openInk(0,null,{...gift,team:e.team,saved:true})
 }
 function showSkies(){
    const all=collectSkies();if(!all.length){showJournal();return}
    partyOpen(skyBook);skyShelf.replaceChildren();
    for(const e of all){
       const art=unpackDrawing(e.shape);if(!art)continue;
       const b=element('button'),miniature=element('canvas'),d=new Date(e.time);
       previewSketch(miniature,art);
       const team=e.team.map(k=>travelers.get(k).name).join('、')||'独自泛舟';
       const label=(d.getMonth()+1)+' 月 '+d.getDate()+' 日　·　'+(art.design!=null?skyPapers[art.design][0]:art.colors?'彩色手绘':'手绘');
       b.append(miniature,element('strong',team),element('small',label));
       b.type='button';b.onclick=()=>replaySaved(e);b.setAttribute('aria-label','重看 '+team+' · '+label);
       skyShelf.append(b)
    }
    skyShelf.scrollTop=0
 }
 function skyBookEntry(holder){
    const all=collectSkies();if(!all.length)return;
    const b=element('button'),l=element('div'),i=element('i');
    b.dataset.sky='book';i.innerHTML=smallStar;
    l.append(element('strong','烟花收藏 · '+all.length),element('small','连同那晚的旅伴，一起留在这里。'));
    b.append(i,l,element('span','翻看'));b.onclick=showSkies;holder.prepend(b)
 }
 sel('fromSkies').onclick=showJournal;sel('shelfOut').onclick=partyClose;
 skyBook.addEventListener('click',e=>{if(e.target===skyBook)partyClose()});


// The boat and every light are in lake space. The reflection pass sees the
// same paths as the observer, with the eye mirrored across the water.
 function frameSky(dt){
   const v=mini;if(!v?.ink)return;
   let showing=v.phase==='show'||v.phase==='hold';
   const t=showing?v.clock+=dt:0;
   if(showing&&v.phase==='show'){
     const score=[[1.12,329.63],[1.59,493.88],[2.04,587.33],[2.41,659.25],[3.03,987.77],[3.38,880],[4.19,784],[4.64,659],[5.42,1174.66],[5.65,987.77],[5.88,784],[7.06,587.33],[8.14,440]];
     while(v.noteStep<score.length&&t>=score[v.noteStep][0]){
       let [at,hz]=score[v.noteStep++];if(t-at<.24)playNote(hz,1.69,0,.047);
       if([1,7,9].includes(v.noteStep))nightSurf(v.noteStep)
     }
     const when=reduced?.6:5.83;
     if(t>when&&!v.lineSaid){
        v.lineSaid=true;
        const first=v.party[0],name=travelers.get(first)?.name;
        const special=!v.crafted&&v.design===paperOf(first)?nightInk[first]?.[1]:'';
        const general=['我刚刚在水里，又看了一遍。','等一会儿再划回去吧。水面一动，它就散了。','你画的那一笔，我闭上眼睛也认得。','这一笔落下来的时候，我刚好在看你。','原来你刚才藏起来的，是这个。','我们再放一次吧。这回换我来画！'];
        const word=v.reply?'你画一笔，我画一笔。好了，这下谁都认得出来了。':!name?'天上一幅，湖里一幅。':special||general[(first+v.mode)%general.length];
        lineSky.querySelector('b').textContent=name||'木莲湖';lineSky.querySelector('span').textContent=word;lineSky.hidden=false
     }
     if(t>when+3.95)inkPhase('hold')
   }
   const a=innerWidth/max(1,innerHeight),phase=reduced?0:tick;
   const gentle=showing&&!reduced?sin(min(1,t/5.8)*PI):0;
   cam.x=1103;cam.z=1134;
   cam.y=16+(reduced?0:.65*sin(phase*.76));cam.yaw=-.037+(reduced?0:.003*sin(phase*.45));cam.pitch=(a<.79?.164:.183)+.026*gentle;
   cam.fov=(a<.79?1.373:1.146)+.023*gentle;
   Object.assign(aim,cam)
 }
 function nightSurf(k){
    if(!notesContext||!localEffectGain()||reduced)return;
    try{
      const a=notesContext,n=Math.round(a.sampleRate*1.3),b=a.createBuffer(1,n,a.sampleRate),v=b.getChannelData(0);
      let x=0;for(let i=0;i<n;i++){
        let t=i/n;x=x*.949+(Math.random()-.5)*.24;
        v[i]=x*(.48+.36*sin(i*.00231))+.025*(Math.random()-.5)*(1+t)
      }
      const o=a.createBufferSource(),mix=a.createGain(),f=a.createBiquadFilter();
      const t=a.currentTime+.061;
      f.type='lowpass';f.frequency.value=k===1?490:745;o.buffer=b;
      mix.gain.setValueAtTime(.0001,t);mix.gain.exponentialRampToValueAtTime(.36,t+.04);
      mix.gain.exponentialRampToValueAtTime(.001,t+1.19);
      o.connect(f);f.connect(mix);mix.connect(chimesOut());
      o.onended=()=>{o.disconnect();f.disconnect();mix.disconnect()};o.start(t)
    }catch{}
 }
 function paperNight(m){
   const v=mini;if(!v?.ink)return;
   const {quad,line,halo,card}=m,{sqrt,floor}=Math,tone=inkTones[v.mode],gold='#ffd47c',pale='#ffedb9',aqua='#73ebf3';
   const showing=v.phase==='show'||v.phase==='hold';
   const dim=reduced?0:tick,clock=poseForPhoto?7.32:reduced?7.6:v.clock,t=showing?clock:0;
   const mobile=small(),width=innerWidth/max(innerHeight,1),beta=-.037,C=cos(beta),S=sin(beta);
   const T=PI*2,motion=reduced?0:1;
   const loc=(x,y,z)=>[1103+C*x-S*z,y,1134-S*x-C*z];
   const roll=motion*.012*sin(dim*.78),deck=(x,y,z)=>loc(x,-4+y+.69*motion*sin(dim*.76)+x*roll,z);
   const smooth=t=>t*t*(3-2*t),sweep=(a,b,t)=>smooth(clamp((t-a)/(b-a)));
   const extent=mobile?38:82,prow=132;
   for(let j=0;j<15;j++){
     let a=32+j*6.8,b=a+6.79,h=x=>extent*(1-.238*sweep(105,136,x));
     for(let i=-2;i<2;i++){
       quad('boards',deck(h(b)*i*.5,0,b),deck(h(b)*(i+1)*.5,0,b),deck(h(a)*i*.5,0,a),deck(h(a)*(i+1)*.5,0,a),1.12+.055*sin(j*543+i),14)
     }
   }
   for(let side of [-1,1]){
     const x=side*extent,X=x*.79;
     line('wood',deck(x,-1,35),deck(x,-1,105),5.4,1.47,14);
     line('wood',deck(x,-1,105),deck(X,-1,133),5.3,1.42,14);
     line('#efa259',deck(x,1.36,35),deck(x,1.36,105),1.05,1.05,11);
     line('#efa259',deck(x,1.36,105),deck(X,1.36,133),1.05,1.05,11);
     for(let z of [85,121]){
       let u=x*(z===85?.926:.789),p=deck(u,9,z);
       line('#412637',deck(u,0,z),deck(u,4.8,z),9,1.42,14);
       line('#ffa634',deck(u,4.1,z),deck(u,15,z),7.34,1,11);
       for(let p of [3.94,14.74])line('#aa6337',deck(u,p-.7,z),deck(u,p+.69,z),8.52,1.1,14);
       for(let d of [-1,1])line('#944132',deck(u+d*3.42,4.1,z-3.62),deck(u+d*3.42,14.62,z-3.62),.66,1.24,14);
       halo(p,20,24,'#ff963c',.63+.04*sin(3.4*dim));halo(deck(u,8.6,z-3.79),7.8,9.1,pale,.97);
     }
   }
   line('wood',deck(-extent*.8,-.2,prow),deck(extent*.8,-.2,prow),6.42,1.41,14);
   line('#d79549',deck(-extent*.8,3.16,prow),deck(extent*.8,3.16,prow),1.2,1.3,11);
   const rug=extent*.372;
   quad('woven',deck(-rug,.15,105),deck(rug,.15,105),deck(-rug,.15,59),deck(rug,.15,59),1.41,14);
   foldedNote(m,deck(v.party.length===1?13:0,1.83,84),dim,.612,tone[1],-.54);
   for(let [i,k]of v.party.entries()){
      const r=travelers.get(k),side=i?1:-1,X=v.party.length===1?-5:side*(mobile?min(17,width*40):43),z=i?104:101;
      let angle=4;
      if(!showing||t>6.18+i*.32){
        const l=t-6.18-i*.32;
        angle=!showing||reduced?0:Math.max(0,4-floor(l*7.6))*(i?1:-1);
      }
      const skip=clamp((t-6.72-i*.32)*1.8),lift=sin(skip*PI)*8*motion,b=deck(X,.51,z);
      const h=pixel(m,b,r,angle,1,lift+sin(dim*2.51+i)*.396*motion,1.13);
      if(showing&&t>6.8+i*.3&&t<8.48+i*.3)card('heart',deck(X,h+3+lift,z),8.8,8.8,1.68,6);
   }
   // Little fireflies float over the lotus blossoms before the show.
   for(let j=0;j<28;j++){
     let f=loc(225*sin(j*6.97+dim*.019),10+23*(1+cos(dim*.53+j)),166+(j*33.167)%309);
     halo(f,3.54,3.54,j%2?pale:aqua,.57+.24*sin(dim*1.2+j))
   }
   if(!showing)return;
   const D=515,range=min(.591,width*(mobile?.686:.615)),size=range*D/102;
   const top=D*(mobile?.52:.537)+13,stretch=t=>1-exp(-max(0,t)*2.33);
   const heat=(x,y,d,col,g,r=1)=>{
     let q=loc(x,y,d);
     halo(q,10.4*r,10.4*r,col,.92*g);halo(q,3.9*r,3.9*r,pale,1.41*g)
   };
   const dash=(a,b,w,hue,intensity)=>{
     let x=b[0]-a[0],y=b[1]-a[1],k=w/max(.1,hypot(x,y)),u=-k*y,v=k*x;
     quad(hue,loc(a[0]-u,a[1]-v,a[2]),loc(a[0]+u,a[1]+v,a[2]),loc(b[0]-u,b[1]-v,b[2]),loc(b[0]+u,b[1]+v,b[2]),1,12,null,clamp(intensity))
   };
   const head=t=>[17*sin(t*PI*1.37)*(1-t),-10+(top+10)*t*(1.78-.78*t),D-(1-t)*87];
   // Draw the whole stroke with the additive pass so the reflected ink also blooms.
   m.run(m.fx,()=>{
      if(t<1.6){
       for(let n=0;n<38;n++){
         let life=n/38,f=(t-life*.451)/1.12;if(f<0||f>1)continue;
         let p=head(f);heat(p[0]+sin(n*5.38)*7*life,p[1],p[2],n%2?gold:pale,(1-life)*1.09,1.21-life*.61)
       }
      }
      if(t>1.12){
        const d=t-1.12,flash=exp(-d*4.5);if(flash>.01)halo(loc(0,top,D),233,233,pale,1.22*flash);
        const count=v.total;
        let prev=null;
        for(let i=0;i<count;i++){
          const b=v.particles[i],h=i/max(1,count-1),moment=d-h*.82;
          if(moment<=0)break;
          let grow=sweep(0,1.32,moment),r=grow*(1+.135*sin(PI*grow)),g=clamp(3*moment)*(.774+.21*sin(dim*3+i*3.5));
          const col=(v.ringColors?inkTones[v.ringColors[b.j]]:tone)[b.j%3+1];
          const seed=sin(i*143.327),sway=motion*.73*sin(dim*1.9+i);
          const a=[(b.x-102)*size*r+seed*(1-grow)*56+sway,top+(61-b.y)*size*r+sin(i*5.3)*41*(1-grow)+sway,D+(1-grow)*77*cos(i*3.7)+seed*3.2];
          const bulb=mobile?1.38:1.9;
          if(b.p&&prev&&grow>.42)dash(prev,a,bulb,col,.86*grow);
          heat(...a,col,g,(mobile?.827:1.19)*(1.25-.31*grow));
          if(i%8===0)halo(loc(...a),29,29,col,.29*g);
          if(i%9===0&&t>3.75&&!reduced){
           const fall=(dim*.59+i*.546)%1;
           halo(loc(a[0]+8*fall,a[1]-fall*fall*76,a[2]),4.8,5.2,col,.86*(1-fall))
          }
          prev=a
        }
      }
      // Each group has different launch time and local gravity. Small outer
      // shells use long gold trails, the central circle sheds points of light.
      const burst=(start,x,y,d,w,hue,n,wake)=>{
        const a=t-start;
        if(a<-.984||a>2.72)return;
        if(a<0){
          for(let i=0;i<18;i++){
             let f=1+(a-i*.014)*1.021;if(f<0)break;
             heat(x*(.84+.16*f)+sin(1.8*i)*2,y*(1.86*f-.86*f*f),d,gold,1.08-i*.056,.92)
          }
          return
        }
        let warm=exp(-a*6.6);
        const amount=1-sweep(1.13,2.7,a);
        if(warm>.01)halo(loc(x,y,d),135,135,hue,1.29*warm);
        if(reduced)return;
        const growth=stretch(a),shrink=stretch(max(.001,a-.231));
        for(let i=0;i<n;i++){
          const phi=i*2.399963,tall=1-2*(i+.5)/n,wide=sqrt(1-tall*tall),xx=wide*cos(phi),zz=wide*sin(phi);
          const R=w*(.79+.17*sin(i*13.31)+.06*cos(i*4.78));
          const at=(v,k)=>[x+xx*R*v+k*k*6,y+tall*R*v-k*k*w*.11,d+zz*R*v];
          const end=at(growth,a),col=i%4===0?pale:hue,v=amount*(.73+.23*sin(i*316.13+t*9));
          if(wake){
           const before=at(shrink,max(0,a-.231));dash(before,end,.86,col,v*.88);
           if(i%3===0)dash(at(stretch(max(0,a-.436)),max(0,a-.436)),before,.71,col,v*.39)
          }
          heat(...end,col,v,1.04);
        }
      };
      const side=mobile?width*.58:clamp(width*.428,.41,.9),height=mobile?.931:.45;
      burst(1.11,0,top,D,size*111,gold,83,false);
      burst(4.19,-D*side,D*height,544,mobile?82:132,tone[2],59,true);
      burst(5.42,D*side,D*(height+.038),502,mobile?79:119,tone[3],57,true);
      burst(6.351,-D*side*.961,D*(mobile?.291:.55),553,mobile?59:122,tone[1],45,true);
      burst(6.81,D*side*.838,D*(mobile?.308:.397),541,mobile?53:102,gold,43,true);
   });
 }


// Two level controls follow the listener across doors. Listening to a single
// local sound is a temporary choice and ends when leaving its place.
 const mixPref='elias.panorama.mix.2',roomTone=sel('listening'),songSlider=sel('songLevel'),airSlider=sel('airLevel');
 const soundRange=n=>clamp(round(+n),0,100);
 function readDials(){
    const saved=q.has('mix')&&/^\d{1,3}-\d{1,3}$/.test(q.get('mix'))?q.get('mix').split('-'):safeRead(mixPref,null);
    if(!Array.isArray(saved)||saved.length!==2||!saved.every(n=>Number.isFinite(+n)))return [66,76];
    return saved.map(soundRange)
 }
 let roomDials=readDials(),singleSound='',listenHere='',noteBus=null;
 const dialValues=()=>story?band.levels:roomDials.slice();
 function localSoundOnly(){
    const area=(district?.key||id);
    if(!active||listenHere!==area||singleSound==='Rain'&&!wet){listenHere=singleSound=''}
    return singleSound
 }
 function chooseOnly(kind){
    singleSound=kind;
    listenHere=kind?(district?.key||id):'';
    if(story&&band.only)band.solo(false)
 }
 function adjustDial(index,v){
    const n=soundRange(v);
    if(story){if(band.levels[index]!==n)band.adjust(index,n)}
    else{roomDials[index]=n;storeLocal(mixPref,roomDials)}
 }
 function carryDials(values){
    if(Array.isArray(values)&&values.length===2&&values.every(Number.isFinite)){
      for(let i=0;i<2;i++)adjustDial(i,values[i])
    }
 }
 const localEffectGain=()=>!active||document.hidden||staging||held||pageKey||!sound()||localSoundOnly()||story&&band.only?0:dialValues()[1]/76;
 function tuneChimes(){
    if(!noteBus)return;
    const target=localEffectGain();
    if(noteBus.lastLevel!==target){
      noteBus.lastLevel=target;
      noteBus.gain.setTargetAtTime(target,notesContext.currentTime,.032)
    }
 }
 function chimesOut(){
    if(!noteBus){
       noteBus=notesContext.createGain();noteBus.gain.value=localEffectGain();
       noteBus.connect(notesContext.destination)
    }
    return noteBus
 }
 function choosePreset(){
    const place=district?.key||id;
    if(place==='TIDE')return ['River','潮声'];
    if(place==='MIST')return ['River','溪水'];
    if(place==='BROOK')return ['River','瀑布'];
    if(place==='BATH')return ['River','泉水'];
    if(place==='PINES')return ['River','溪流'];
    if(place==='LAKE')return ['River','湖水'];
    if(['INN','COURT','SUPPER'].includes(place))return ['Fire','炉火'];
    return null
 }
 function toneReadout(){
    const [song,air]=dialValues(),isolated=localSoundOnly()||(story&&band.only?'Rain':'');
    const alias=choosePreset(),one=sel('oneSound'),shower=sel('rainSound');
    one.hidden=!alias;shower.hidden=!!district?.room&&!district?.dawn;
    if(alias){one.textContent=isolated===alias[0]?'恢复原声':'只听'+alias[1];one.setAttribute('aria-pressed',String(isolated===alias[0]))}
    shower.textContent=isolated==='Rain'?'退出听雨':'只听雨声';
    shower.setAttribute('aria-pressed',String(isolated==='Rain'));
    sel('roomMute').textContent=sound()?'静音':'开启';
    sel('roomMute').setAttribute('aria-pressed',String(!sound()));
    for(let [i,e]of [songSlider,airSlider].entries()){
      e.value=i?air:isolated?0:song;e.nextElementSibling.textContent=e.value;
      e.style.setProperty('--howmuch',e.value+'%')
    }
    sel('acousticPlace').textContent=district?.title||ui.name;
    sel('levels').setAttribute('aria-pressed',String(!!isolated))
 }
 function mixChanged(){
    toneReadout();tuneChimes();window.updateWalkAudio?.()
 }
 function soundRoom(){
    if(!active||pageKey||mini||invitation||scenic)return;
    partyOpen(roomTone);toneReadout()
 }
 function hearAlone(k){
    if(!k)return;
    if(!sound())toggleMusic();
    if(localSoundOnly()===k||k==='Rain'&&story&&band.only)chooseOnly('');
    else{
      if(k==='Rain'&&!wet)toggleRain();
      if(!dialValues()[1])adjustDial(1,76);
      chooseOnly(k)
    }
    const hear=localSoundOnly();
    partyClose();mixChanged();
    tell(hear?'只听'+(hear==='Rain'?'雨声':choosePreset()?.[1])+'　·　离开这里会恢复音乐':'音乐和环境声已恢复',2570)
 }
 for(const [i,b]of [songSlider,airSlider].entries())b.oninput=()=>{
    if(i===0)chooseOnly('');
    if(!sound()&&+b.value>0)toggleMusic();
    adjustDial(i,+b.value);mixChanged()
 };
 sel('roomMute').onclick=()=>{toggleMusic();mixChanged()};
 sel('soundBack').onclick=partyClose;
 sel('oneSound').onclick=()=>hearAlone(choosePreset()?.[0]);
 sel('rainSound').onclick=()=>hearAlone('Rain');
 sel('roomReset').onclick=()=>{
    chooseOnly('');adjustDial(0,66);adjustDial(1,76);
    if(!sound())toggleMusic();mixChanged()
 };
 roomTone.addEventListener('click',e=>{if(e.target===roomTone)partyClose()});
 document.addEventListener('visibilitychange',tuneChimes);


// Travel in world space. The camera can turn without moving the formation.
// Paths, cue points and the short trail below expire with this visit. Only
// world poses in signals go through the existing gate-to-gate handoff.
const buddyOrders=new Map(),buddyPlans=new Map();
let buddyLine=null;
const buddyNow=k=>signals.get(k)||null;
function buddyCue(k,order){
  if(!order){if(buddyOrders.delete(k))buddyPlans.delete(k);return}
  if(!together(k))return;
  const old=buddyNow(k),cmd={...order};
  if(cmd.hold&&old&&!Number.isFinite(cmd.x+cmd.z)){cmd.x=old.x;cmd.z=old.z}
  buddyOrders.set(k,cmd)
}
function buddyLeft(k){
  buddyOrders.delete(k);buddyPlans.delete(k);signals.delete(k)
}
function buddiesQuiet(){
  for(const [k,c]of buddyOrders)if(c.quiet&&together(k))return true;
  return dawnOpen()||finderOpen()||!sel('dawnCue').hidden
}
function buddyTrace(dt){
  let old=buddyLine;const a=cam.x,b=cam.z;
  const deck=boat()?'boat':upstairs()?'loft':district?.dawn?district.key:'field';
  if(!old||old.deck!==deck||hypot(old.x-a,old.z-b)>99){
    buddyPlans.clear();
    old=buddyLine={deck,x:a,z:b,dir:cam.yaw,road:[[a,b]],age:0,idle:0,walk:0,lead:false,narrow:false}
  }
  if(old.first!==activeParty[0]||old.second!==activeParty[1]){
    old.first=activeParty[0];old.second=activeParty[1];old.reverse=false;buddyPlans.clear();
    for(const k of buddyOrders.keys())if(!together(k))buddyOrders.delete(k)
  }
  const x=a-old.x,z=b-old.z,m=hypot(x,z);
  old.x=a;old.z=b;old.age+=dt;
  if(m>dt*2){
    const turn=atan2(-x,-z),delta=radians(turn,old.dir);
    // On a U-turn, the rear guest is already in the best position to
    // lead. Exchange slots without having to pass through one another.
    if(abs(delta)>2.4&&old.age>dt&&!upstairs()&&(!district?.dawn||!district.room)){
      old.reverse=!old.reverse;
      for(const plan of buddyPlans.values())if(!plan.user){
        plan.next=plan.at=0;plan.path=[];plan.target=null
      }
    }
    old.dir+=old.idle>.52||abs(delta)>2.4?delta:delta*(1-exp(-dt*10));
    old.idle=0;old.walk+=m;
    if(hypot(a-old.road[0][0],b-old.road[0][1])>=5.5){
      old.road.unshift([a,b]);if(old.road.length>32)old.road.length=32
    }
  }else old.idle+=dt;
  old.lead=!upstairs()&&queue.length>0&&!!(heading||auto||wander);
  old.narrow=false;
  const g=district||region;
  if(g&&(!g.dawn||!g.room)){
    const [u,s]=g.local(a,b),trend=cos(g.heading-old.dir);
    // Fold early when approaching a bridge or a doorway, then fan out
    // once the second walker's shoulders are clear of the rail.
    for(const look of [old.walk>5?-37:0,0,43,82]){
      const t=s+trend*look;
      if(t<0||t>g.L||g.forward(a,b)<-65)continue;
      if(g.lane(u,t)<43){
        old.narrow=true;break
      }
    }
  }
  return old
}
function buddyPlan(k){
  if(!buddyPlans.has(k))buddyPlans.set(k,{at:0,next:0,path:[],eyes:0,gazed:false});
  return buddyPlans.get(k)
}
function buddyAnchor(i,k,state,old,plan,other){
  const {dir,narrow,lead,road,idle}=state;
  const sign=i?1:-1,duo=activeParty.length>1,back=narrow&&(duo?!!i:state.reverse);
  const dx=-sin(dir),dz=-cos(dir),x=cam.x,z=cam.z;
  const relative=(d,u)=>[x+dx*d-dz*u,z+dz*d+dx*u];
  const fits=(a,b,margin=23)=>{
    if(!grid.walk(a,b)||upstairs()&&!loft.walkable(a,b))return false;
    if(district?.key==='BATH'&&hypot(a-x,b-z)<43)return false;
    if(district?.key==='PINES'){
      const [u,s]=district.local(a,b);
      if(s>408&&s<632&&u< -40)return false
    }
    if(district?.key==='MIST'){
      const [u,s]=district.local(a,b);
      if(hypot(u-32,s-843)<35)return false
    }
    if(district?.key==='TIDE'){
      const [u,s]=district.local(a,b);
      if(hypot(u-24,s-296)<20||hypot(u+132,s-369)<20||hypot(u-89,s-422)<20)return false
    }
    if(other&&hypot(other.x-a,other.z-b)<margin)return false;
    return grid.clear(x,z,a,b)
  };
  const clearSpot=list=>list.find(p=>fits(...p));
  if(upstairs()){
    const spots=i?[[550,224],[549,184],[517,230],[491,216]]:[[487,206],[489,226],[518,230],[549,185]];
    let p=spots.find(([a,b])=>hypot(a-x,b-z)>32&&fits(a,b));
    if(p)return p
  }
  if(district?.dawn&&['CORRIDOR','ROOM','CLINIC'].includes(district.key)){
    const g=district,[u,s]=g.local(x,z);
    // Leave the writing desk, beds and visiting characters accessible.
    // Everyone has a place here, even with the viewer facing a wall.
    if(g.key==='CORRIDOR'){
      const along=cos(dir-g.heading)<0?-1:1,S=clamp(s+(i?-86:86)*along,34,412);
      const shoulder=i?-23:24;
      const seat=g.flat(shoulder,S);
      if(fits(...seat))return seat
    }else{
      const spots=g.key==='ROOM'?
        (i?[[59,136],[66,58],[52,140],[30,158]]:[[-34,128],[-56,56],[-33,93],[-26,162]]):
        u< -126?(i?[[-270,116],[-224,202],[-153,134]]:[[-201,106],[-236,197],[-146,193]]):
        s>160?(i?[[-40,235],[-16,263],[-41,207]]:[[58,234],[62,201],[19,264]]):
        (i?[[-53,98],[-35,103],[-33,126],[-31,75]]:[[59,131],[66,108],[54,76],[31,105]]);
      const p=spots.map(v=>g.flat(...v)).find(v=>hypot(v[0]-x,v[1]-z)>23&&fits(...v));
      if(p)return p
    }
  }
  if(district?.dawn&&!district.room){
    const g=district,[u,s]=g.local(x,z);
    // Leave the line of sight to the doe and the feeding pool open.
    if(g.key==='BROOK'&&s>741&&abs(u)<39&&cos(dir-g.heading)>.48){
      const p=g.flat(sign*68,807);
      if(fits(...p))return p
    }
    if(g.key==='MIST'&&s>689&&s<818&&abs(u)<49&&cos(dir-g.heading)>.48){
      const p=g.flat(i?104:-46,i?823:835);
      if(fits(...p))return p
    }
  }
  if(district?.key==='BATH'&&cos(dir-district.heading)<-.88){
    const g=district,[u,s]=g.local(x,z);
    if(abs(u)<35&&s<=166){
      // At the outer changing-room door put companions in single file.
      const p=i?g.flat(clamp(u*.3-clamp((s-45)*.73,0,24),-23,25),min(169,s+89)):g.flat(clamp(u*.33,-5,5),s-97);
      if(fits(...p))return p
    }
  }
  if(back){
    // Follow the route the player actually took around the last corner.
    for(let j=0;j<road.length;j++){
      let p=road[j];if(hypot(p[0]-x,p[1]-z)>88&&fits(...p))return p
    }
    const p=clearSpot([relative(-90,9),relative(-77,4),relative(-61,-5)]);
    if(p)return p
  }
  const half=tan(cam.fov*.5)*innerWidth/innerHeight;
  if(district?.key==='BATH'||district?.key==='SUPPER'){
    const g=district,[u,s]=g.local(x,z);
    const bath=g.key==='BATH',axis=bath?bathAxis:0;
    if(cos(dir-g.heading)>.88&&abs(u-axis)<29&&s>68&&s<(bath?175:246)){
      const end=bath?159:min(s+88,300);
      const span=bath?clamp((end-s)*half*.49,14,i?43:21):min(17,(end-s)*half*.41);
      const p=g.flat(axis+sign*span,end);
      if(fits(...p))return p
      if(bath&&s>110){
        for(const [w,z] of [[sign*71,157],[sign*58,96],[sign*30,101],[sign*63,113]]){
          const side=g.flat(axis+w,z);if(fits(...side))return side
        }
      }
    }
  }
  const offset=narrow?9:clamp(half*50,duo?17:13,duo?44:49);
  const ahead=lead&&!i?108:narrow?84:half<.5?duo?(i?100:106):96:duo?(i?76:85):78;
  if(lead&&!i){
    let [a,b]=[x,z],rest=ahead;
    for(const [u,v] of queue){
      const dist=hypot(u-a,v-b);
      if(dist>=rest){a+=(u-a)*rest/dist;b+=(v-b)*rest/dist;break}
      a=u;b=v;rest-=dist
    }
    if(hypot(a-x,b-z)>46){
      const p=clearSpot([[a+dz*offset*.68,b-dx*offset*.68],[a,b]]);
      if(p)return p
    }
  }
  // Test a small ordered fan, favouring our own shoulder even on a bend.
  const side=offset*sign;
  for(const [d,u] of [[ahead,side],[ahead,side*.64],[ahead*.80,side],[ahead*.63,side*.75],[ahead*.8,side*.31],[46,side*1.34],[30,sign*48],[55,-side],[0,sign*58],[-47,side],[-66,0]]){
    let p=relative(d,u);
    if(fits(...p))return p
  }
  if(old&&fits(old.x,old.z,17)&&hypot(old.x-x,old.z-z)>23)return [old.x,old.z];
  for(const radius of [52,34,23]){
    for(let j=0;j<12;j++){
      let p=relative(radius*cos(j*PI/6),radius*sign*sin(j*PI/6));
      if(fits(p[0],p[1],18))return p
    }
  }
  return null
}
// Pass on a free shoulder rather than walking straight through the camera
// when the rear guest moves up alongside us after a narrow section.
function buddyShoulder(x,z,a,b,dir,side){
  const ox=x-cam.x,oz=z-cam.z,dx=a-x,dz=b-z,len=dx*dx+dz*dz;
  if(len<2)return null;
  const t=clamp(-(ox*dx+oz*dz)/len);
  if((ox+dx*t)**2+(oz+dz*t)**2>30*30)return null;
  const fx=-sin(dir),fz=-cos(dir),rx=-fz,rz=fx;
  const from=ox*fx+oz*fz,to=from+dx*fx+dz*fz,lat=ox*rx+oz*rz;
  if(from*to>0&&abs(from)>24)return null;
  const sign=abs(lat)>8?Math.sign(lat):side;
  for(const d of [42,33,26,-34]){
    const cross=d*sign,lead=to>0?23:5;
    const p=cam.x+rx*cross+lead*fx,q=cam.z+rz*cross+lead*fz;
    if(grid.walk(p,q)&&grid.clear(x,z,p,q))return [p,q]
  }
  return null
}
function buddyStride(old,plan,to,dt,cmd,state,i){
  const [x,z]=to,xx=old.x,zz=old.z;
  const goal=hypot(xx-x,zz-z);
  if(!dt||goal<.48)return 0;
  if(!cmd?.ignorePass&&state.age>=plan.next){
    plan.next=state.age+.22;
    if(grid.clear(xx,zz,x,z))plan.path=[];
    else{
      // Only route around corners. A moving target on a clear road never
      // incurs A* work. Drop the final point because the target moves.
      const path=grid.path(xx,zz,x,z);
      plan.path=path.length?path.slice(0,-1):[]
    }
  }
  while(plan.path.length&&hypot(plan.path[0][0]-xx,plan.path[0][1]-zz)<2)plan.path.shift();
  let [a,b]=!cmd?.ignorePass&&plan.path.length?plan.path[0]:to;
  if(!cmd&&!upstairs()){
    const step=buddyShoulder(xx,zz,a,b,state.dir,i?1:-1);
    if(step)[a,b]=step
  }
  let d=hypot(xx-a,zz-b);if(d<.01)return 0;
  const speed=cmd?.speed??(state.idle>.12&&goal<48?87:goal>89?174:148);
  // Exponential arrival prevents shuffling once a position is reached.
  const dist=min(d,dt*max(0,speed),goal*(1-exp(-dt*7.9))),px=xx+(a-xx)*dist/d,pz=zz+(b-zz)*dist/d;
  if(cmd?.ignorePass||grid.clear(xx,zz,px,pz)){old.x=px;old.z=pz}
  else if(grid.clear(xx,zz,px,zz))old.x=px;
  else if(grid.clear(xx,zz,xx,pz))old.z=pz;
  const moved=hypot(old.x-xx,old.z-zz);
  if(moved>.001)old.dir=atan2(old.x-xx,old.z-zz);
  return moved
}
// Only resolve a near miss. A player can double back much faster than a
// walking pose turns. Find the smallest sidestep that leaves room for both
// shoulders, sampling inside the walkable surface and this frame's stride.
function buddyYield(p,x,z,other,dt){
  const step=dt*176,personalSpace=district?.key==='BATH'?40:24;if(step<.005)return 0;
  const tx=p.x,tz=p.z;
  let best=-Infinity;
  const tryStep=(a,b)=>{
    const len=hypot(a-x,b-z);
    if(len>step){a=x+(a-x)*step/len;b=z+(b-z)*step/len}
    const room=min(0,hypot(a-cam.x,b-cam.z)-personalSpace);
    const elbow=other?min(0,hypot(a-other.x,b-other.z)-18):0;
    const weight=room*9+elbow*7-hypot(tx-a,tz-b);
    if(weight<=best||!grid.clear(x,z,a,b))return;
    p.x=a;p.z=b;best=weight
  };
  tryStep(tx,tz);tryStep(x,z);
  for(const [who,gap]of [[cam,personalSpace],[other,18]]){
    if(!who)continue;
    const d=hypot(tx-who.x,tz-who.z);
    if(d>=gap||d<.001)continue;
    tryStep(who.x+(tx-who.x)*gap/d,who.z+(tz-who.z)*gap/d)
  }
  for(let j=0;j<16;j++)tryStep(x+step*cos(j*PI/8),z+step*sin(j*PI/8));
  const moved=hypot(p.x-x,p.z-z);
  if(moved>.001)p.dir=atan2(p.x-x,p.z-z);
  return moved
}
function buddyStart(p,seat){
  return {x:p[0],z:p[1],y:seat??grid.stepLevel(...p),t:0,dir:cam.yaw,wave:0,wait:.55}
}
function buddyAngle(k,p,i,plan,cmd,other,dt){
  const look=atan2(cam.x-p.x,cam.z-p.z);
  const toSprite=dir=>round(radians(look,dir)*4/PI);
  if(cmd?.face==='camera')return 0;
  if(cmd?.face==='away')return 4;
  if(cmd?.face==='walk')return toSprite(p.dir);
  if(Number.isFinite(cmd?.face))return toSprite(cmd.face);
  if(p.wave>.05||p.wait>.31&&plan.eyes>.36)return 0;
  if(!speech.hidden&&p.wait>.28&&other&&activeParty[1-i]===chatPos)
    return toSprite(atan2(other.x-p.x,other.z-p.z));
  if(lightShow?.key==='VOW'&&lightShow.age>1&&lightShow.age<15)return 4;
  if(p.wait<.42)return toSprite(p.dir);
  // After stopping, glance back before settling in. No spinning when a
  // player looks around and no need to stare at them indefinitely.
  if(p.wait<3.6||upstairs())return 0;
  if(other&&sin((tick+k*.31)*.63)>.76)return toSprite(atan2(other.x-p.x,other.z-p.z));
  return 0
}
function buddyEye(k,p,plan,dt){
  if(!dt||plan.gazed||p.wait<.26||!speech.hidden||clean()||mini||invitation||partyPanel||buddiesQuiet()||!navigatorList.hidden||!menu.hidden||heading)return;
  const spot=projection(p.x,p.y+32,p.z);
  if(!spot||abs(spot[0]-innerWidth*.5)>max(19,innerHeight*.087)||abs(spot[1]-innerHeight*.5)>innerHeight*.19||spot[3]>148){plan.eyes=0;return}
  plan.eyes+=dt;
  if(plan.eyes<2.25||performance.now()-lastSaid<8500)return;
  plan.gazed=true;
  const words={
    88:'看、看出来了？嘴角沾的是蜜莓，才没偷吃。',97:'俺脸上有东西？……你笑了，俺也想笑。',68:'别动。瞳仁里有个小小的我。',92:'我数了十下。你一次都没眨眼。',98:'再靠近一点，我就能看清你睫毛上的光了。',50:'喂。你这样看着我，火可要烧起来了。',58:'别看我，看那边……算了，还是看我吧。',42:'你也发现啦？我把苹果藏在背后了。',63:'有话直说。……没有也好，再站一会儿。',112:'是不是有一片花瓣，落在我头上了？',120:'嗯。我还在。',85:'怎么？饭粒又粘在脸上了？',111:'外头有风。要不要站到我这边来？',125:'谁先笑谁输。三、二……唔，算我输！',201:'帽檐有点歪？帮我扶一下吧。',202:'你猜我在想什么茶？'
  };
  speak(k,rememberedLine(k,true)||words[k]||['要不要把这一刻拍下来？','怎么了？想在这儿多待一会儿吗？','嗯，听着呢。','有话就慢慢说，我们有的是时间。'][abs(k)%4],3850)
}
function buddyBoat(mesh,dt,posed){
   const b=lakeWorld.boat,a=b.yaw,c=cos(a),s=sin(a),duo=activeParty.length>1;
   const portrait=small()&&!posed;
   for(let [i,k] of activeParty.entries()){
     const r=travelers.get(k),other=signals.get(k),cmd=buddyOrders.get(k);
     if(cmd?.hide)continue;
     // Use the same rail transform and gentle bob as hull(). Both guests
     // sit at the front bench, clear of the paddles and the lantern.
     const span=portrait?clamp((32*innerWidth/innerHeight-2)*.449,4.5,7.2):8.35,u=duo?(i?-span:span):portrait?2.5:4.7,v=22.1;
     const x=b.x+u*c-v*s,z=b.z-u*s-v*c;
     const y=b.y+6.8+u*sin(tick*1.54)*.019+.016*v*cos(tick*1.7);
     const old=buddyStart([x,z],y);
     old.wave=max(0,(other?.wave||0)-dt);old.deck='boat';
     signals.set(k,old);
     const angle=posed?photoPoseAngle(i):old.wave?0:duo?i?7:1:sin(tick*.51)>0?0:7;
     const step=1,look=knownLook(r),key=look.key,scale=portrait?span/14.3:.61;
     const w=album.tex[key][2]/3*scale,h=album.tex[key][3]/8*scale,cut=.785;
     const p=[x,y+.15,z],height=h*cut;
     mesh.card(key,p,w,height,1.23,2,[(step+.012)/3,(angle+.012)/8,(step+.988)/3,(angle+cut)/8]);
     const blink=angle===0&&buddyBlink(mesh,p,height,k,1.23,scale,posed);
     if(posed&&dawnPicturePose===2||old.wave>.14&&!reduced)mesh.card('heart',[x,p[1]+height+1,z],5,5,1.11,1);
     wayNpcs.push({x,y:p[1],z,r,h:height,companion:true,aboard:true,blink});
   }
}
function walkBuddies(mesh,dt){
  const state=buddyTrace(dt);
  if(boat()){buddyBoat(mesh,dt,poseForPhoto);return}
  for(let [i,k] of activeParty.entries()){
    let p=signals.get(k),cmd=buddyOrders.get(k),plan=buddyPlan(k),r=travelers.get(k);
    if(cmd?.hide||!r)continue;
    const slot=state.reverse&&activeParty.length===2?1-i:i;
    const other=signals.get(activeParty[1-i]),dist=p?hypot(cam.x-p.x,cam.z-p.z):Infinity;
    const misplaced=!p||p.deck&&p.deck!==state.deck||!p.deck&&upstairs()||
      (!cmd?.ignorePass&&!grid.walk(p.x,p.z))||dist>264&&!cmd;
    if(misplaced){plan.next=plan.at=0;plan.path=[];plan.target=null}
    const activeCue=Number.isFinite(cmd?.x)&&Number.isFinite(cmd?.z);
    if(activeCue){
      plan.target=[cmd.x,cmd.z];plan.user=true;
      if(!cmd.ignorePass&&!grid.walk(...plan.target))plan.target=grid.nearest(...plan.target,45)
    }else if(plan.user){plan.user=false;plan.at=0;plan.target=null;plan.path=[]}
    const close=dist<(district?.key==='BATH'?43:30)&&state.idle>.09,overlap=i&&p&&other&&hypot(p.x-other.x,p.z-other.z)<18;
    if(!activeCue&&(!plan.target||state.age>=plan.at&&(state.idle<.15||close||overlap))){
      const target=buddyAnchor(slot,k,state,p,plan,i?other:null);
      if(target)plan.target=target;
      plan.at=state.age+.089;
      if(state.idle<.15)plan.coast=false
    }
    if(!plan.target)continue;
    if(misplaced||cmd?.snap){
      p=buddyStart(plan.target,cmd?.y);p.deck=state.deck;signals.set(k,p);
      if(cmd)cmd.snap=false
    }
    if(!cmd&&state.idle>.15&&!plan.coast&&!upstairs()){
      // Finish the last step before turning around. No camera dependency.
      plan.coast=true;
      if(state.walk>10){
        const [x,z]=plan.target,a=x-9*sin(state.dir),b=z-9*cos(state.dir);
        if(grid.clear(x,z,a,b))plan.target=[a,b]
      }
    }
    const ox=p.x,oz=p.z;
    let moved=buddyStride(p,plan,plan.target,dt,cmd,state,slot);
    const peer=other&&!buddyOrders.get(activeParty[1-i])?.hide?other:null;
    if(!cmd&&dt>0&&!upstairs()&&(hypot(cam.x-p.x,cam.z-p.z)<(district?.key==='BATH'?40:24)||peer&&hypot(peer.x-p.x,peer.z-p.z)<18)){
      moved=buddyYield(p,ox,oz,peer,dt)
    }
    const d=hypot(cam.x-p.x,cam.z-p.z);
    p.t+=moved*.139;
    p.wait=moved>dt*6?0:p.wait+dt;
    p.wave=max(0,p.wave-dt);
    const floor=cmd?.y??grid.stepLevel(p.x,p.z);
    p.y+=(floor-p.y)*(1-exp(-dt*16));
    if(abs(floor-p.y)>8||cmd?.y!=null)p.y=floor;
    if(d<21||d>407)continue;
    if(!cmd)buddyEye(k,p,plan,dt);
    const angle=buddyAngle(k,p,i,plan,cmd,other,dt);
    if(!cmd&&typeof lakeCompanion==='function'&&lakeCompanion(mesh,p,k,r,i,angle))continue;
    const step=p.wait<.12&&!reduced?[1,0,1,2][Math.floor(p.t)%4]:1;
    const wave=reduced?0:abs(sin(p.wave*5.56))*4.05*min(1,p.wave*1.7);
    const pos=[p.x,p.y+.52,p.z],bob=reduced?0:sin(tick*2.57+i)*.33+wave+(step!==1?.36:0);
    const h=pixel(mesh,pos,r,angle,step,bob,upstairs()?1.31:1.11);
    const blink=angle===0&&step===1&&buddyBlink(mesh,pos,h,k,upstairs()?1.31:1.11);
    if(wave>1)mesh.card('heart',[p.x,pos[1]+h+4,p.z],9,9,1.16,1);
    wayNpcs.push({x:p.x,y:pos[1],z:p.z,r,h,companion:true,blink})
  }
}
// A reply belongs to the two people and to the place where it began.
// If either changes before the second line, do not play it on the next map.
let buddyReply=null;
const buddyPairs={
 '68_88':{PINES:['伸手。刚才不是想捧一只萤火虫吗？','我怕一不小心把它当蜜莓吃掉！'],BROOK:['你藏在芦苇后面干什么？','嘘，待会儿有只青蛙要吓你。']},
 '68_97':{PINES:['你走慢点，桥都跟着晃了。','俺没动！是肚子响了。'],MIST:['篮子里有干衣服，记得拿。','这儿有蘑菇！能换碗热汤不？']},
 '68_92':{HALL:['起这么早，连草叶上的露水都还在。','那就绕着走，别把它们碰下来。'],BROOK:['沿溪走，快到那块平石头了。','行。最后几步，一起慢慢走。']},
 '58_68':{MIST:['雨落在这里怎么这么响？','这是芭蕉叶。你往前走两步试试。'],PINES:['你刚刚是不是在学青蛙？','咳。今天那只青蛙有点哑。']},
 '58_92':{HALL:['陪我跑一圈？我保证不抄近道。','起点就在脚下。你先跑三步。'],TIDE:['一会儿踩到浪可不算输。','那这条线就画在干沙上。']},
 '88_92':{HALL:['我从第一圈就陪你们啦！','嗯。坐在栏杆上数到第三圈就睡着了。'],SUPPER:['早餐多带了一份，猜猜给谁的。','给那位刚跑完一圈、还没坐下的人。']},
 '92_97':{SUPPER:['刚才有谁说自己吃饱了？','俺是说，等你们先吃饱……'],HALL:['慢下来。今天不用冲刺。','俺闻到刚出炉的肉饼了，等俺买回来！']},
 '42_88':{FARM:['咱们分工吧，我挖小坑。','好，我负责吃掉果肉，把籽留给你！'],ROOM:['枕头边那颗苹果呢？','我拿两颗蜜莓跟他换的！']},
 '42_201':{FARM:['这小芽好像又高了一点。','看，第二片叶子正要打开呢。'],BROOK:['舀一捧溪水带回去吧。','好。记得浇在根旁，别冲着新芽。']},
 '42_202':{FARM:['我的苹果能和你那壶茶一起泡吗？','切两片薄的，最甜的一块留给你。'],INN:['这杯香香的，像我枕头边那颗苹果。','嘘，我还带了两块小饼干。']},
 '42_97':{SUPPER:['慢点儿咬，里面有苹果馅。','哈唔！俺再拿一只分给他。']},
 '50_58':{MIST:['这儿一整天都是湿的。','那就先把斗篷烘干。我替你听雨。']},
 '85_92':{CORRIDOR:['你怎么也等在这里？','我怕他找不到教室。你呢？'],SUPPER:['饭团吃不下了？','留一个。有人练完还要过来。']},
 '63_85':{TIDE:['那边岩石上是不是站着只鸟？','嘘，我认得它。偷走我一小口饭团的就是它。']},
 '111_125':{ASTRA:['先到的人要替另一个许愿。','等等！我想等我们三个到齐了再看！'],TIDE:['你看，水已经没过脚印了。','再走一趟，踩一行新的！']},
 '112_125':{PINES:['我手边这点光，好像一颗小星星。','别动，我帮你数它闪了几下！']},
 '120_122':{COURT:['你把灯上的字折进去做什么？','许愿要小声，灯才好意思飞起来。']},
 '113_119':{TIDE:['来，比比谁的石头跳得远。','从同一条线扔！不许偷跑。'],CORRIDOR:['我的脚步声怎么多了一重？','是回音。也可能是我。']},
 '88_97':{ROOM:['嘘，小小声。他好像还没起床。','俺醒着呢。早饭的香味都飘进来了。'],TIDE:['咱们的脚印怎么一大一小呀？','小的踩在大的里头，看，变成一行了！'],INN:['你刚才把碗藏哪儿啦？','俺没藏，里面还剩最后一口热汤。']},
 '50_98':{MIST:['别碰我的灯。淋了雨它也亮着。','行。那你也别碰我叶子上的露珠。'],TIDE:['你看，海面一半金的。','另一半留给我。'],ROOM:['那朵霜花，还挂在窗户上？','就知道你会问。特意给你留了一瓣。']},
 '63_112':{BROOK:['石头上有青苔，踩我走过的地方。','好。你的影子刚才替我先试了一遍。']},
 '201_202':{BROOK:['这片地要是能接上水，就能多种几棵树。','到时坐在树下喝茶，连伞也省了。'],FARM:['茶壶里的水又凉了。','正好。冰茶配刚摘的果子。']}
};
function buddySmalltalk(place){
  const duo=activeParty.slice().sort((a,b)=>a-b),k=duo[0],key=duo.join('_'),pair=buddyPairs[key]?.[place];
  if(place==='ROOM'){
    const memory=wallPhotos().slice(0,4).find(p=>duo.some(n=>p.pals.includes(n)&&dawnBook.flags['budPhoto'+n]===p.stamp));
    if(memory){
      const who=duo.find(n=>memory.pals.includes(n)&&dawnBook.flags['budPhoto'+n]===memory.stamp);
      if(duo.length===2&&duo.every(n=>memory.pals.includes(n)))
        return [who,'你看，'+memory.name+'那张。你也在！','还记得。拍完这一张，我们又在那儿站了一会儿。'];
      return [who,'原来你真的挂起来了。'+memory.name+'那天，谢谢你帮我留住了。']
    }
  }
  if(pair)return [k,...pair];
  if(!duo.length)return null;
  const active=activeParty[0];
  const custom={
    ROOM:'窗台这里空着。要不要给照片留个位置？',CORRIDOR:'听，石廊里还有脚步的回声。',CLINIC:'我们小声一点。有位朋友刚睡着。',
    MIST:'叶尖上的水珠，刚刚滚到你的肩膀上了。',TIDE:'等这一道浪退下去，再往前走两步。',BROOK:'水底有一块石头，圆得像被人磨过。'
  };
  const voice=upstairs()?'靠窗的座位给你留着。一起听听风铃？':boat()?'坐稳了。水里的灯，正从旁边慢慢过去。':custom[place];
  const scene=duo.length===2?{
    TIDE:['走慢一点，脚印好像能连成一条线。','嘘，浪花来接最后几步了。'],
    MIST:['刚才雨点落下来，我听成了脚步声。','也许有人在前面等我们。'],
    BROOK:['那块石头上能坐几个人？','你先试试，我去拾两片干叶子。']
  }[place]:null;
  if(scene)return [active,...scene];
  return voice?[active,voice]:null
}
function buddyAnswer(k,text,place){
  speak(k,text[0],text[1]?3100:3960);
  const to=activeParty.find(v=>v!==k);
  buddyReply=text[1]&&to!=null?{to,place,mark:lastSaid,wait:3.22,text:text[1]}:null
}
function buddyConversation(dt,place){
  if(!buddyReply)return;
  const r=buddyReply;
  if(r.mark!==lastSaid||!together(r.to)||activeParty.length!==2||r.place!==place||mini||focused||partyPanel||clean()||scenic||buddiesQuiet()){
    buddyReply=null;return
  }
  r.wait-=dt;
  if(r.wait<=0){buddyReply=null;speak(r.to,r.text,3450)}
}
// The walk atlas uses three 32×48 frames per direction. On the audited
// front-facing sheets only, add a tiny lid mesh over the eyes. Its two
// swatches are sampled from that same frame's cheek and upper lash.
// Neither the atlas nor a character document is changed.
const buddyLids=new Map([
  ...[7,11,21,24,28,32,33,34,35,36,37,38,39,41,42,44,48,52,55,56,58,59,62,63,65,68,69,70,71,73,74,75,76,77,79,80,83,85,88,89,90,91,94].map(k=>['f'+k,16]),
  ...[2,3,4,5,6,8,10,12,13,14,15,16,19,23,26,27,30,40,46,47,49,50,61,82].map(k=>['f'+k,17]),['f18',18]
]);
const buddyCanBlink=k=>buddyLids.has(knownLook(travelers.get(k)).key);
function buddyBlink(m,p,h,k,shade,scale=1,posed=false){
  if(posed?dawnPicturePose!==4||activeParty.find(buddyCanBlink)!==k:
     reduced||!playing||(tick+abs(k)*.869)%(5.28+abs(k)%5*.47)>.134)return false;
  const r=travelers.get(k),key=knownLook(r).key,row=buddyLids.get(key);
  if(!row)return false;
  const draw=(x,y,w,d,sourceX,sourceY,n)=>{
    const t=n*.0018,a=(sourceX+32)/96,b=sourceY/384;
    const center=[p[0]+(cam.x-p[0])*t,p[1]+h+(cam.y-p[1]-h)*t,p[2]+(cam.z-p[2])*t];
    const from=m.active.length,z=(1-t)*scale;
    m.card(key,center,w*z,d*z,shade,2,[a-.001,b-.0003,a+.001,b+.0003],-(y+d)*z);
    for(let j=from+9;j<m.active.length;j+=12)m.active[j]+=(x-16+w*.5)*z
  };
  for(const x of [11,19]){
    draw(x-.11,row-.08,3.22,4.14,15.5,row+2.48,1);
    draw(x-.13,row+1.84,3.26,1.01,12.5,row+.5,2);
    if(posed)draw(x+.66,row+1.3,1.68,.75,12.5,row+.5,3)
  }
  return true
}

// The room keeps small local prints only. The uncropped, high-resolution
// original is available to download from #memo and never enters the save.
const photoKey='elias.starlit.photos.1',photoLimit=10;
const photoWallOpen=()=>partyPanel===sel('photoWall'),finderOpen=()=>!sel('viewfinder').hidden;
let photoReturn=false,wallCache=null,viewPrint=null,printDelete=false,unframed=null;
let dawnPicturePose=0,photoTargets=null,photoSerial=0;
const photoPoseAngle=i=>dawnPicturePose===1?(activeParty.length===2?(i?7:1):7):dawnPicturePose===3?4:0;
function readWall(){
  const list=safeRead(photoKey,[]);
  if(!Array.isArray(list))return [];
  return list.slice(0,photoLimit).filter(v=>v&&typeof v==='object'&&typeof v.id==='string'&&v.id.length<64&&
    typeof v.src==='string'&&v.src.length<=45000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(v.src)&&
    Array.isArray(v.pals)&&v.pals.length<=2&&v.pals.every(n=>travelers.has(n))&&typeof v.name==='string'&&v.name.length<=150&&
    typeof v.area==='string'&&v.area.length<=70&&typeof v.caption==='string'&&v.caption.length<=400&&
    Number.isSafeInteger(v.stamp)&&v.stamp>0&&v.stamp<8640000000000000)
}
function wallPhotos(){return wallCache??(wallCache=readWall())}
function wallChanged(){
  wallCache=readWall();
  dispatchEvent(new Event('starlit-wall'));
  if(photoWallOpen())paintWall()
}
function saveWall(a){
  try{localStorage.setItem(photoKey,JSON.stringify(a))}catch{return false}
  wallChanged();return true
}
addEventListener('storage',e=>{if(e.key===photoKey||e.key===null)wallChanged()});
addEventListener('pageshow',e=>{if(e.persisted)wallChanged()});
function onPhotoPanel(page){
  if(finderOpen())endFinder();
  const capture=page===sel('memo')&&!previewLetter;
  sel('memo').classList.toggle('hasPhoto',capture);sel('filmTools').hidden=!capture;
  if(page!==sel('photoWall')){viewPrint=null;printDelete=false}
  // Keep the original only while previewing or returning from the wall.
  // A phone otherwise retains a full-resolution canvas + PNG during walks.
  if(unframed&&!capture&&!(photoReturn&&page===sel('photoWall'))){
    unframed=null;photoReturn=false;
    if(!previewLetter){
      cardBlob=null;const paper=sel('film');paper.width=paper.height=1
    }
  }
}
function keyPhoto(e){
  const k=e.code;
  if(photoWallOpen()&&k==='Escape'){
    e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(viewPrint)wallReturn();else closePhotoWall()}return true
  }
  if(!finderOpen()||/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Equal|Minus|Key[RTMO]|Tab)$/.test(k))return false;
  if(['Space','Enter'].includes(k)&&e.composedPath()[0]?.tagName==='BUTTON')return false;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat){
    if(['Space','KeyK','Enter'].includes(k))grabPicture();
    else if(['Escape','KeyH'].includes(k))endFinder()
  }
  return true
}
function endFinder(){
  sel('viewfinder').hidden=true;el.classList.remove('shooting');zone.classList.remove('companions');
  if(active)canvas.focus({preventScroll:true})
}
function beginFinder(){
  if(!active||!controller||mini||scenic||invitation)return;
  partyClose();clearKeys();halt();silence();notice();clearFocus();showWays(false);
  if(clean())cover(false);
  sel('finderPrompt').textContent=photoWishText()||'拖动取景，按下快门留住这一刻。';
  sel('viewfinder').hidden=false;el.classList.add('shooting');zone.classList.add('companions');
  canvas.focus({preventScroll:true})
}
sel('memo').querySelector('footer').before(sel('filmTools'));
sel('finderOut').onclick=endFinder;sel('finderShot').onclick=()=>grabPicture();
sel('photo').title='保存原景 · O　｜　长按抓拍';
sel('goPhoto').title='合影 · K　｜　抓拍 · Shift + K';
// A long press opens the live finder without taking the usual raw O photo.
{
 const trigger=sel('photo');let hold=0,suppress=0,start=null;
 function cancel(){clearTimeout(hold);start=null}
 trigger.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return;
   cancel();suppress=0;start=[e.clientX,e.clientY];
   hold=setTimeout(()=>{if(!start||!active||partyPanel||mini||paused())return;suppress=performance.now()+900;beginFinder()},460)
 });
 trigger.addEventListener('pointermove',e=>{if(start&&hypot(start[0]-e.clientX,start[1]-e.clientY)>12)cancel()});
 for(const key of ['pointercancel','pointerup','pointerleave'])trigger.addEventListener(key,cancel);
 trigger.addEventListener('click',e=>{if(performance.now()<suppress){suppress=0;e.preventDefault();e.stopImmediatePropagation()}},true);
 trigger.addEventListener('contextmenu',e=>e.preventDefault())
}
const wishScenes={
  HALL:['训练场','陪我去训练场拍一张吧。','原来站在这里，连远处的屋檐都这么清楚。'],
  BOAT:['湖上','带我坐一次船，在船上拍一张。','有灯慢慢漂过去。就是这一瞬间。'],
  LOFT:['阁楼','上酒馆阁楼吧，在那里给我拍一张。','楼下那么热闹，到了这里就只剩风声。'],
  SUPPER:['食堂','去食堂拍一张吧，趁晚饭还没凉。','怎么回事，光看着这张就有点饿了。'],
  BATH:['浴场','在浴池边，帮我拍一张。','你看，水雾都被染成了暖色。'],
  ROOM:['自室','回自室拍一张好不好？','想把这张挂在窗边，第一缕光刚好照到。'],
  FARM:['庄园','在庄园里替我留张相吧。','这青草的颜色，泡在茶里也一定很好看。'],
  MIST:['雾雨之森','去雾雨之森看看？在林子里帮我拍。','这张好像能听见叶子上的水。'],
  TIDE:['沁浪浅滩','想到浅滩上去留一张。','这次浪花也擦不掉我们的脚印啦。'],
  BROOK:['磐林溪涧','带我去溪涧拍一张吧。','水边的风从照片里吹出来了。'],
  PINES:['磐林间道','在磐林间道替我拍一张。','下次再走这条路，我就知道该在哪儿等你。'],
  VOW:['朝圣者之道','带我去云海上拍张照。','好像下一步就要踩到云了。'],
  ASTRA:['观星长阶','想在观星长阶上拍照。','这么一看，我们离星星也没多远。'],
  COURT:['月桂回廊','可以在月桂回廊帮我拍一张吗？','灯下的样子，跟我想的一样。'],
  LAKE:['木莲湖','到木莲湖帮我拍一张吧。','以后想起这一天，我会先记起水声。'],
  INN:['林间酒馆','在酒馆给我照一张，留作纪念吧。','这张要好好收着。回来的时候带给大家看看。']
};
function photoPlace(){return boat()?'BOAT':upstairs()?'LOFT':district?.key||id}
function photoWish(k){
  const own={
    68:['PINES','路过水车，替我拍一张吧。','你按快门的时候，我正在听第三声蛙叫。'],
    88:['SUPPER','快，去食堂给我拍一张，嘴角不能沾上蜜莓！','我检查过啦，嘴角很干净！'],
    97:['SUPPER','俺想在食堂拍。回头给大家瞧瞧！','俺没笑得太傻吧？嘿嘿。'],
    92:['HALL','早课前的训练场，我想留一张。','只有这一次，我没去看自己站得直不直。'],
    98:['ROOM','我想在自室留影。就趁天亮时吧。','纸边好像结了层霜。放心，它不会化。'],
    58:['MIST','下着雨的时候，在雾雨之森拍我吧。','这张留着。以后一下雨就拿出来看看。'],
    42:['FARM','我想拍一张在庄园的照片！','等苹果长高，我们在原地再拍一次！'],
    50:['COURT','去灯市拍吧，我会把火调小一些。','我说过吧，灯和火不一样暖。'],
    63:['BROOK','到溪涧给我留一张。','你拍得这么仔细，我可得慢慢画回去。'],
    112:['BOAT','能拍下我坐在船上的样子吗？','刚才这里也有一颗星星。它还在水里吗？'],
    111:['MIST'],120:['VOW'],85:['LOFT'],125:['TIDE'],115:['ASTRA'],44:['HALL'],122:['COURT'],201:['FARM'],202:['INN']
  }[k];
  const area=own?.[0]||['LOFT','TIDE','MIST','LAKE','COURT','BROOK','PINES','VOW','ASTRA','BOAT','FARM','INN','SUPPER'][abs(k*17)%13];
  const [title,want,response]=wishScenes[area];
  const condition=k===68?district?.key==='PINES'&&abs(district.local(cam.x,cam.z)[1]-510)<=196:k===92||k===98?morningLight():k===58?wet:true;
  return {k,area,title,want:own?.[1]||want,response:own?.[2]||response,here:photoPlace()===area&&condition}
}
function photoAsks(){
  return getParty().filter(k=>!dawnBook.flags['budPhoto'+k]).map(photoWish).sort((a,b)=>Number(b.here)-Number(a.here))
}
function photoWishText(){
  const wish=photoAsks()[0];
  return wish?displayName(travelers.get(wish.k))+'　'+wish.want:''
}
// Keep a photograph honest. A candid shot taken while looking away should
// never report guests who were behind the camera, even when they are invited.
// Visitors on the far side of a window are visible but deliberately not walk targets.
const castForFilm=[];
function guestSprite(mesh,pos,r,angle,frame,bob,brightness){
  const h=pixel(mesh,pos,r,angle,frame,bob,brightness);
  if(pos[1]+h>19)castForFilm.push({x:pos[0],y:pos[1],z:pos[2],h,r,companion:true,scene:true});
  return h
}
function photoSubjects(ratio){
  const visible=[];
  for(const guest of [...castForFilm,...wayNpcs]){
    if(!guest.companion)continue;
    const {x,y,z,h,r}=guest,point=projection(x,y+h*.64,z);
    if(!point||point[3]<9||abs(point[0]-innerWidth*.5)>innerWidth*ratio*.48||point[1]<.026*innerHeight||point[1]>innerHeight*.957)continue;
    if(!guest.scene&&!boat()&&!upstairs()&&!grid.clear(cam.x,cam.z,x,z))continue;
    visible.push(r.id)
  }
  return filterParty(visible)
}
function reviewPicture(name,pals,kind){
  const area=photoPlace(),ask=photoAsks().find(a=>a.here&&pals.includes(a.k));
  let who=ask?.k??pals[0],note;
  const blink=wayNpcs.find(n=>n.blink&&pals.includes(n.r.id));
  const guest=castForFilm.find(n=>pals.includes(n.r.id));
  if(kind==='ink')note='那夜画下的一笔，现在还挂在天上。';
  else if(guest&&kind==='snap'&&!ask){
    who=guest.r.id;
    note=marketMoment?'慢点，汤还烫呢。连三个人的倒影也拍进去了吗？':
      meetCurrent?.key==='frost'?(dawnBook.flags.frostTrace?'这张别擦掉。明早我还要照着你的笔迹画。':'窗上的花会化。好在你拍下了这一张。'):
      meetCurrent?.key==='window'?'别给他看！他还以为我把蜜莓藏得很好。':'刚才在门外，还犹豫着要不要敲门呢。'
  }
  else if(blink){who=blink.r.id;note='我眨眼了！……别删，让我再看一眼。'}
  else if(ask&&(kind==='snap'||dawnPicturePose===0))note=ask.response;
  else if(!pals.length)note=activeParty.length?'镜头里只留下了风景。回头看看，他们还在。':'把这片风景留在窗边吧。';
  else if(kind==='snap'){
    const moving=pals.some(k=>buddyNow(k)?.wait<.12);
    note=boat()?'船晃了一下，你居然拍到了！':moving?'这一步还没落地，就被你收进去了。':wet&&!district?.room?'连那点细雨，也跟我们一起入镜了。':pals.length===2?'他以为你还没开始拍。别告诉他。':'什么时候按的快门？再让我看一眼。'
  }else{
    note=[pals.length===2?'这张留着吧。大家都看向了同一个地方。':'我已经站得很直了。让我看看。',pals.length===2?'明明说好看镜头的，怎么都转过去了？':'侧过来一点，感觉更像平时的我。',boat()?'心跳声比水声还响。你听见了？':'数到二就起跳了，你也太快了。','就这样，往前看。这一张我很喜欢。','风刚才吹过来了。'][dawnPicturePose]
  }
  if(who!=null&&kind!=='ink')note=displayName(travelers.get(who))+'　'+note;
  const stamp=Date.now();
  unframed={id:stamp.toString(36)+'-'+(++photoSerial).toString(36),stamp,name,pals,area,kind,caption:note,request:kind==='ink'?null:ask?.k??null};
  const avatar=sel('filmAvatar');avatar.replaceChildren();
  if(who!=null&&kind!=='ink')avatar.append(portraitDisc(who));else avatar.innerHTML=smallStar;
  sel('filmTitle').textContent=kind==='ink'?'湖上烟花':ask?'一张心愿照':kind==='snap'?'沿途抓拍':pals.length?'同行留影':'沿途风景';
  sel('filmReview').textContent=note;
  sel('filmLive').hidden=kind==='ink';sel('filmWall').hidden=kind==='ink';
  sel('changePose').hidden=!activeParty.length||kind==='ink';
  sel('changePose').textContent=kind==='snap'?'合影':'换姿势';
  sel('filmLive').textContent=kind==='snap'?'再抓拍':'抓拍';
  sel('hangPrint').textContent=ask&&kind!=='ink'?'应约挂上':'挂回自室';sel('hangPrint').disabled=false
}
function smallPrint(film){
  const c=element('canvas'),ctx=c.getContext('2d');
  for(let [size,quality]of [[538,.82],[472,.75],[398,.72],[332,.68],[266,.62]]){
    const scale=min(1,size/max(film.width,film.height));
    c.width=max(1,round(film.width*scale));c.height=max(1,round(film.height*scale));
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(film,0,0,c.width,c.height);
    const src=c.toDataURL('image/jpeg',quality);
    if(src.length<=45000&&src.startsWith('data:image/jpeg;base64,/9j/'))return src
  }
  return null
}
function hangPicture(){
  if(!unframed||partyPanel!==sel('memo')||previewLetter)return;
  let a=readWall(),caption=sel('filmReview');
  if(a.some(p=>p.id===unframed.id))return;
  if(a.length>=photoLimit){caption.textContent='墙上挂满了。去照片墙摘下一张，再把这张挂回去。';return}
  let src;try{src=smallPrint(sel('film'))}catch{}
  if(!src||!saveWall([{...unframed,src},...a])){caption.textContent='浏览器没能收下这张小照。下方可以保存原图。';return}
  const k=unframed.request,met=k==null?[]:photoAsks().filter(w=>w.here&&unframed.pals.includes(w.k));
  if(met.length){
    for(const w of met)dawnBook.flags['budPhoto'+w.k]=unframed.stamp;
    if(!dawnGift('budFirst','一枚木夹','第一张应约拍下的小照。木夹背后轻轻写着「明天再来」。',k))dawnSave()
  }
  sel('hangPrint').disabled=true;sel('hangPrint').textContent='已挂上';
  const names=met.map(w=>displayName(travelers.get(w.k))).join('、');
  caption.textContent=names?names+'的心愿照，挂在了自室。':'小照已挂回自室。下方仍可保存原图。';
  playNote(698,.23);playNote(880,.31,.105)
}
function wallReturn(){
  if(printDelete){printDelete=false;paintWall();return}
  const focus=viewPrint;viewPrint=null;paintWall();
  const index=wallPhotos().findIndex(a=>a.id===focus);
  sel('wallHangers').children[index]?.focus({preventScroll:true})
}
function paintWall(){
  const list=wallPhotos(),v=list.find(a=>a.id===viewPrint),holder=sel('wallHangers'),note=sel('wallNote');
  if(!v){viewPrint=null;printDelete=false}
  holder.hidden=sel('wallActions').hidden=!!v;
  sel('wallDetail').hidden=sel('printActions').hidden=!v;
  sel('wallCount').textContent=v?'第 '+(list.indexOf(v)+1)+' 张　·　'+v.name:'已挂上 '+list.length+' / '+photoLimit;
  if(v){
    sel('wallPrint').src=v.src;sel('wallPrint').alt=v.name;sel('wallCaption').textContent=v.caption;
    const t=new Date(v.stamp);
    note.textContent=printDelete?'从照片墙摘下这张小照？已下载的原图会保留。':(t.getMonth()+1)+' 月 '+t.getDate()+' 日　·　'+(v.pals.map(k=>displayName(travelers.get(k))).join('、')||'沿途风景');
    sel('wallRemove').textContent=printDelete?'确认摘下':'摘下';
    sel('wallBack').textContent=printDelete?'取消':'返回';sel('wallSave').hidden=printDelete;
    return
  }
  sel('wallPrint').removeAttribute('src');
  holder.replaceChildren();holder.classList.toggle('emptyWall',!list.length);holder.classList.toggle('onePrint',list.length===1);
  if(!list.length){
    const l=element('div',null,'firstPrint');l.append(element('h3','第一张，留给谁？'),element('p','拍好以后点「挂回自室」，照片就会留在这里。'));
    holder.append(l)
  }
  for(let [i,pic]of list.entries()){
    const img=element('img'),b=element('button');img.alt=pic.name;img.src=pic.src;img.decoding='async';
    b.type='button';b.append(img);b.setAttribute('aria-label','查看第 '+(i+1)+' 张，'+pic.name);
    b.onclick=()=>{viewPrint=pic.id;printDelete=false;paintWall();sel('wallBack').focus({preventScroll:true})};
    holder.append(b)
  }
  note.textContent=photoWishText()||'点开一张，读读那天留下的话。';
  sel('wallTogether').textContent=activeParty.length?'一起合影':'拍张风景'
}
function openPhotoWall(){
  if(!active||!controller||mini||invitation||scenic)return;
  photoReturn=partyPanel===sel('memo')&&!!unframed;
  wallCache=readWall();printDelete=false;viewPrint=null;partyOpen(sel('photoWall'));paintWall()
}
function closePhotoWall(){
  if(!photoReturn){partyClose();return}
  photoReturn=false;partyOpen(sel('memo'));
  if(!wallPhotos().some(x=>x.id===unframed.id)){
    sel('hangPrint').textContent='挂回自室';sel('hangPrint').disabled=false;sel('filmReview').textContent=unframed.caption
  }
}
sel('photoWall').onclick=e=>{if(e.target===sel('photoWall'))closePhotoWall()};
sel('wallOut').onclick=closePhotoWall;sel('wallBack').onclick=wallReturn;
sel('wallRemove').onclick=()=>{
  if(!viewPrint)return;
  if(!printDelete){printDelete=true;paintWall();sel('wallBack').focus({preventScroll:true});return}
  if(!saveWall(readWall().filter(v=>v.id!==viewPrint)))sel('wallNote').textContent='浏览器没能保存更改。';
  else{paintWall();sel('wallOut').focus({preventScroll:true})}
};
sel('wallSave').onclick=()=>{
  const pic=wallPhotos().find(p=>p.id===viewPrint);if(!pic)return;
  const a=element('a');a.download='星灯小照-'+pic.name+'.jpg';a.href=pic.src;document.body.append(a);a.click();a.remove()
};
sel('wallTogether').onclick=()=>{partyClose();takeCard()};
sel('wallCapture').onclick=sel('filmLive').onclick=beginFinder;
sel('filmWall').onclick=openPhotoWall;
sel('hangPrint').onclick=hangPicture;
sel('changePose').onclick=()=>{
  const pose=unframed?.kind==='snap'?0:(dawnPicturePose+1)%(activeParty.some(buddyCanBlink)?5:4);
  partyClose();takeCard(false,pose)
};

// Local scenes, small keepsakes and choices. No data is written to the RPG.
 const dawnKey='elias.starlit.tomorrow.1';
 const dawnEmpty=()=>({flags:{},gifts:{},history:[],version:1});
 function dawnRead(){
   const data=safeRead(dawnKey,null);
   if(!data||data.version!==1||!data.flags||!data.gifts||!Array.isArray(data.history))return dawnEmpty();
   return data
 }
 let brookApproach=null;
 let dawnBook=dawnRead(),dawnAction=null,dawnAt='',dawnAge=0,dawnBusy=false,dawnFail=false,dawnArrive=0;
 const dawnBox=sel('dawnTalk');
 function dawnSave(){
   try{localStorage.setItem(dawnKey,JSON.stringify(dawnBook));return true}
   catch{if(!dawnFail){dawnFail=true;tell('浏览器没有存下这次回忆。可以在手记里导出备份。',4400)}return false}
 }
 function dawnGift(key,name,note,who=0){
   if(Object.hasOwn(dawnBook.gifts,key))return false;
   dawnBook.gifts[key]={name,note,who,place:district?.key||id,when:Date.now()};
   dawnSave();return true
 }
 function dawnOffer(key,label,run,weight=10){
   if(!dawnAction||dawnAction.weight<weight)dawnAction={key,label,run,weight}
 }
 function dawnAccept(){
   let offer=dawnAction;
   if(!offer||!active||partyPanel||mini||dawnBusy||paused())return;
   dawnAction=null;doScene.hidden=true;clearFocus();showWays(false);halt();clearKeys();silence();notice();
   menu.hidden=learn.hidden=speech.hidden=true;
   offer.run()
 }
 function dawnTalk(who,title,line,choices=[]){
   if(!active||pageKey)return;
   if(mini)stopActivity();
   const person=travelers.get(who),pane=sel('dawnFace'),set=sel('dawnAnswers');
   pane.replaceChildren();if(person)pane.append(portraitDisc(who));
   sel('dawnWho').textContent=title||person?.name||'明天见';
   sel('dawnPlace').textContent=district?.title||stepNames[id];
   sel('dawnLine').textContent=line;
   set.replaceChildren();
   for(const [label,fn]of choices.length?choices:[['收好']]){
     let b=element('button',label,set.childElementCount?'glass':'special');b.type='button';
     b.onclick=()=>{if(partyPanel!==dawnBox)return;partyClose();fn?.()};set.append(b)
   }
   doScene.hidden=true;partyOpen(dawnBox)
 }
 function dawnOpen(){return !!partyPanel||!!mini||!!pageKey||dawnBusy}
 function dawnShade(fn){
   if(dawnBusy||!active)return;
   dawnBusy=true;
   const shutter=sel('dawnShutter');
   const commit=()=>{dawnBusy=false;if(active){fn();dawnArrive=performance.now();pinTrail(dawnArrive,true)}};
   if(!reduced&&shutter.animate){
     shutter.animate([{opacity:0},{opacity:.97,offset:.36},{opacity:.97,offset:.48},{opacity:0}],{duration:410});setTimeout(commit,157)
   }else commit()
 }
 function dawnVisit(key,loc=null){
   if(!active||dawnBusy)return;
   if(mini)stopActivity();if(invitation)startWalk(false);
   partyClose();clearKeys();showWays(false);clearFocus();halt();menu.hidden=learn.hidden=true;
   const target=WALKWAYS[key]?.ends?.[0]?.[0]||key;
   if(gates.some(g=>g.key===key))dawnShade(()=>launchWay(key,loc));
   else if(key===id)dawnShade(()=>jump(0,true));
   else if(Object.hasOwn(ui.names,target))ui.visit(target,WALKWAYS[key]?key:null)
 }
 function dawnLeave(g){
   if(g.side)return wingCross(g,g.key);
   if(g.key==='ROOM')return dawnVisit('CORRIDOR',[406,0,PI,-.034]);
   if(g.threshold)return dawnReturnAt(g.x,246,PI);
   if(g.key==='BROOK')return dawnVisit('PINES',[982,-2,0,-.018]);
   if(g.key==='MIST')return dawnVisit('HALL');
   if(g.key==='TIDE')return dawnReturnAt(555,575,PI);
   dawnReturnAt(656,256,PI)
 }
 function dawnMenu(g){
   const list=[[g.exit,()=>dawnLeave(g),'原路返回'],[g.title,()=>launchWay(g.key),g.subtitle],[g.sight,()=>launchWay(g.key,[g.at,0,0,g.view[3]]),g.activity]];
   if(g.key==='ROOM'&&pendingVisit())list.push(['门口的脚步声',()=>unfoldGuest(visitRoom(g)),'谁来看你了']);
   if(g.room&&typeof homeStops==='function')list.push(...homeStops(g));
   if(!g.room&&typeof wildStops==='function')list.push(...wildStops(g));
   if(!g.room)list.push(['一路走到尽头',()=>launchWay(g.key,[g.L-73,0,0,-.031]),'沿途还有风景']);
   for(const [label,fn,description]of list){
     const b=element('button');b.type='button';b.append(element('span',label),element('small',description));
     b.onclick=()=>{menu.hidden=true;fn()};menu.append(b)
   }
 }
 function dawnFrame(m,dt){
   dawnAction=null;
   const g=district,k=g?.key||id;
   if(k!==dawnAt){if(dawnAt)speech.hidden=true;brookApproach=null;dawnAt=k;dawnAge=0;dawnArrive=performance.now()}
   const allowed=active&&!staging&&!held&&!inTransit&&!invitation&&!welcome&&!scenic&&!dawnBusy&&!paused()&&!pageKey&&!partyPanel&&!mini&&!poseForPhoto&&!(typeof finderOpen==='function'&&finderOpen());
   if(allowed)dawnAge+=dt;
   if(!sel('dawnCue').hidden&&performance.now()>cueUntil)sel('dawnCue').hidden=true;
   if(k==='ROOM'&&controller!==photoOwner)dawnLoadPhotos();
   if(k==='ROOM'&&!meetCurrent&&dawnBook.flags.frostTrace)frostPaint(m,g,dawnBook.flags.frostTrace,reduced?1:clamp(dawnAge*.53));
   if(!sel('dawnCue').hidden)sel('dawnCue').classList.toggle('whileSpeaking',!speech.hidden);
   if(m.dawnDraw)m.dawnDraw({t:tick,cam,dt,pals:activeParty,locals,lightStage:worldHour(),wet,rain,reduced,active:g===m.g,memo:dawnBook,photos:k==='ROOM'?dawnPhotos:[]});
   if(g?.key==='BATH'&&allowed&&!heading)schoolBathCue(g);
   if(g?.vistaOnly&&allowed){
     const [,s]=g.local(cam.x,cam.z);
     if((s<68||s>g.L-75)&&dawnAge>.4)dawnOffer('endView',vistaEnd(g),finishVista,21);
     if((s<5||s>g.L-21)&&dawnAge>.5&&walkLevel>.08){finishVista();return}
   }
   if(g?.key==='PINES'&&allowed){
    const [u,s]=g.local(cam.x,cam.z);
    const [lastU,lastS]=brookApproach||[u,s],du=u-lastU;
    brookApproach=[u,s];
    if(s>908&&s<1073&&u>10){
      dawnOffer('brookTurn','拐进磐林溪涧',()=>dawnVisit('BROOK'),18);
      if(abs(s-974)<28&&u>91&&du>.015&&du<18&&du>abs(s-lastS)*.35&&walkLevel>.08&&dawnAge>.24&&dt>0){dawnVisit('BROOK');return}
    }
   }
   if(g?.dawn&&allowed){
      let [u,s]=g.local(cam.x,cam.z);
      if(!g.side&&s<=(g.room?36:68))dawnOffer('back',g.exit,()=>dawnLeave(g),8);
      if(!g.side&&!g.threshold&&!heading&&s<9&&dawnAge>.38&&dt&&performance.now()-dawnArrive>460&&abs(u)<g.lane(u,s)+1){if(g.key==='ROOM')schoolStairs(g);else dawnLeave(g);return}
      if(g.room&&typeof homeFrame==='function')homeFrame(m,g,u,s,dt);
      if(!g.room&&typeof wildFrame==='function')wildFrame(m,g,u,s,dt)
   }
   if(typeof encounterFrame==='function')encounterFrame(m,g,dt,allowed);
   if(typeof visitFrame==='function')visitFrame(m,g,dt,allowed);
   if(!allowed)dawnAction=null;
   const token=dawnAction?.key||'';if(doScene.dataset.moment!==token)doScene.dataset.moment=token
 }
 let dawnPhotos=[];
 addEventListener('pageshow',e=>{if(e.persisted)dawnBook=dawnRead()});
 addEventListener('storage',e=>{if(e.key===dawnKey)dawnBook=dawnRead()});


// Reserve the clear bottom right of the shared atlas for four personal prints.
// The strip never leaves this browser. Retain canvas data only until GPU upload.
 let photoOwner=null,photoRevision=0;
 function dawnLoadPhotos(){
   if(!controller?.photoStrip||typeof wallPhotos!=='function')return;
   const token=++photoRevision,owner=photoOwner=controller,list=wallPhotos().slice(0,4);
   dawnPhotos=[];if(!list.length)return;
   const strip=document.createElement('canvas'),ctx=strip.getContext('2d');
   strip.width=722;strip.height=120;
   const jobs=list.map(async item=>{
     if(!/^data:image\/jpeg;base64,/.test(item.src))return;
     try{const im=new Image();im.src=item.src;await im.decode();return {im,item}}catch{}
   });
   Promise.all(jobs).then(entries=>{
     if(token!==photoRevision||controller!==owner)return;
     entries.filter(Boolean).forEach(({im,item},i)=>{
       const w=im.width,h=im.height,sw=min(w,h*1.5),sh=sw/1.5,x=i*180;
       ctx.drawImage(im,(w-sw)/2,(h-sh)/2,sw,sh,x+4,4,168,112);
       for(const dir of [0,1]){
         ctx.drawImage(strip,x+4+167*dir,4,1,112,x+dir*172,4,4,112);
         ctx.drawImage(strip,x,4+111*dir,176,1,x,116*dir,176,4)
       }
       dawnPhotos.push(item)
     });
     owner.photoStrip(strip)
   }).catch(()=>{dawnPhotos=[];photoOwner=null})
 }
 addEventListener('starlit-wall',()=>{photoOwner=null});
 function dawnReturnAt(x,z,dir){
   dawnShade(()=>{
    if(!active)return;
    const pos=grid.old.nearest(x,z,68);
    if(!pos){jump(0,true);return}
    grid.lock(null);signals.clear();lift=targetHeight=37;
    Object.assign(cam,{x:pos[0],z:pos[1],yaw:dir,y:grid.old.stepLevel(...pos)+37,pitch:-.018,fov:small()?1.28:1.12});
    Object.assign(aim,cam);nearRoad=null;hiddenRoad=null;reentry=null;
    loadArea(true);findPlace(...pos);labels();render(0)
   })
 }

let dawnFlash=0,dawnQuiet=1,dawnMorning=q.get('morning')==='1';
 // The tavern has a fixed interior rig. Outside, keep the actual travel clock.
 let innHour=clamp(round(Number(q.get('time')??2)||0),0,2);
 function worldHour(){return inn?innHour:lightStage}
 function morningLight(){return worldHour()===0&&(dawnMorning||meetCurrent?.m.time===0)&&(!inn||!!district)}


// These invitations live in the walk's journal, never in the separate character pages.
 const meetTable={
   frog:{p:[68],area:'PINES',time:1,view:[354,0,-.307,-.143,1.18],title:'第三声蛙叫',how:'沿溪往前走',line:'「听见两声蛙叫就回头。第三声是我学的，准保吓你一跳。」',after:'这次，你可以先学一声。'},
   laps:{p:[92],area:'HALL',time:0,title:'早课前十分钟',how:'一起走过操场',line:'「我想带你去看看还没被脚印踩乱的操场。」',after:'他站在那条脚印的起点，等你先挑方向。'},
   window:{p:[88,97],area:'ROOM',time:0,title:'留给他的第三下',how:'去自室听敲窗声',line:'「听见两声就开窗，第三声得留着敲醒还在睡懒觉的戮路库。」',after:'两只手，一颗蜜莓。今天你想猜哪边？'},
   hush:{p:[58],area:'PINES',time:2,rain:1,view:[391,-14,-.339,-.124,1.17],title:'那道雷响之前',how:'陪雷多看萤火',line:'雨这么大，水车旁的萤火虫还出来吗？雷多说，带你去看看。',after:'他把手举到你耳边，等一阵远雷。'},
   supper:{p:[97],area:'SUPPER',time:1,view:[121,0,-.739,-.116],title:'盘里最后一片',how:'去食堂找座位',line:'戮路库已经连吃了三碗，还在数盘里的肉。你拉开了他身边的椅子。',after:'又多了一副餐具。上次是谁偷偷把盘子推过来的？'},
   frost:{p:[98],area:'ROOM',time:0,title:'一朵会消失的花',how:'去看窗玻璃',line:'「晨光照进窗子的时候，我会在玻璃上留一朵霜花给你认路。」',after:'窗上留了一小块空白，像是在等你也画一笔。'},
   apple:{p:[42,201],area:'FARM',time:0,title:'两颗苹果籽',how:'去庄园找农夫',line:'摩摩奇带了小铲子，农夫恰好留了一块向阳的地。种下去，还要一起回来看。',after:'果树还在牧场。它记得你们种下的那一天。'},
   stone:{p:[68],area:'BROOK',time:1,view:[275,0,-.301,-.105,1.17],title:'正好坐两个人',how:'去溪边找块平石',line:'「我在桥边找了块平石头，把上面的青苔拂干净了。正好坐得下两个人。」',after:'雨已经停了。有一片叶子，还在替你们把雨声留住。'},
   lastlight:{p:[92],area:'TIDE',time:1,view:[258,-43,-.09,-.028],title:'留给你的傍晚',how:'去浅滩散步',line:'「我把明天的训练提前了一刻钟。傍晚那一刻钟，留给你安排。」',after:'退潮的时候，沙子上会留下两排并肩的鞋印。'}
 };
 const meetKey={68:'frog',92:'laps',88:'window',58:'hush',97:'supper',98:'frost',42:'apple',201:'apple',202:'apple'};
 const meetName=m=>m.p.map(k=>displayName(travelers.get(k))).join('、');
 const meetWhere=m=>stepNames[m.area]||m.area;
 const meetDates=Object.keys(meetTable);
 const meetPages=sel('promises'),meetList=sel('promiseList'),meetGo=sel('promiseGo');
 let meetLast='frog',meetTab='dates',meetChoice=-1,meetCurrent=null,meetLaunched=false;
 function meetPast(key){return dawnBook.history.find(x=>x.key===key)}
 function meetRecord(key,note,choice,who){
   const m=meetTable[key];
   const item={key,note,choice,when:Date.now(),who:who||m?.p[0]||activeParty[0]||0,area:m?.area||district?.key||id};
   dawnBook.history=[item,...dawnBook.history.filter(p=>p.key!==key||p.choice!==choice)].slice(0,96);
   dawnSave();return item
 }
 function meetPreview(k){
   return THUMBS['date_'+k]||THUMBS[k]||ui.names[k]?.picture||THUMBS.PINES
 }
 function meetCover(k,title,location,text,actors,button,fn){
   const img=sel('promiseView'),p=sel('promiseCast'),headline=meetPages.querySelector('.pcWhen');
   showDatePreview(img,meetPreview(k));
   p.replaceChildren();for(const r of actors)if(travelers.has(r))p.append(portraitDisc(r));
   sel('promiseTitle').textContent=title;sel('promiseLetter').textContent=text;headline.textContent=location;
   meetGo.replaceChildren(element('span',button));meetGo.insertAdjacentHTML('beforeend',roadArrow);meetGo.onclick=fn
 }
 function meetLine(actor,title,description,stamp,text,cover){
   const row=element('button',null,'pcLine'),words=element('div'),edge=element('em',stamp||'›',stamp?'':'blank');
   row.type='button';words.append(element('strong',title),element('small',description));
   row.append(travelers.has(actor)?portraitDisc(actor):element('i',text||'星','pcMark'),words,edge);
   row.onclick=()=>{
    if(meetList.querySelector('[aria-current=true]')===row){meetGo.click();return}
    for(let a of meetList.children)a.setAttribute('aria-current',String(a===row));
    cover();
    if(!reduced)sel('promiseView').animate([{opacity:.6},{opacity:.99}],{duration:350})
   };
   meetList.append(row);return row
 }
 function meetRender(tab='dates',key=meetLast){
   meetTab=tab;meetList.replaceChildren();
   for(let b of meetPages.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b.dataset.tab===tab));
   let current=null;
   if(tab==='dates')for(const [k,m]of Object.entries(meetTable)){
     const past=meetPast(k),person=meetName(m);
     const row=meetLine(m.p[0],m.title,person+'  ·  '+meetWhere(m),past?'再会':'','',()=>{
       meetLast=k;
       const time=m.rain?'雨夜':['清晨','黄昏','月夜'][m.time];
       const text=k==='apple'&&dawnBook.flags.tree===3?'欧卡涅已经在门廊架起了茶壶，第一锅果茶里有你们种的苹果。':past?m.after:m.line;
       meetCover(THUMBS['date_'+k]?k:m.area,m.title,time+'　·　'+meetWhere(m),text,m.p,past?'再去一趟':'赴约  ·  '+person.split('、')[0],()=>meetBegin(k))
     });
     row.dataset.meet=k;if(k===key)current=row
   }
   if(tab==='keeps')for(const [k,v]of Object.entries(dawnBook.gifts).reverse()){
     const place=stepNames[v.place]||'自室';
     meetLine(v.who,v.name,place+'  ·  '+(travelers.get(v.who)?.name||'留作纪念'),'','物',()=>{
       meetCover(v.place,v.name,'床头的收藏　·　'+place,v.note,[v.who],'重回'+place,()=>dawnVisit(v.place))
     })
   }
   if(tab==='notes')for(const v of dawnBook.history){
     const m=meetTable[v.key],place=stepNames[v.area]||meetWhere(m||{area:'ROOM'}),title=m?.title||v.choice||'路上的一刻';
     meetLine(v.who,title,place+'  ·  '+v.choice,'','忆',()=>{
       meetCover(THUMBS['date_'+v.key]?v.key:v.area,title,'手记　·　'+v.choice,v.note,[v.who],m?'重温约定':'回到'+place,()=>m?meetBegin(v.key):dawnVisit(v.area))
     })
   }
   if(!meetList.children.length){
     const keeps=tab==='keeps';
     meetLine(88,keeps?'空着的床头柜':'第一页，留给明天',keeps?'一起出门，带点什么回来。':'去见一个约好的人。','','',()=>{
       meetCover('ROOM',keeps?'第一件纪念物':'还没落笔的手记','训练场　·　自室',keeps?'也许是一颗没舍得吃的蜜莓，也许是雨后的一片叶子。':'去赴一次约，回来再翻开。谁先笑了，谁悄悄多留了一份，都会记在这里。',[88,97],'看看约定',()=>meetRender('dates'))
     })
   }
   const row=current||meetList.firstElementChild;row?.click();meetList.scrollTop=0;
   requestAnimationFrame(()=>{if(row&&row.isConnected&&row.offsetTop+row.offsetHeight>meetList.clientHeight)row.scrollIntoView({block:'nearest',inline:'nearest'})})
 }
 function meetShow(tab='dates',key){
   if(!active||pageKey)return;
   if(mini)stopActivity();partyOpen(meetPages);meetRender(tab,key||meetLast)
 }
 sel('promiseClose').onclick=partyClose;
 meetPages.addEventListener('click',e=>{if(e.target===meetPages)partyClose()});
 for(let b of meetPages.querySelectorAll('[data-tab]'))b.onclick=()=>meetRender(b.dataset.tab);
 sel('promiseHome').onclick=()=>dawnVisit('ROOM');
 sel('promisePhotos').onclick=()=>{if(invitation)startWalk(false);openPhotoWall()};
 sel('promisePack').onclick=dawnBackup;
 sel('firstDates').onclick=()=>meetShow();
 function meetEntry(j){
   let b=element('button');b.id='promiseEntry';b.type='button';
   const head=element('i','约'),title=element('div');
   title.append(element('strong','明天见 · 角色约定'),element('small','赴约、回家、翻看纪念物和手记。'));
   b.append(head,title,element('span','翻开'));b.onclick=()=>meetShow();j.prepend(b)
 }
 function meetLetter(v){
   const key=v.who===68&&v.ask!==0?'stone':v.who===92&&v.ask===2?'lastlight':meetKey[v.who];
   const b=element('button',key?'赴约　·　'+meetTable[key].title:'约'+addressOf(v)+'去散步');
   b.id='datesFromLetter';b.type='button';
   b.onclick=()=>{
     if(key)meetBegin(key);
     else{
       meetSetParty([v.who]);partyClose();
       const places=['MIST','BROOK','TIDE','ASTRA','COURT','PINES','SUPPER'];
       dawnVisit(places[(v.who+v.ask)%places.length])
     }
   };
   sel('letterText').append(b)
 }
 function meetSetParty(p){
   for(let k of getParty())if(!p.includes(k))buddyLeft(k);
   activeParty=filterParty(p);signals.clear();refreshDock();storeLocal(profileKey,getParty())
 }
 function meetBegin(key){
   const m=meetTable[key];if(!m||dawnBusy)return;
   const parentMap=WALKWAYS[m.area]?.ends[0][0]||m.area;
   if(invitation)startWalk(false);if(mini)stopActivity();
   partyClose();clearKeys();halt();clearFocus();showWays(false);silence();notice();
   meetSetParty(m.p);
   if(parentMap!==id){ui.visit(parentMap,WALKWAYS[m.area]?m.area:null,{meet:key,time:m.time,rain:m.rain||0});return}
   dawnShade(()=>meetStage(key))
 }
 function meetStage(key){
   const m=meetTable[key];if(!m||!active)return;
   if(typeof encounterEnd==='function')encounterEnd();
   meetSetParty(m.p);meetLast=key;
   dawnMorning=m.time===0;night=+(m.time===2);dusk=+(m.time===1);lightStage=m.time;wet=!!m.rain;rain=+wet;
   if(!inn)sync();if(farm)dayLabel();
   const gate=gates.find(g=>g.key===m.area);
   if(gate){
     const v=m.view?.slice();if(v){v[2]+=gate.heading;if(small())v[4]=1.295}
     launchWay(m.area,v)
   }
   else if(m.area===id){jump(id==='FARM'?4:0,true)}
   dawnAge=0;dawnArrive=performance.now();
   meetCurrent={key,m,age:0,phase:0,origin:[cam.x,cam.z],hasPast:!!meetPast(key)};
   if(typeof encounterStart==='function')encounterStart(meetCurrent);
   clearKeys();notice();silence();labels();render(0);pinTrail(performance.now(),true)
 }
 function meetOnLoad(){
   if(staging||meetLaunched)return;meetLaunched=true;
   const k=q.get('meet');
   if(k==='book')return meetShow();
   if(Object.hasOwn(meetTable,k)){
     const m=meetTable[k];
     if((WALKWAYS[m.area]?.ends[0][0]||m.area)===id)meetStage(k)
   }
 }
 let cueUntil=0;
 function dawnCaption(text,seconds=3.6){
   const bar=sel('dawnCue');bar.hidden=!text;bar.lastElementChild.textContent=text||'';
   cueUntil=performance.now()+seconds*1000;
   if(text&&!reduced&&bar.animate)bar.animate([{opacity:0},{opacity:1}],{duration:300})
 }
 function dawnDesk(){
   const items=[['翻开约定',()=>meetShow()]];
   if(newestRead())items.push(['读回信',()=>showLetter(newestRead())]);
   if(unreadNote())items.push(['去湖畔收信',()=>sailToLake()]);
   items.push(['寄一艘纸舟',()=>dawnVisit('BATH')],['翻手记',showJournal]);
   dawnTalk(0,'窗下的书桌',newestRead()?'信封上沾着浴盐的香气。最上面一封来自'+addressOf(newestRead())+'。':'一张叠了一半的纸，一罐没盖好的墨水。想约谁明天一起出门？',items)
 }
 function dawnGifts(){meetShow('keeps')}
 function dawnRest(){
   dawnTalk(0,'床帏里','院子里最后一声脚步远去了。想什么时候起来？',[
    ['睡到清晨',()=>dawnChange(0,false)],['小睡到黄昏',()=>dawnChange(1,false)],['听一场夜雨',()=>dawnChange(2,true)]])
 }
 function dawnChange(time,showers){
   if(meetCurrent)encounterEnd();
   dawnShade(()=>{
     dawnMorning=time===0;lightStage=time;wet=showers;night=+(time===2);dusk=+(time===1);rain=+wet;sync();labels();render(0);
     playNote(time===2?262:523,.72);dawnCaption(showers?'雨点落在窗沿上。':time?'屋里慢慢染上了晚霞。':'早课的钟，还没响。')
   })
 }


// A remembered drawing stays a tiny set of coordinates in the walker's own journal.
// Decode at the window, never in a profile, a URL or a shared export of the site.
const iceLetters='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function frostValid(s){
 return typeof s==='string'&&s.length<=465&&/^[A-Za-z0-9_.-]+$/.test(s)&&s.split('.').every(r=>r.length>=2&&r.length%2===0)&&s.split('.').length<=18
}
let frostLast=null,iceEdges=[],frostSession=null;
function frostPaint(m,g,signature,progress=1){
 if(!signature)return;
 if(frostLast!==signature){
   frostLast=signature;iceEdges=[];
   if(!frostValid(signature))return;
   for(const row of signature.split('.')){
     let prev=null;
     for(let i=0;i<row.length;i+=2){
       const x=iceLetters.indexOf(row[i]),y=iceLetters.indexOf(row[i+1]);
       const pt=[1.8+x*.301,62.9-y*.301];
       if(prev)iceEdges.push([prev,pt]);
       else if(row.length===2)iceEdges.push([pt,[pt[0]+.18,pt[1]+.17]]);
       prev=pt
     }
   }
 }
 const n=clamp(progress)*iceEdges.length;
 for(let i=0;i<n;i++){
   const [a,b]=iceEdges[i],v=min(1,n-i);
   const x=a[0]+v*(b[0]-a[0]),y=a[1]+v*(b[1]-a[1]);
   m.line('#319ab3',g.point(a[0],206.35,a[1]),g.point(x,206.35,y),1.11,.97,11);
   const q=g.point(x,205.98,y);
   m.line('#eeffff',g.point(a[0],205.98,a[1]),q,.53,1.22,11);
   if(i+1>=n&&progress<1)m.halo(q,5,5,'#8ff9fa',1.07)
 }
}
const iceCanvas=sel('frostPaper'),icePane=sel('frostTable');
function frostBoard(c){
 if(!active||c!==meetCurrent||c.done)return;
 frostSession={c,lines:[],pointer:null};
 partyOpen(icePane);showFrostBoard()
}
function showFrostBoard(){
 const f=frostSession,ctx=iceCanvas.getContext('2d');
 ctx.clearRect(0,0,640,640);ctx.save();
 ctx.lineWidth=7.6;ctx.strokeStyle='#edffff';ctx.lineJoin=ctx.lineCap='round';ctx.shadowColor='#65ffff';ctx.shadowBlur=12;
 for(const points of f.lines){
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
   if(points.length===1)ctx.lineTo(points[0][0]+1,points[0][1]+1);
   ctx.stroke()
 }
 ctx.restore();sel('frostUndo').disabled=sel('frostDone').disabled=!f.lines.length;
 sel('frostGuide').textContent=f.lines.length?'他把手抵在窗子的另一面，正跟着你慢慢画。':'在雾气里画个小记号，明早还会见到它。'
}
function traceIce(e){
 const f=frostSession;if(!f||f.pointer!==e.pointerId||icePane.hidden)return;
 const r=iceCanvas.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width*640,20,620),y=clamp((e.clientY-r.top)/r.height*640,20,620);
 const row=f.lines[f.lines.length-1],last=row[row.length-1];
 if(last&&hypot(x-last[0],y-last[1])<5)return;
 row.push([x,y]);if(row.length>640){const keep=row.filter((_,i)=>!(i%2));f.lines[f.lines.length-1]=keep}
 showFrostBoard()
}
iceCanvas.addEventListener('pointerdown',e=>{
 const f=frostSession;
 if(!f||f.pointer!==null||e.button!==0)return;
 if(f.lines.length>=18){sel('frostGuide').textContent='整扇窗都画满了。还可以撤去最后一笔。';return}
 e.preventDefault();f.lines.push([]);f.pointer=e.pointerId;iceCanvas.setPointerCapture(e.pointerId);traceIce(e)
});
iceCanvas.addEventListener('pointermove',traceIce);
for(const type of ['pointerup','pointercancel','lostpointercapture'])iceCanvas.addEventListener(type,e=>{
 const f=frostSession;if(f&&f.pointer===e.pointerId)f.pointer=null
});
sel('frostUndo').onclick=()=>{if(frostSession?.pointer===null){frostSession.lines.pop();showFrostBoard()}};
sel('frostExit').onclick=()=>{frostSession=null;partyClose()};
sel('frostDone').onclick=()=>{
 const f=frostSession;if(!f||f.c!==meetCurrent||f.c.done||!f.lines.length||f.pointer!==null)return;
 const dense=f.lines.reduce((s,row)=>s+row.length,0),step=max(1,dense/179);
 const signature=f.lines.map(row=>{
   let key='',prev='';
   for(let j=0;j<row.length;j++){
     if(j&&j!==row.length-1&&Math.floor(j/step)===Math.floor((j-1)/step))continue;
     const token=row[j].map(v=>iceLetters[round(v*63/640)]).join('');
     if(token!==prev)key+=token;prev=token
   }
   return key
 }).join('.');
 if(!frostValid(signature))return;
 dawnBook.flags.frostTrace=signature;
 frostSession=null;partyClose();answerFrost(f.c,4)
};
function iceAnswer(c,g,m,t){
 const move=reduced?1:clamp(t*.48),alpha=clamp((c.linger-.25)/1.55);
 if(c.answer===4){frostPaint(m,g,dawnBook.flags.frostTrace,move);return}
 const pt=(x,y,z=206.1)=>g.point(x,z,y);
 const line=(a,b,r=.54)=>{
   m.line('#408ea4',pt(a[0],a[1],206.51),pt(b[0],b[1],206.51),r+.45,.87,11);
   m.line('#dcfcff',pt(...a),pt(...b),r,1.18,11)
 };
 if(c.answer===1){
   const base=[-.38,48.1];
   for(let i=1;i<=15*move;i++){
     const point=(f,side)=>[base[0]+18*f-1.89*side*sin(PI*f),base[1]+12*f+5*side*sin(PI*f)];
     for(const side of [-1,0,1])line(point((i-1)/15,side),point(i/15,side));
     if(i===5||i===9)for(const side of [-1,1])line(point(i/15,0),point((i+2)/15,side),.39)
   }
 }else if(c.answer===2){
   const p=pt(13.6,49);
   m.halo(p,22,22,'#82d6f0',move*.64*alpha);
   for(const [x,y,dx,dy]of [[9,49,-3,3],[10.4,53,-1.2,6.9],[13.2,53.5,-.3,8.6],[16,53,.6,7.3],[18.4,51,1.5,5.4]]){
     line([x,y],[x+dx*move,y+dy*move],1.4);
   }
   for(let i=0;i<15*move;i++)line([13.8+4.3*sin(i*.419),49+4.9*cos(i*.419)],[13.8+4.3*sin((i+1)*.419),49+4.9*cos((i+1)*.419)],1.12)
 }else{
   const h=33-12*move**3;
   m.halo(pt(-11,h),6,7,'#7efbff',.94*alpha);
   for(const d of [-1,1]){
     line([-11,h+2],[-11+d*1.37,h-.5],.67);
     line([-11+d*1.37,h-.5],[-11,h-1.6],.61)
   }
 }
}
function iceTrack(c,m,g){
 const [u,s]=g.local(cam.x,cam.z);
 for(let i=0;i<7;i++){
   const d=71+i*10.25;if(d<s+2)continue;
   const x=4.8*sin(i*.84),v=reduced?.78:.55+.43*cos(c.age*3-i*.93);
   const h=1.82+v*1.8;
   m.halo(g.point(x,d,h),6+v*2,7+v*2,'#85ecff',.89*v);
   m.line('#cdfbff',g.point(x-1.45,d,h-.9),g.point(x+1.45,d,h+.9),.46,1.23,11);
   m.line('#cdfbff',g.point(x-1.39,d,h+.91),g.point(x+1.39,d,h-.91),.46,1.23,11)
 }
 if(abs(u)<29&&s>=124){
   c.phase=1;
   playNote(1047,.58);playNote(1319,.86,.12);dawnCaption('霜花的背后，站着一个人。');
   return
 }
 if(c.tracing&&queue.length){dawnOffer('flakes','沿着冰晶走',()=>{c.tracing=false},58);return}
 dawnOffer('rose','靠近霜花',()=>{
   c.tracing=moveTo(...g.flat(0,136),false);
   if(!c.tracing)placeAt(g,136,0,g.heading,.056,small()?1.28:1.07);
   aim.yaw=cam.yaw+radians(g.heading,cam.yaw);aim.pitch=.056;aim.fov=small()?1.28:1.07
 },58)
}

// Scene episodes advance only while the viewer is in control. Reading a note,
// opening the map, taking a picture and backgrounding the tab pause them.
 let encounterSeen='',morningTrack=null,worldCall=null;
 const storyPoint=(g,u,s)=>{const [x,z]=g.flat(u,s);return {x,z}};
 const storyFace=(x,z)=>abs(radians(atan2(cam.x-x,cam.z-z),cam.yaw));
 function encounterStart(c){
   const g=district,k=c.key;
   c.prev=0;c.dist=0;c.pair=[cam.x,cam.z];c.effects=[];c.swings=[];
   if(k==='frog'){
     buddyCue(68,{...storyPoint(g,24,450),snap:true,quiet:true,face:'camera'});
     dawnCaption(c.hasPast?'这回，谁先学一声？':'沿着溪流，往水车那头走。',4.3)
   }else if(k==='laps'||k==='lastlight'){
     morningTrack={prints:[[],[]],last:[],step:[0,0]};
     if(k==='laps'){
       aim.pitch=cam.pitch=-.094;
       buddyCue(92,{x:small()?675:686,z:small()?537:561,face:'camera',quiet:true,snap:true});
       speak(92,c.hasPast?'早。还走上次那条路吗？':'你走第一步。走到哪儿都行。',4550)
     }else{
       buddyCue(92,{...storyPoint(g,small()?-26:-2,small()?390:349),face:'camera',quiet:true,snap:true});
       speak(92,'今天的最后一刻钟，听你的。',3980)
     }
   }else if(k==='hush'){
     buddyCue(58,{...storyPoint(g,17,478),face:'camera',quiet:true,snap:true});
     dawnCaption('雨落得很轻。溪边有一点萤光。')
   }else if(k==='window'){
     for(const actor of [88,97])buddyCue(actor,{hide:true,quiet:true});
     c.left=Math.floor(Math.random()*2);speech.hidden=true
   }else if(k==='frost'){
     buddyCue(98,{hide:true,quiet:true});dawnCaption('第一缕日光照到了窗户上。')
   }else if(k==='supper'){
     buddyCue(97,{...storyPoint(g,53,208),face:'camera',quiet:true,snap:true});
     speak(97,'俺吃饱啦！真的。',3700)
   }else if(k==='apple'){
     treeStage(c)
   }else if(k==='stone'){
     buddyCue(68,{...storyPoint(g,35,359),face:'camera',quiet:true,snap:true});
     speak(68,'在这儿。青苔都擦掉了，试试看？',3980)
   }
 }
 function encounterEnd(){
   if(!meetCurrent)return;
   const c=meetCurrent;meetCurrent=null;encounterSeen=c.m.area+'|'+c.key;
   for(const k of c.m.p)buddyCue(k,null);
   dawnFlash=0;dawnFog(0);morningTrack=null;dawnAction=null;
   sel('dawnCue').hidden=true;sel('dawnSky').style.opacity='0';
   if(active)labels()
 }
 function storyFinish(c,line,mark,gift=null,linger=4){
   if(meetCurrent!==c||c.done)return;
   meetRecord(c.key,line,mark);
   if(gift)dawnGift(gift[0],gift[1],gift[2],gift[3]||c.m.p[0]);
   c.done=true;c.linger=linger;
   if(!partyPanel)dawnCaption('已记下　·　'+mark,2.75)
 }
 function ringAt(m,p,r,color,life){
   const [x,y,z]=p,segments=18;
   for(let i=0;i<segments;i++){
     const a=i*2*PI/segments,b=(i+.86)*2*PI/segments;
     m.line(color,[x+r*cos(a),y,z+r*sin(a)],[x+r*cos(b),y,z+r*sin(b)],max(.14,.82*life),.79+life*.41,11)
   }
 }
 function echoPulse(c,m){
   for(let t of c.effects){
     let d=c.age-t.start;if(d<0||d>1.45)continue;
     if(t.air){
       let [x,y,z]=t.p;
       for(let i=-1;i<=1;i++){
         let a=i*.61,l=4+7*d;
         m.line('#ffe6a5',[x+sin(a)*l,y+cos(a)*l,z],[x+sin(a)*(l+4),y+cos(a)*(l+4),z],1-d*.47,1.15,11)
       }
     }else ringAt(m,t.p,5+12*d,'#a7ffef',1-d/1.46)
   }
 }
 function frogAction(c,m,g,u,s,dt){
   echoPulse(c,m);
   const call=()=>{
     if(c.done)return;
     dawnSound('mimic');dawnCaption('呱——',1.55);
     const p=buddyNow(68);if(p){p.wave=1.6;c.effects.push({p:[p.x,p.y+45,p.z],start:c.age,air:true})}
     speak(68,'……这句明明是我的。再来一次，咱俩一起？',4560);
     storyFinish(c,'这一次你抢在第三声之前。岸上那只最会叫的青蛙，笑得忘了张嘴。','抢了他的第三声')
   };
   if(c.done)return;
   if(c.hasPast&&c.phase<3)dawnOffer('frogMe','先学一声',call,47);
   if(!c.phase){
     if(s<458&&c.dist<89){
       dawnOffer('frogWalk','沿溪走走',()=>{
         const dest=g.flat(9,494);moveTo(...dest,true);wander=true
       },30);
       return
     }
     c.phase=1;c.anchor=c.age;
     const p=storyPoint(g,clamp(u+13,-22,58),clamp(s-67,365,551));
     buddyCue(68,{...p,face:'camera',speed:76,quiet:true});c.actor=p;
   }
   const elapsed=c.age-c.anchor;
   if(c.phase<3){
     const p=buddyNow(68);
     if(p&&hypot(cam.x-p.x,cam.z-p.z)>178){
       const dest=storyPoint(g,clamp(u,-21,21),s-92);buddyCue(68,{...dest,face:'camera',speed:108,quiet:true})
     }
     if(elapsed>=.31+(c.phase-1)*1.84){
       dawnSound('frog');
       c.effects.push({p:g.point(-99,c.phase===1?503:535,-11.58),start:c.age});
       dawnCaption(c.phase===1?'溪里，传来一声蛙叫。':'第二声。身后的脚步停了。',c.phase===1?1.63:3.36);
       c.phase++
     }
     return
   }
   if(c.phase===3&&elapsed>=6.62){
     const f=buddyNow(68);
     dawnSound('mimic');if(f)c.effects.push({p:[f.x,f.y+45,f.z],start:c.age,air:true});
     dawnCaption('第三声……怎么在岸上？',3.7);c.phase=4
   }
   const f=buddyNow(68);
   const facing=f&&storyFace(f.x,f.z)<min(.74,cam.fov*innerWidth/innerHeight*.49)&&abs(cam.pitch)<.67;
   if(facing||elapsed>11.2){
     const early=c.phase===3,word=facing?(early?'在他笑场以前':'第三声在岸上'):'他先追了上来';
     const line=facing?(early?'你回头太快。岚崖还鼓着腮帮子，先笑出了声。':'你循着第三声回头，他指着水面，很认真地装作没事。'):'你一直往前走。岚崖终于忍不住，自己跑来问你有没有听见。';
     if(!facing)buddyCue(68,null);
     speak(68,!facing?'喂，等等！刚才那一声……你真没听见？':early?'噗……你怎么这么快就回头了！':'你听，那边。水里那只，学我学得真像。',4630);
     storyFinish(c,line,word,['leafFrog','打着卷的芦叶','对折一下，就能吹出很像蛙叫的声音。下次，换你抢先。'],5.1)
   }
 }
 function trackPrint(m,pair,n,water){
   if(!morningTrack||!pair)return;
   const [x,z]=pair,trail=morningTrack.prints[n],last=morningTrack.last[n];
   if(!last||hypot(last[0]-x,last[1]-z)>76)morningTrack.last[n]=pair;
   else{
     const d=hypot(x-last[0],z-last[1]);
     if(d>12.7){
       const a=atan2(x-last[0],z-last[1]),f=morningTrack.step[n]++%2?1:-1;
       const pos=[x+cos(a)*f*2.4,z-sin(a)*f*2.4];
       trail.push([pos[0],grid.stepLevel(...pos)+.81, pos[1],a+f*.098,meetCurrent.age]);
       if(trail.length>56)trail.shift();morningTrack.last[n]=pair;
       if(!n&&water)dawnSound('tread')
     }
   }
   for(const [X,Y,Z,A,T]of trail){
     if(hypot(cam.x-X,cam.z-Z)>326)continue;
     let dur=meetCurrent.age-T,shade=clamp(1-dur/(water?11:38));if(!shade)continue;
     const spot=(a,b)=>[X+cos(A)*a+sin(A)*b,Y,Z-sin(A)*a+cos(A)*b];
     for(const [l,r,w]of [[-4,-1,1.52],[-.61,4,2.04]]){
       m.quad(n?'#765641':'#43332a',spot(-w,r),spot(w,r),spot(-w,l),spot(w,l),.92,0)
     }
     if(water&&dur<.87)ringAt(m,[X,Y+.3,Z],6.7*dur,'#ffe9b8',1-dur/.87)
   }
 }
 function runTogether(c,m,g,dt){
   const water=c.key==='lastlight',f=buddyNow(92);
   trackPrint(m,[cam.x,cam.z],0,water);if(f)trackPrint(m,[f.x,f.z],1,water);
   if(c.done){dawnOffer('walkDone',water?'去拾贝':'等上课的钟声',()=>encounterEnd(),55);return}
   const angle=c.direction??cam.yaw;
   const runSpace=small()?91:71;
   let near;
   for(const offset of [small()?19:27,-24,13,0]){
     const x=cam.x+cos(angle)*offset-sin(angle)*runSpace,z=cam.z-sin(angle)*offset-cos(angle)*runSpace;
     const v=grid.nearest(x,z,22);
     if(v&&grid.clear(cam.x,cam.z,...v)&&hypot(v[0]-cam.x,v[1]-cam.z)>45){near=v;break}
   }
   if(c.dist>12&&near&&dt>0){
     const quiet=c.idle>.42;
     buddyCue(92,{x:near[0],z:near[1],speed:clamp(c.speed*1.15,28,156),face:quiet?'camera':'walk',quiet:true})
   }
   if(water&&!c.phase){
     dawnOffer('pickEvening','安排这一刻钟',()=>{
       dawnTalk(92,'莱恩索尔','想好了？海风这么大，我得走近一点才能听清。',[
        ['沿着浪花跑',()=>{c.phase=1;speak(92,'好。跑到浪尖碰到鞋子为止。',3330)}],
        ['就坐在这里',()=>{c.phase=2;aim.pitch=-.08;targetHeight=24;playNote(392,2);speak(92,'那我把沙子上的这条线擦了。今天没有终点。',4700);
         storyFinish(c,'海水替你们擦掉了起跑线。太阳没落下去以前，谁都没有说走。','没画完的起跑线',null,15)}]
       ])
     },50);return
   }
   if(!water&&!c.phase){
     if(c.dist>17)c.phase=1;
     else{dawnOffer('lapStart','和他往前走',()=>{if(moveTo(613,423,true)||moveTo(655,504,true)){wander=true;c.phase=1}},50);return}
   }
   if(!c.said&&c.dist>72){
     c.said=true;
     speak(92,c.peak>95?'还想再快一点？我跟得上。':water?'回头看看，浪只抹掉了一行。':'看脚下。早课前，这里只有我们两双鞋。',3680)
   }
   if(c.dist>98||c.dist>39&&c.idle>1.32){
     const finish=()=>{
       const twist=c.bends>1.55,fast=c.peak>100;
       const tag=water?'把步子借给浪花':twist?'绕了一点远路':fast?'追上晨风':'最后一圈用走的';
       const text=water?'风吹乱了头发。你先停下来，莱恩索尔多跑了两步，又踩着自己的脚印回来。':twist?'操场上的两行脚印拐了个弯。他没有抄近路。':fast?'你们跑过空荡荡的训练场，赶在早课之前，一起慢了下来。':'他陪你走完了最后一圈，鞋印挨得很近。钟响以前，还有一点时间。';
       halt();clearKeys();if(near)buddyCue(92,{x:near[0],z:near[1],face:'camera',speed:75,quiet:true});
       speak(92,water?'鞋子湿了。好在今天可以慢慢走回去。':twist?'我记住这个弯了。下次还走这里。':'难得有人替我喊停。今天最后一圈，我们走回去就好。',4900);
       storyFinish(c,text,tag,water?['sunSand','一小瓶金砂','天黑以后，瓶底还留着晚霞的颜色。']:['lap','一根晨练发带','绳结歪了。他说下一次，傍晚的时间交给你安排。'],water?8.4:13);
       if(!water){playNote(523,.94,.1,.061);playNote(659,1.29,.38,.056)}
     };
     dawnOffer('finishLap',water?'等他一起回头':'叫他歇一会儿',finish,54);
     if((c.dist>115&&c.idle>2.65)||c.dist>342)finish()
   }else if(c.phase)dawnOffer('lapMore',water?'踩一踩海浪':'再走几步',()=>{
     if(water){let end=g.flat(0,456);moveTo(...end,true)}
     else{let p=grid.nearest(cam.x>656?713:594,cam.z>466?345:592,60);if(p)moveTo(...p,true)}
     wander=true
   },43)
 }
 function hushAction(c,m,g){
   if(c.done)return;
   const t=c.age;
   if(t>1.6&&c.phase===0){speak(58,'嘘。看那边，草尖上。',2710);c.phase=1}
   if(t>3&&t<8){
     for(let i=0;i<9;i++){
       const p=g.point(-27+18*cos(t+i*4),502+18*sin(t*.88+i*8),31+12*sin(i+t*.68));
       m.halo(p,4,5,'#98ff88',.46);m.halo(p,1.3,1.3,'#fffe89',1)
     }
   }
   if(t>4.5&&c.phase===1){
     c.phase=2;buddyCue(58,{...storyPoint(g,3,437),face:'camera',speed:46,quiet:true});
     if(!reduced)dawnFlash=.46;dawnCaption('云层亮了一下。',1.74)
   }
   if(t>4.76&&t<5.37)dawnFog(clamp((t-4.76)*2.12));
   if(t>5.6&&c.phase===2){dawnSound('thunder');c.phase=3}
   if(t>7.18&&t<8.8)dawnFog(1-clamp((t-7.18)/1.43));
   if(t>9&&c.phase===3){
     dawnFog(0);c.phase=4;speak(58,'……还好，没把它们吓跑。',3700);
     storyFinish(c,'雨突然静了一瞬。等声音回到耳边，掌心的萤火还在。','一阵很轻的雷',['hush','一片没被雨淋透的叶子','纸舟捎回的秘密，要在木莲湖拆开。']);
     if(!postbox.some(v=>v.who===58&&v.ask===2))sealLetter(58,Math.max(0,bathSalts.findIndex(x=>x.ids.includes(58))),2)
   }
 }


 function windowGuest(c,m,g){
   if(c.key==='frost'){
     const age=c.done?clamp((c.linger-1)/5):min(1,c.age*.32);
     iceRose(m,g,age,c.time||c.age);
     if(c.answer)iceAnswer(c,g,m,c.age-c.answeredAt);
     else if(dawnBook.flags.frostTrace)frostPaint(m,g,dawnBook.flags.frostTrace,reduced?1:clamp(c.age*.32));
     if(c.phase===1){
       const h=5+2*sin(c.age*1.8);
       guestSprite(m,g.point(6,232,h),travelers.get(98),0,1,0,.968)
     }
     if(c.done)return;
     if(!c.phase)iceTrack(c,m,g);
     else dawnOffer('glass','在窗上画一点',()=>{
       dawnTalk(98,'寒冰领主','只剩一点时间了。等太阳再高一点，这朵花就要化了。',[
        ['添一片叶子',()=>answerFrost(c,1)],['呵一口热气',()=>answerFrost(c,2)],['把花留下来',()=>answerFrost(c,3)],['自己画一笔',()=>frostBoard(c)]])
     },58);
     return
   }
   if(!c.phase){
     if(c.age>.77&&!c.one){c.one=true;dawnSound('knock');dawnCaption('笃。',.71)}
     if(c.age>1.47&&!c.two){c.two=true;dawnSound('knock');dawnCaption('笃、笃。窗沿在轻轻响。',3.25)}
     for(let delay of [.77,1.47]){
       let age=c.age-delay;if(age<0||age>.82)continue;
       m.halo(g.point(5,204,38),(age*8+12),(age*8+12),'#ffc770',.95*(1-age))
     }
     if(c.two)dawnOffer('openWindow','推开窗',()=>{
       c.phase=1;c.open=c.age;placeAt(g,137,1,-.02,-.114,small()?1.23:1.039);
       speak(88,'嘘——第三下先留着。',2700);
       playNote(494,.59,0,.05);playNote(740,.6,.13,.042)
     },64);
     if(c.two&&c.age>8.5&&!c.long){c.long=true;speak(88,'窗边。是我，快让让，蜜莓要掉了！',3700)}
     return
   }
   const lift=clamp((c.age-c.open)*2);
   const bob=reduced?0:.86*sin(c.age*3);
   guestSprite(m,g.point(-10,231,6-40*(1-lift)),travelers.get(88),0,1,bob,1.035);
   if(c.age-c.open>2.4){
     const d=c.age-c.open-2.4;
     guestSprite(m,g.point(18,245,6-52*(1-(reduced?1:clamp(d*1.92)))),travelers.get(97),0,1,-bob,1.018);
     if(c.phase===1&&(reduced||d>.56)){
       c.phase=2;speak(97,'……俺醒了。你俩隔着窗子说话，俺全听见了。',3770);
       playNote(247,.32,0,.048)
     }
   }
   if(c.phase<2)return;
   const reveal=c.berry===2?[-21,0]:[c.berry===1||c.berry==null&&c.left?0:-21];
   for(const hand of reveal){
     const berry=g.point(hand,221,19.6+bob+(c.done?1.75:0));
     m.card('berry',berry,10.5,11.3,1.26,1)
   }
   if(c.done)return;
   dawnOffer('berry','猜蜜莓在哪只手',()=>dawnTalk(88,'柯鲁','两只手都攥得紧紧的。戮路库趴在窗沿上，忍着笑。',[
      ['左手',()=>chooseBerry(c,0)],['右手',()=>chooseBerry(c,1)],['两只都打开',()=>chooseBerry(c,2)]]),63)
 }
 function chooseBerry(c,n){
   const both=n===2;c.berry=n;
   const line=both?'他把手摊开，一边一颗。戮路库凑过来，小声说他在窗下练了半天怎么换手。':c.left===n?'你刚一指出来，他就笑弯了眼睛。戮路库悄悄朝你竖了一下大拇指。':'他说你又猜对了。窗玻璃里却映着一颗蜜莓，悄悄滚进了你指的那只手。';
   dawnTalk(both?97:88,both?'戮路库':'柯鲁',line,[
     ['一起去吃早餐',()=>{encounterEnd();dawnVisit('SUPPER')}],['在窗边分着吃',()=>{playNote(880,.44);speak(88,'那你把这一颗留着。等下次，换你藏。',3420)}]]);
   storyFinish(c,line,both?'两颗都在':n?'藏在右手':'藏在左手',['berry','一颗蜜莓','左右手各藏了一颗。无论伸哪只手，都能分到一颗。'],7)
 }
 function iceRose(m,g,v,t){
   if(v<.02)return;
   const hue='#c1f4ff',pt=(u,y)=>g.point(u,206.5,y);
   for(let j=0;j<6;j++){
     const a=PI*j/3-.46,R=17*v,project=(len,off=0)=>pt(-11+cos(a)*len-sin(a)*off,43+sin(a)*len+cos(a)*off);
     const p=project(R);m.line(hue,project(0),p,.78,1.21,11);
     for(let d of [-1,1])for(let z of [.36,.65])m.line(hue,project(R*z),project(R*(z+.18),d*R*.22),.67,1.19,11);
     m.halo(p,3.6,3.6,'#62dfff',.5+.29*cos(t*1.7+j))
   }
   m.halo(pt(-11,43),27*v,27*v,'#69dfff',.37)
 }
 function answerFrost(c,index){
   c.answer=index;c.answeredAt=c.age;
   const lines=['一片细细的叶子跟着霜花一起融了。他隔着玻璃，照着你的笔迹又画了一遍。','白雾散开，玻璃外面印着一只手。你把自己的手放了上去，正好重合。','你接住最先融化的一滴水。他拿出一只小瓶子，轻轻替你拧好了盖子。','我从这边看，你画的刚好是反的。嗯，我记住了。明早你来看，我会替你倒过来画。'];
   const s=lines[index-1];dawnTalk(98,'寒冰领主',s,[['明早见',()=>{speak(98,'好。明天换一朵。');playNote(1047,1.27,.07)}]]);
   storyFinish(c,s,['一片新叶','掌心的温度','最先融化的一滴','隔着玻璃的画'][index-1],['drop','一滴晨霜','瓶底有一颗水珠，太阳照过来时，能映出一朵花。'],6.3)
 }
 function dawnWindow(){
   if(meetCurrent?.key==='window'||meetCurrent?.key==='frost')return;
   const wetLine=wet?'雨水沿着窗框往下淌。':'远处传来操场上的脚步声。';
   let options=[['等柯鲁敲窗',()=>meetBegin('window')],['找一朵霜花',()=>meetBegin('frost')],['去晨练',()=>meetBegin('laps')]];
   if(dawnBook.flags.frostTrace)options.push(['擦去窗上的画',()=>dawnTalk(0,'窗上的画','要擦掉留在向阳窗上的图案吗？',[
      ['再留一会儿'],['轻轻擦掉',()=>{delete dawnBook.flags.frostTrace;dawnSave();playNote(659,.69)}]] )]);
   dawnTalk(0,'推开窗',wetLine+'窗沿上有个浅紫色的小点，好像是谁落下的果汁。',options)
 }
 function supperAction(c,m,g){
   const e=clamp((c.age-1.6)*.65),z=180-18*e;
   m.cone('#f7e9c4',61,25.94,z,7.2,9,1.35,14,1.1);
   m.cone('#9e452d',61,27.29,z,5.8,4.9,3.3,10,1.25);
   for(let j=-2;j<=2;j++)m.beam(j===0?'#ffbb79':'#753227',[59,30.69,z+j*1.6],[63,30.69,z+j*1.6],.42);
   m.beam('#ffebba',[61,28.59,z],[61,28.59,z-9],1.7);
   if(c.done)return;
   if(c.age>1.95&&!c.phase){c.phase=1;dawnCaption('盘子往你这边挪了一点。')}
   if(c.phase)dawnOffer('meat','看看盘子',()=>{
     const done=n=>{
       const lines=['他赶紧把眼睛挪开。直到看见你吃了，才把空盘子摞回去。','你把最后一片分成两半。他仔细量了量，把大的一半换到了你手里。','他愣了片刻，终于笑出来。你们又点了一份，这次谁也没说吃饱了。'];
       const line=lines[n];dawnTalk(97,'戮路库',line,[['再坐一会',()=>speak(97,'……明早还坐这桌，行不？')],['加点别的',()=>{encounterEnd();startActivity()}]]);
       storyFinish(c,line,['这是你的那份','说好一人一半','再来一份'][n],['chopsticks','两双木筷','食堂靠火炉的长桌边，总有个位置帮你留着。'])
     };
     dawnTalk(97,'戮路库','「俺……那个，俺吃不下了。」\n最后一片香喷肉还在冒热气。',[
       ['吃掉它',()=>done(0)],['分他一半',()=>done(1)],['再叫一盘',()=>done(2)]])
   },60)
 }
 function stoneAction(c,m,g){
   if(c.done)return;
   if(!c.phase)dawnOffer('sitTogether','在平石上坐下',()=>{
     const [x,z]=g.flat(14,336);if(grid.walk(x,z))moveTo(x,z);
     c.phase=1;c.sat=c.age;dawnCaption('听，雨已经停了。',3.13);
     wet=false;sync();labels()
   },50);
   else{
     targetHeight=25;let t=c.age-c.sat;
     if(t>1.3&&!c.heard){dawnSound('rainleaf');c.heard=true}
     if(t>2.4)dawnOffer('leaf','接住最后一滴雨',()=>{
       const line='那片叶子终于安静了。岚崖没有起身。你们又在平石上多坐了一会儿。';
       speak(68,'你听。现在只剩溪水了。',4210);
       dawnSound('rainleaf');storyFinish(c,line,'比雨更久的声音',['rainLeaf','折起来的雨叶','顺着叶子上的纹路，一直能摸到那一天。'],7.6)
     },48)
   }
 }


 function gardenSpot(){
   const x=dawnBook.flags.orchard===2?164:183,z=657;
   return [x,grid.stepLevel(x,z)+.45,z]
 }
 function treeStage(c){
   const flag=dawnBook.flags;
   const [x,y,z]=gardenSpot();
   let [cx,cz]=grid.nearest(180,small()?784:773,51)||[697,779];
   Object.assign(cam,{x:cx,z:cz,y:grid.stepLevel(cx,cz)+37,yaw:atan2(cx-x,cz-z),pitch:-.098});Object.assign(aim,cam);
   buddyCue(42,{x:x-36,z:z+6,face:'camera',quiet:true,snap:true});
   buddyCue(201,{x:x+37,z:z+6,face:'camera',quiet:true,snap:true});
   if(flag.tree>0&&flag.tree<3)growApple();
   c.treeAt=flag.tree||0;
   speak(42,['喏，小铲子在这儿！','不知道土下面的种子睡着了没有。','快看！今天花开了。','熟了。你摘第一颗，我在下面接着！'][flag.tree||0],4000)
 }
 function growApple(){
   const f=dawnBook.flags;
   if(f.tree===1||f.tree===2){f.tree++;dawnSave();playNote(659,.66);playNote(f.tree===3?988:784,.83,.14)}
 }
 function treeDraw(m,age){
   const [x,y,z]=gardenSpot(),v=dawnBook.flags.tree||0;
   if(hypot(x-cam.x,z-cam.z)>495)return;
   const r=v>=2?1:.29,H=v===3?48:v===2?39:16;
   for(let i=0;i<15;i++){
      const p=(a,t)=>[x+cos(a*PI/7.5)*t*1.27,y+.12,z+sin(a*PI/7.5)*t];
      m.tri([x,y+.76,z],p(i,14),p(i+1,14),i%3?'#755037':'#644435')
   }
   for(let i=0;i<5;i++)m.card('weed',[x+19*cos(i*2.513),y,z+15*sin(i*2.513)],8,7,.95,1);
   if(!v)return;
   const breeze=reduced?0:sin(tick*1.49)*.65;
   m.line('#61412e',[x,y,z],[x+1,y+H,z],v>1?5:1.3);
   if(v===1){
     for(let i of [-1,1])m.card('leaf',[x+5*i+breeze,y+10,z+1.5],14,10,1.16,1);
     m.halo([x,y+14,z],10,10,'#cbfa75',.31)
   }else{
     for(let i=0;i<6;i++){
       const zz=z+sin(i*1.57)*11,xx=x+cos(i*1.57)*14,yy=y+H+(i<4?-13:2)+breeze*(1+i*.12);
       m.line('#705032',[x,y+H*.42,z],[xx,yy+11,zz],2.69);
       m.card(i%3?'shrub':'oak',[xx,yy-3,zz],i%3?31:39,i%3?32:44,[.97,1.12,.78],1);
       let fruit=v===3;
       for(let j=0;j<3;j++){
         const p=[xx+9*cos(j*2.1),yy+2+j*4,zz+8+sin(j)*4];
         if(!fruit)m.card('blossom',p,10,10,1.27,1);
         else{
           m.card('#ed5341',p,3.7,4.15,1.1,1);m.card('#ee4533',[p[0],p[1]+.7,p[2]],4.87,2.59,1.04,1);
           m.line('#d1eb6e',[p[0],p[1]+4,p[2]],[p[0]+2,p[1]+5.5,p[2]],1.22)
         }
       }
     }
   }
 }
 function treeAction(c){
   if(c.done)return;
   const f=dawnBook.flags;
   if(!f.tree){
     const plant=n=>{
        f.tree=1;f.orchard=n;dawnSave();playNote(523,.48);playNote(659,.74,.15);
        const line=(n===1?'日头最足的地方':'贴着栅栏的角落')+'，有了你们种的小树。农夫说，下次回来，记得先来瞧瞧。';
        dawnTalk(201,'农夫',line,[['去别处转转',()=>dawnVisit('BROOK')],['再看一会儿']]);
        storyFinish(c,line,'春天的第一铲',['appleSeed','一粒苹果籽','两颗种子，一颗给了庄园，一颗留在你手心。摩摩奇觉得这样最公平。'],6)
     };
     dawnOffer('seed','种下苹果籽',()=>dawnTalk(42,'摩摩奇','我挖坑，你放种子。你觉得它会喜欢哪一边？',[
       ['向阳坡上',()=>plant(1)],['靠近栅栏',()=>plant(2)]]),60)
   }else if(f.tree===2)dawnOffer('bud','接一片花瓣',()=>{
     const line='枝条一碰，花瓣就落了一肩。摩摩奇把最完整的那一朵夹进了书里。';
     storyFinish(c,line,'在花下碰头',['petal','压平的苹果花','小小一朵花，在书里开了好久。']);
     dawnTalk(42,'摩摩奇','等你再回来，咱们就能带着果子去门廊喝茶了。',[['去浅滩走走',()=>dawnVisit('TIDE')],['嗯，一起等']])
   },60);
   else if(f.tree===3){
    if(!c.phase)dawnOffer('apple','摘下第一颗苹果',()=>{
      c.phase=1;playNote(784,.43);dawnTalk(42,'摩摩奇','这么多！带几颗去门廊吧。欧卡涅说，他有个新茶壶。',[
       ['去门廊',()=>goTea(c)],['再看会儿']])
    },60);
    else if(c.phase===1)dawnOffer('toTea','去门廊喝茶',()=>goTea(c),60);
    else dawnOffer('pourTea','给他倒一杯',()=>{
      const line='你盛了三杯苹果茶。农夫拿来了第四只杯子，说最早那一铲土，也有你一份。';
      dawnTalk(202,'欧卡涅',line,[['趁热喝',()=>{playNote(494,.51);playNote(740,.55,.16)}]]);
      c.shared=c.age;dawnSound('pour');storyFinish(c,line,'第一壶苹果茶',['tea','苹果木茶匙','庄园里那棵树终于结果了。欧卡涅在茶匙上刻了四片叶子。',202])
    },60)
   }
 }
 function goTea(c){
   c.phase=2;c.teaSince=c.age;
   dawnShade(()=>{
     jump(0,true);aim.pitch=cam.pitch=-.187;aim.yaw=cam.yaw=.062;buddyCue(201,{x:523,z:517,face:'camera',quiet:true,snap:true});buddyCue(42,{x:560,z:516,face:'camera',quiet:true,snap:true});
     speak(202,'等一等，第二泡的果香更浓。',3910)
   })
 }
 function nextTreeVisit(g,allowed){
   if(!farm||!allowed||meetCurrent||g)return;
   if(worldCall!==null)return;
   worldCall='garden';
   if(dawnBook.flags.tree===1||dawnBook.flags.tree===2){
     growApple();dawnCaption(dawnBook.flags.tree===2?'牧场边的苹果树开花了。':'牧场飘来一阵熟苹果的香气。')
   }
 }
 function encounterFrame(m,g,dt,allowed){
   const key=g?.key||id,c=meetCurrent;
   dawnFlash*=exp(-dt*4.4);
   if(farm&&!g&&(dawnBook.flags.tree||c?.key==='apple'))treeDraw(m,dawnAge);
   if(dawnAge>1)nextTreeVisit(g,allowed);
   if(g&&worldCall==='garden'&&dawnAge>1.5)worldCall=null;
   if(!c){
     if(allowed&&dawnAge>.35&&actHere(key)){
       const hint=nearbyDate(key,g);
       if(hint&&key+'|'+hint!==encounterSeen){
         const entry=meetTable[hint];
         dawnOffer('meet-'+hint,entry.title,()=>meetBegin(hint),39)
       }
     }
     return
   }
   if(key!==c.m.area||!c.m.p.every(together)||boat()||upstairs()){encounterEnd();return}
   if(c.done&&c.linger<=0){encounterEnd();return}
   if(document.hidden)allowed=false;
   dt=allowed?min(.115,dt):0;
   if(dt>0){
     c.age+=dt;if(c.done)c.linger-=dt;
     const dx=cam.x-c.pair[0],dz=cam.z-c.pair[1],stride=hypot(dx,dz);
     c.pair=[cam.x,cam.z];c.speed=stride/dt;c.idle=stride<.05?(c.idle||0)+dt:0;
     if(stride>.08&&stride<24){
       c.dist+=stride;c.peak=max(c.peak||0,min(154,c.speed));
       const dir=atan2(-dx,-dz);
       if(c.direction!==undefined)c.bends=(c.bends||0)+abs(radians(dir,c.direction));
       c.direction=dir
     }
   }
   // Pause simulated choices during menus and captures. Keep set dressing alive.
   const [u,s]=g?g.local(cam.x,cam.z):[0,0];
   if(!allowed){
     if(c.key==='frost'||c.key==='window'){
       if(c.phase||c.key==='frost')windowGuest(c,m,g)
     }else if(c.key==='laps'||c.key==='lastlight'){
       const f=buddyNow(92);trackPrint(m,[cam.x,cam.z],0,c.key==='lastlight');if(f)trackPrint(m,[f.x,f.z],1,c.key==='lastlight')
     }
     return
   }
   switch(c.key){
    case 'frog': frogAction(c,m,g,u,s,dt);break;
    case 'laps':case 'lastlight':runTogether(c,m,g,dt);break;
    case 'hush': hushAction(c,m,g);break;
    case 'frost':case 'window':windowGuest(c,m,g);break;
    case 'supper':supperAction(c,m,g);break;
    case 'stone':stoneAction(c,m,g);break;
    case 'apple':treeAction(c);break
   }
   if(!c.done&&!dawnAction&&['hush','frog','supper'].includes(c.key))dawnOffer('stayForMoment','安静听一会',()=>dawnCaption(c.key==='hush'?'一阵风掠过了水车。':c.key==='supper'?'盘子轻轻响了一下。':'听见蛙叫，试着回头看看。'),33)
 }
 function actHere(key){
   if(encounterSeen&&encounterSeen.split('|')[0]!==key)encounterSeen='';
   return !mini&&!heading&&!clean()&&!nearRoad&&!shoreOpen&&(activeParty.length>0||key==='FARM'&&!!dawnBook.flags.tree)
 }
 function nearbyDate(key,g){
   const inParty=k=>together(k);
   if(key==='HALL'&&morningLight()&&inParty(92)&&cam.z>491)return 'laps';
   if(key==='PINES'&&inParty(68)&&g.local(cam.x,cam.z)[1]>485&&g.local(cam.x,cam.z)[1]<575&&g.local(cam.x,cam.z)[0]<-28)return 'frog';
   if(key==='PINES'&&wet&&inParty(58)&&!meetPast('hush'))return 'hush';
   if(key==='FARM'&&(inParty(42)||dawnBook.flags.tree)&&hypot(cam.x-176,cam.z-657)<124)return 'apple';
   if(key==='ROOM'&&inParty(88)&&morningLight()&&g.local(cam.x,cam.z)[1]<85)return 'window';
   if(key==='SUPPER'&&inParty(97)&&g.local(cam.x,cam.z)[1]>265)return 'supper'
 }


// Small, optional reunions born from a prior choice. No timestamps for eligibility:
// the same guest is there next week if the player closes the door today.
 const laterOn={
   frog:c=>[68,'带来一支叶哨',c.choice==='抢了他的第三声'?'上回输给你了。今天我学了一手，先吹，再学青蛙。':c.choice==='在他笑场以前'?'开门前先说好，今天不准突然回头。我一见你笑，就吹不出声了。':'听见了吗？今天这声可真是我吹的。要不要去溪边找两片新叶子？','stone'],
   laps:c=>[92,'一张折过的课表',c.choice.includes('弯')?'我把你绕的那个弯也画进去了。下回换你来定终点，怎么样？':'明天，早课的时间照旧。给你的那一刻钟挪到傍晚了。','lastlight'],
   window:c=>[97,'两只攥紧的手',c.choice==='两颗都在'?'你是怎么知道两只手里都有的？俺在外面看了好几遍，也没看明白。':'俺把早饭端来了。柯鲁说，让你猜藏在哪只手里……盘子可真不好藏。','supper'],
   hush:()=>[58,'没淋湿的信封','雨停了。我先绕了趟湖边。放心，纸舟还在，等你自己拆。','hush'],
   supper:c=>[88,'一包还热的点心',c.choice==='说好一人一半'?'听说你们连肉都要量一量谁的大。好啦，我切了三块，连我的一起。':'有人说自己已经吃饱，刚才又跟我打听月桂回廊哪家小摊还没收。','window'],
   frost:c=>[98,'留在玻璃上的字',c.choice==='隔着玻璃的画'?'你看，从你那一面看过去，笔画和昨天一样了吧？我练了半个晚上。':c.choice==='掌心的温度'?'你手心那块玻璃最后才结霜。明天，我们还在那里碰面吧。':'今天照着你的样子画了一遍。你看，连最细的那一笔也还在。','frost'],
   apple:()=>[42,'一把沾着泥的小铲子',dawnBook.flags.tree===3?'欧卡涅让咱们把茶杯还回去。他又烧了一壶水！':'果园里那块土顶起来了。你猜底下藏着什么？','apple'],
   stone:()=>[68,'下过雨的叶子','石头还是干的。我今天又替你擦了一遍。','frog'],
   lastlight:()=>[92,'鞋底的一粒沙','刚倒出来的，拿它压住纸角。……我知道，一粒沙压不住什么。其实就想来见见你。','laps'],
   wildSail:()=>[98,'一抹水月','水月潭昨晚那艘小船，天快亮了才肯靠岸。','frost']
 };
 let thresholdGuest=null,roomClock=0,guestEntry=-1,doorHinted=false;
 const pendingVisit=()=>{
   let keep;
   for(const h of dawnBook.history){
     if(!Object.hasOwn(laterOn,h.key))continue;
     const key='call'+h.key,prior=meetPast(key);
     if(prior&&prior.when>=h.when)continue;
     const [who,title,line,next]=laterOn[h.key](h);
     const visit={key,who,title,line,next};
     if(!together(who))return visit;
     keep=keep||visit
   }
   return keep
 };
 function clearCaller(){
   if(thresholdGuest?.hid)buddyCue(thresholdGuest.who,null);
   thresholdGuest=null
 }
 function visitRoom(g){
   if(guestEntry!==dawnArrive){
     clearCaller();guestEntry=dawnArrive;roomClock=0;doorHinted=false;
     thresholdGuest=pendingVisit()||null
   }
   return thresholdGuest
 }
 function unfoldGuest(v){
   if(!v||v!==thresholdGuest||district?.key!=='ROOM')return;
   if(v.entered){guestAnswers(v);return}
   dawnShade(()=>{
     if(district?.key!=='ROOM')return;
     placeAt(district,small()?113:96,0,PI,-.122,small()?1.32:1.12);
     v.entered=true;v.hid=together(v.who);
     if(v.hid)buddyCue(v.who,{hide:true,quiet:true});
     v.enter=roomClock;
     // Shade updates the arrival epoch once, immediately after this callback.
     queueMicrotask(()=>{if(thresholdGuest===v)guestEntry=dawnArrive});
     playNote(349,.38,0,.038);playNote(523,.57,.135,.04);
     render(0)
   })
 }
 function guestAnswers(v){
   if(!v||thresholdGuest!==v)return;
   const done=(follow)=>{
     meetRecord(v.key,v.line,v.title,v.who);
     clearCaller();doorHinted=true;
     if(follow){
       if(v.who===58&&unreadNote()){sailToLake();return}
       meetBegin(v.next)
     }else{
       meetSetParty([v.who,...activeParty.filter(x=>x!==v.who).slice(0,1)]);
       if(district?.key==='ROOM')buddyCue(v.who,{...storyPoint(district,-5,30),snap:true,face:'camera'});
       speak(v.who,'那就待一会儿。你想出门的时候，叫我一声就好。',4110);
       const k=v.who,arrival=dawnArrive;
       setTimeout(()=>{if(dawnArrive===arrival&&district?.key==='ROOM'&&!meetCurrent&&buddyOrders.get(k)?.guest)buddyCue(k,null)},1700);
       const entry=buddyOrders.get(k);if(entry)entry.guest=true
     }
   };
   dawnTalk(v.who,displayName(travelers.get(v.who)),v.line,[
     [v.who===58&&unreadNote()?'一起去湖边':'去'+meetWhere(meetTable[v.next]),()=>done(true)],
     ['进来坐坐',()=>done(false)],['先等等']])
 }
 function callerFrame(m,g,dt,allowed){
   if(g?.key!=='ROOM'||meetCurrent){
     if(thresholdGuest)clearCaller();
     guestEntry=-1;return
   }
   const v=visitRoom(g);if(!v)return;
   const [u,s]=g.local(cam.x,cam.z);
   if(allowed)roomClock+=dt;
   if(!v.entered){
     if(!allowed)return;
     if(roomClock>5.25&&!doorHinted&&s>39){
       doorHinted=true;dawnSound('knock');dawnSound('knock',.247);dawnSound('knock',.856);
       dawnCaption('笃、笃。门外有人在等。',3.86)
     }
     if(doorHinted||s<67&&cos(cam.yaw)<-.58){
       const p=g.point(0,4.6,45);
       m.halo(p,10,11,'#ffca68',.23+.089*sin(tick*2.1));
       if(s<85||roomClock<12)dawnOffer('guestDoor','听听是谁来了',()=>unfoldGuest(v),s<60?25:9)
     }
     return
   }
   const t=roomClock-v.enter,f=reduced?1:clamp(t*1.36),z=9+18*(1-(1-f)**2);
   if(s<38&&abs(u)<20){clearCaller();return}
   const p=g.point(-3,z,.26),r=travelers.get(v.who);
   const h=guestSprite(m,p,r,0,f===1?1:Math.floor(f*5)%3,reduced?0:.45*sin(tick*2.4),1.065);
   if(f===1)buddyBlink(m,p,h,v.who,1.065);
   if(allowed){
     if(t>.7&&!v.spoke){v.spoke=true;dawnCaption(displayName(r)+'　·　'+v.title,3.2)}
     dawnOffer('greetCaller','和'+displayName(r)+'说说话',()=>guestAnswers(v),32)
   }
 }

 // Tables can be set in either a base map or a street, using world coordinates.
 // Keep the dishes on the same plane while the player moves around them.
 function picnicTable(m,point,mode,age,poured=false){
   const farmTea=mode==='tea',lit=mode==='night';
   const planks=['#995037','#754138','#ac6140','#945332'];
   const row=(c,X,Y,Z,X1,Y1,Z1,w,gloss=1)=>m.line(c,point(X,Y,Z),point(X1,Y1,Z1),w,gloss);
   m.ao(point(0,0,0),28,14,.74);
   for(const x of [-21,21])for(const z of [-8,8])row('#5a3024',x,.2,z,x,16.4,z,3);
   for(let i=0;i<5;i++)row(planks[i%4],-26,16.6,i*4.9-9.8,26,16.6,i*4.9-9.8,4.88,1.12);
   for(let z of [-12,12])row('#e5a15a',-26,17.4,z,26,17.4,z,1.16,1.19);
   const cloth=(u,d,y)=>point(u,y,d);
   m.quad('woven',cloth(-18,11,19.136),cloth(18,11,19.136),cloth(-18,-11,19.136),cloth(18,-11,19.136),1.09);
   const roundTop=(x,y,z,r,clr,kind=0)=>{
     const pt=j=>point(x+r*cos(j*PI/5),y,z+r*sin(j*PI/5));
     for(let j=0;j<10;j++)m.tri(point(x,y,z),pt(j),pt(j+1),clr,kind)
   };
   const vessel=(x,z,cup,glaze,glow,y=19.26)=>{
     const r=cup?2.98:6.46,H=cup?4.06:5.28;
     const v=(j,h,rr)=>point(x+rr*cos(j*PI/5),y+h,z+rr*sin(j*PI/5));
     for(let j=0;j<10;j++){
       const side=(1+.21*cos(j*.628))*1.13;
       m.quad(glaze,v(j,H,r),v(j+1,H,r),v(j,0,r*.66),v(j+1,0,r*.66),side);
       m.quad('#ffca78',v(j,H+.47,r*1.01),v(j+1,H+.47,r*1.01),v(j,H,r),v(j+1,H,r),1.08)
     }
     roundTop(x,y+H+.48,z,r,'#fff1cd');
     if(!cup||poured)roundTop(x,y+H+.56,z,r*.87,glow,11);
     if(cup&&!poured)return;
     for(let i=0;i<4;i++){
       const f=(reduced?.51:(tick*.42+i*.25+abs(x)*.203)%1);
       m.halo(point(x+2*sin(f*4+x),y+H+1+f*10,z),2.3+1.48*f,2+f*4,'#ffe1ba',.14*sin(f*PI))
     }
   };
   if(farmTea){
     m.card('tea',point(-17,19.17,4),12.5,13.35,1.29);
     m.card('berry',point(17.6,19.18,4),10.35,11.32,1.12);
     for(let j=0;j<4;j++){
       const t=reduced?1:clamp((age-j*.19)*2.34);
       vessel((j-1.5)*8.4,j%2?-3:-5,true,j%2?'#aedabc':'#e5dcc1','#f09342',19.36+3*sin(t*PI))
     }
     if(poured)for(let j=0;j<5;j++){
       const d=age-j*.34;if(d<0||d>1.86)continue;
       const p=point(-12+6*j,27+d*7,-3);m.halo(p,2.2,2.2,'#ffcf68',.7*sin(d*1.68))
     }
   }else if(lit){
     if(poured===2){
       for(const x of [-15,15]){
         vessel(x,3,false,'#adc9c4','#d57333',19.28+2.87*sin(PI*clamp(age*1.4)));
         row('#ffe59e',x-1.3,25.42,2,x+2.11,25.42,4,1.41)
       }
     }else for(const x of [-17,16])vessel(x,5,true,'#adc9c4','#b45022');
     vessel(0,-.5,false,'#bec9ca',poured?'#be5430':'#ffa139');
     for(let i=-2;i<=2;i++){
       const z=-.6+1.73*i;
       row(i%2?'#b93315':'#fff2a1',-2+cos(age)*.1,25.27,z,2,25.27,z,1.19,1.15)
     }
     for(let i=0;i<2;i++)row('#e2b672',10+2*i,19.75,-8,14+2*i,19.75,2,.72);
     if(poured!==2)m.card('berry',point(-13,19.28,-5),9.5,9.7,1.08);
     m.halo(point(0,27,-1),11,11,'#ffb544',.129)
   }
 }
 function orchardTea(c,m){
   if(c.phase<2||hypot(cam.x-561,cam.z-604)>108)return;
   const y=grid.stepLevel(557,554),age=c.age-(c.teaSince||0);
   picnicTable(m,(x,h,z)=>[557+x,y+h,554-z],'tea',c.done?c.age-c.shared:age,c.done)
 }
 let marketMoment=null,marketHint=false;
 function clearMarket(){
    if(!marketMoment)return;
    for(const k of marketMoment.seats)if(buddyOrders.get(k)?.market)buddyCue(k,null);
    marketMoment=null
 }
 function foodMemory(){
   const fruit=dawnBook.flags.tree===3,meal=meetPast('supper');
   if(fruit)return '这是你和摩摩奇种的苹果吧？我们用了一颗，煮了一锅。';
   if(meal?.choice==='说好一人一半')return '上次你们分了最后一片。这个也得分？好吧，俺来量。';
   if(meal)return '你问他刚才说了什么？「俺吃饱了」。我就知道他还会来。';
   return '他正准备把炉火压下去。我看见你，就让他又添了一双筷子。'
 }
 function sitAtBooth(g){
   dawnShade(()=>{
     if(district!==g)return;
     const x=small()?-29:-31,z=small()?420:443;
     placeAt(g,z,x,g.heading-.026,-.146,small()?1.299:1.14);
     const seats=[88,97],c=marketMoment={seats,age:0,part:0,origin:[cam.x,cam.z],g};
     for(const k of seats)if(together(k))buddyCue(k,{hide:true,market:true,quiet:true});
     marketHint=true;playNote(392,.6);dawnSound('pour');speak(dawnBook.flags.tree!==3&&meetPast('supper')?.choice==='说好一人一半'?97:88,foodMemory(),4370);
     render(0)
   })
 }
 function marketTalk(c){
   if(marketMoment!==c)return;
   const acquired=dawnBook.gifts.spoon;
   dawnTalk(97,'戮路库',acquired?'小声点。上回你说好吃，俺给你留了两碗。这次谁先吃？':'俺可没偷吃。火都快熄了，就剩这一碗。\n……你站着干什么，凳子早就搬好了。',[
     ['给柯鲁尝第一口',()=>shareFood(c,1)],
     ['添汤，分成三碗',()=>shareFood(c,2)]])
 }
 function shareFood(c,n){
   if(marketMoment!==c)return;
   const fruit=dawnBook.flags.tree===3;
   const line=n===1?'柯鲁低头吹了好久，第一勺却递给了你。戮路库说他不饿，眼睛一直跟着那只勺子。':fruit?'苹果切成三瓣。你替摩摩奇留了一颗籽，明早带回庄园。':'三只碗排成一列。最小的那只，底下还藏着一整块肉。';
   c.part=n;c.served=n;c.shared=c.age;
   dawnBook.flags.lateMeal=n;dawnGift('spoon','三只小木勺','流光灯市打烊以后，找一只碗，三个人围着它坐。',97);
   meetRecord('nightBowl',line,n===1?'第一勺':'一碗变三碗',n===1?88:97);
   dawnSound('clink');speak(n===1?88:97,n===1?'先张嘴，啊——不许笑！':'你那碗底下，仔细找。俺保证什么都没放。',3980);
   dawnCaption('记下了　·　打烊以后的夜宵',3.2)
 }
 function marketFrame(m,g,dt,allowed){
   if(g?.key!=='COURT'||meetCurrent||worldHour()!==2||marketMoment&&marketMoment.g!==g){
     clearMarket();marketHint=false;return
   }
   const [u,s]=g.local(cam.x,cam.z);
   if(!marketMoment){
     const near=abs(s-509)<79;
     if(abs(s-509)<185){
       const t=reduced?0:tick;
       m.card('tea',g.point(-72,515,g.level(515)+31),14.1,15.4,1.4);
       for(let i=0;i<7;i++){
         let v=(t*.33+i/7)%1;m.halo(g.point(-70+sin(v*5)*3,515,g.level(515)+44+v*16),3+v*5,5+v*4,'#ffecb6',.22*sin(v*PI))
       }
     }
     if(near&&allowed&&!marketHint&&dawnAge>1.54&&u<16){
       marketHint=true;dawnCaption('有股香味。飘着热气的摊子，还没打烊。',4.3)
     }
     if(near&&u< -24&&allowed)dawnOffer('nightBowl',dawnBook.gifts.spoon?'还是那张小桌':'掀开摊帘',()=>sitAtBooth(g),38);
     return
   }
   const c=marketMoment;
   if(hypot(cam.x-c.origin[0],cam.z-c.origin[1])>29||!active||lightShow||mini){clearMarket();return}
   if(allowed)c.age+=dt;
   const y=g.level(495);
   picnicTable(m,(x,h,z)=>g.point(-29+x,495+z,y+h),'night',c.part?c.age-c.shared:c.age,c.served||0);
   for(const [i,k]of c.seats.entries()){
     const p=g.point(-29+(.5-i)*-39,526,y+.28),r=travelers.get(k);
     const f=c.part&&c.age-c.shared<1.6&&!reduced?abs(sin((c.age-c.shared)*4.3))*3:0;
     const h=guestSprite(m,p,r,0,1,f,1.147);buddyBlink(m,p,h,k,1.147);
     if(c.part&&f>0)m.card('heart',[p[0],p[1]+h+1+f,p[2]],8,8,1.06)
   }
   if(!allowed)return;
   if(c.part===3)dawnOffer('backToLights','回灯市',()=>{clearMarket();launchWay(g.key,[398,2,g.heading,.058])},34);
   else if(c.part)dawnOffer('lateClose','再坐一会儿',()=>dawnTalk(97,'收摊以前',meetPast('nightBowl')?.note||'炭火上还有一点余温。',[
     ['留在这里',()=>{c.part=3}],['回灯市',()=>{clearMarket();launchWay(g.key,[398,2,g.heading,.058])}]]),34);
   else dawnOffer('lateChoice','靠近小桌',()=>marketTalk(c),34)
 }

 // Let the pause at the lake pavilion last as long as the player wants.
 let lakeBench=0,lakeWhisper=false;
 function lakePause(dt,allowed){
   if(!lake||district||boat()||!activeParty.length||hypot(cam.x-675,cam.z-772)>27||walkLevel>.075||queue.length||heading||shoreOpen||lakeConcert>=0){
      lakeBench=0;lakeWhisper=false;return
   }
   if(!allowed)return;
   lakeBench+=dt;
   if(lakeBench>2.4&&!lakeWhisper&&speech.hidden){
     lakeWhisper=true;
     const k=activeParty.at(-1);
     speak(k,({68:'远处那声，真不是我学的。',92:'今天不赶时间。',88:'我坐这边。你看，莲灯从脚底下过去了。',97:'嘘。俺听着水呢。',58:'这里听不见雷，就听见水。'})[k]||'坐一会儿吧。听，水在桥底下响。',4100)
   }
 }
 function lakeCompanion(m,p,k,r,i,angle){
   if(!lake||lakeBench<2.4||p.wait<.54)return false;
   angle=(angle+8)%8;
   const look=knownLook(r),key=look.key,w=album.tex[key][2]/3,h=album.tex[key][3]/8;
   const a=reduced?1:clamp((lakeBench-2.4-i*.38)*2.55),ease=a*a*(3-2*a);
   if(ease===0)return false;
   const x=p.x,y=p.y,z=p.z-1.4,trim=1-ease*.206,b=1-(look.feet[angle*3+1]||0)*(1-ease);
   const at=(u,v,d)=>[x+u,y+v,z+d];
   m.ao([x,y,z],w*.42,7,.61);
   m.line('wood',at(-12*ease,6.4*ease,2),at(12*ease,6.4*ease,2),3.3*ease,1.16);
   if(ease>.08)for(const side of [-1,1])m.line('#b67849',at(8.8*side*ease,.25,2),at(8.8*side*ease,6*ease,2),2.75*ease,1.07);
   const lift=3.15*ease+b,high=h*trim;
   m.card(key,[x,y,z],w,high,1.11,2,[1.012/3,(angle+.012)/8,1.988/3,(angle+trim-.012)/8],lift);
   const blink=angle===0&&buddyBlink(m,[x,y,z],high+lift,k,1.11);
   wayNpcs.push({x,y,z,r,h:high+lift,companion:true,blink});
   return true
 }
 function visitFrame(m,g,dt,allowed){
   if(held||staging)return;
   allowed=allowed&&!document.hidden&&menu.hidden&&learn.hidden&&navigatorList.hidden&&!focused&&!heading&&!clean();
   callerFrame(m,g,dt,allowed);marketFrame(m,g,dt,allowed);lakePause(dt,allowed);
   if(farm&&!g&&meetCurrent?.key==='apple')orchardTea(meetCurrent,m)
 }

// What a companion remembers is drawn only from moments the player has actually completed.
// Shown in the walk and the party selector, never injected into a standalone portrait.
function rememberedLine(k,watching=false){
 if(!dawnBook.history.length)return '';
 for(const h of dawnBook.history){
   const a=h.choice;
   if(k===68&&h.key==='frog'){
     if(watching)return a==='抢了他的第三声'?'你先把嘴闭上。我怕你又抢我那一声。':'又盯着我的腮帮子。水里那只才该紧张吧？';
     if(a==='在他笑场以前')return '那天我练了一路。你一回头，噗，全漏气了。';
     if(a==='抢了他的第三声')return '刚才溪边那声是你吧？我回头找了你好久。';
     if(a==='他先追了上来')return '这回你慢点走啊。上回我追得连气都喘不上。';
     return '我去看过了。那只青蛙说，它也就叫了两声。'
   }
   if(k===68&&h.key==='stone')return '那块石头，再往旁边挪一点，正好靠着你。';
   if(k===92&&h.key==='lastlight')return watching?'脸上也有沙子？鞋里的刚倒干净。':'今天的终点，还是定在太阳落下去的地方？';
   if(k===92&&h.key==='laps'){
     if(watching)return '在等我喊开始？这次你喊，我听你的。';
     if(a==='绕了一点远路')return '我今天跑到那个弯，习惯性地绕远了。';
     if(a==='最后一圈用走的')return '最后一圈我留着呢。走吧？';
     return '明早我会早点起。抢在钟响前，留一圈给你。'
   }
   if(h.key==='nightBowl'&&(k===97||k===88))return k===97?'下回带三个碗去。还有，别告诉他们俺会添汤。':'那天最后一勺是甜的。你是不是悄悄放了蜜莓？';
   if(k===88&&h.key==='window')return watching?'怎么又猜？这次真的两手都空着。':a==='两颗都在'?'你怎么知道两只手里都有！下回可要换个地方藏。':a==='藏在左手'?'你总先猜左手。我就把最大那颗藏在左边。':'右手那颗甜吧？挑了好久才找到的。';
   if(k===97&&h.key==='supper')return a==='说好一人一半'?'俺偷偷量过了……你那半块比俺的小。下次补上。':a==='再来一份'?'俺这次可只点了一份。两个人的那种一份。':'俺要是又说吃饱了，你就把盘子往中间推推。';
   if(k===98&&h.key==='frost')return a==='隔着玻璃的画'&&dawnBook.flags.frostTrace?'你落下第一笔时，我的手就在玻璃的另一边。':a==='掌心的温度'?'你的指尖比我想的还暖。最先化的是小指那里。':'瓶子拿稳些。让光穿过去，能看见早晨的窗。';
   if(k===58&&h.key==='hush')return '那晚你在数萤火。我记得，你数到第七只。';
   if(h.key==='apple'){
     if(k===42)return dawnBook.flags.tree===3?'茶匙上有四片叶子。还有一片给你，猜猜在哪儿？':'嘘。我把耳朵贴在地上，好像听见它发芽了。';
     if(k===201)return '那块地给你们留着。浇过水啦，今天就来看看它吧。';
     if(k===202&&dawnBook.flags.tree===3)return '下一壶要不要加一点蜜？我觉得你那杯可以再甜一点。'
   }
 }
 return ''
}

// Local props and small discoveries. No character page or RPG save is touched.
const homeView={
 desk:[90,92,-1.58,-.179],prints:[88,83,-1.56,.263],sleep:[125,-89,1.58,-.225],
 shelf:[91,-119,1.52,-.136],chime:[161,3,-.22,.432],book:[170,-26,1.23,.015],guide:[90,-3,.855,-.053],
 prism:[235,-14,.734,-.08],glass:[228,-25,.443,.285],stars:[113,-199,.495,-.122]
};
function homeStops(g){
 const to=(k,name,text)=>[name,()=>{
   const portrait=k==='prints'&&innerWidth<innerHeight*.84;
   launchWay(g.key,portrait?[88,43,-1.56,.159,1.24]:homeView[k])
 },text];
 if(g.key==='ROOM')return [
   to('desk','书桌','看信与赴约'),to('prints','照片墙','收藏的合影'),
   to('sleep','床边','休息或听雨'),to('shelf','床头柜','旅途的纪念物'),to('book','书架','没写完的故事'),
   ...(dawnBook.flags.homeBell?[to('chime','窗铃',wildSongOf(dawnBook.flags)?'海边带回来的曲子':'尼德霍格的四音铃')]:[])];
 if(g.key==='CORRIDOR')return [to('guide','廊下听歌','尼德霍格在等你')];
 if(g.key==='CLINIC')return [to('prism','配药台','找棱镜'),to('glass','窗台','让星光穿过玻璃'),to('stars','靠窗的床','去看看波吕克斯')];
 return []
}
function homeBooks(){
 const f=dawnBook.flags;
 const old=['','你替摇摇晃晃的小船加了一副翅膀。','你给船带了一只小小的锚。'][f.homeBoat];
 if(!old){
   dawnTalk(0,'书架缝里','一本没写完的童话。纸船在书页里搁了浅，船长在等人添最后一笔。',[
    ['画一对翅膀',()=>homeDraw(1)],['画一只锚',()=>homeDraw(2)],['下次再写']]);
   return
 }
 const who=f.homeBoat===1?88:97;
 dawnTalk(who,'空白的下一页',old+'\n'+(who===88?'我给船长画了一大篮蜜莓。飞累了就吃两颗，别忘了分我一颗啊！':'俺画了个家。船长想停下的时候，就把锚抛在俺家门口。'),[
    ['再翻一页',()=>homeDraw(who===88?2:1)],['合上书']])
}
function homeDraw(choice){
 dawnBook.flags.homeBoat=choice;
 const line=choice===1?'你画完翅膀，纸船掠过书脊，落在窗边。':'小船慢慢停在一座小岛旁，岸上亮起一盏灯。';
 meetRecord('homeStory',line,choice===1?'纸船的翅膀':'小岛的灯',choice===1?88:97);
 playNote(choice===1?659:392,.83);
 dawnTalk(0,'书页里的船',line+'\n翻过去，另一行字挤在页脚。',[['看看下页',homeBooks],['留给下次']])
}
function homeCorner(m,g,u,s){
 // Looking up at the prints and down at the desk work from the same standing place.
 // Score in eye space so a turn of the head is enough, even in portrait mode.
 const turn=cam.yaw-g.heading,dx=-sin(turn)*cos(cam.pitch),dz=cos(turn)*cos(cam.pitch);
 let best=-1,match=null;
 const prop=(key,label,fn,x,z,h,r)=>{
    const y=h+g.y-cam.y,l=hypot(x-u,z-s,y);
    if(l>r)return;
    const score=((x-u)*dx+(z-s)*dz+y*sin(cam.pitch))/max(1,l);
    if(score<.68&&l>27)return;
    const value=score+min(.35,(1-l/r)*.41);
    if(value>best){best=value;match={key,label,fn}}
 };
 const rest=()=>dawnRest(),desk=()=>dawnDesk(),glass=()=>dawnWindow();
 prop('homeSleep','在床边歇一会儿',rest,-157,130,19,105);
 prop('homeDesk','翻开信笺',desk,149,86,24,127);
 prop('homePhotos','看照片墙',openPhotoWall,168,87,59,142);
 prop('homeGifts','打开床头柜',dawnGifts,-180,92,26,103);
 prop('homeWindow','推开窗',glass,0,216,38,139);
 if(dawnBook.flags.homeBell&&cam.pitch>.23)prop('homeChime','拨一下窗铃',()=>homeChimes(m),17,211,62,99);
 prop('homeBooks','翻翻旧书',homeBooks,-104,194,39,121);
 if(match)dawnOffer(match.key,match.label,match.fn,13);
 else if(s>=38&&s<80)dawnOffer('homeArrive','环顾自室',()=>{
   dawnTalk(0,'回来了','窗外有风。书桌上压着没写完的信，床边还放着你带回来的东西。',[
     ['到书桌前',()=>dawnVisit('ROOM',homeView.desk)],['看看窗外',()=>dawnVisit('ROOM',[167,0,0,.08])],
     ['去床边',()=>dawnVisit('ROOM',homeView.sleep)],['自己走走']])
 },7)
}
const homeTune=[293.66,392,440,587.33];
// The four hanging bells can answer the corridor. After the player has actually
// found the shells, these same bells carry their tune to the forest and back.
function homeNotes(m){
 const bar=m.homeMusic;if(!bar)return;
 const age=(performance.now()-bar.at)*.001;
 if(dawnArrive!==bar.arrival||age>3||meetCurrent){m.homeMusic=null;return}
 const i=bar.next;
 if(i>=(bar.seq?4:6)||age<i*bar.beat)return;
 bar.next++;
 if(bar.seq){
   const pitch=wildNotes[bar.seq[i]];
   playNote(pitch,.92,0,.067);playNote(pitch*2,.71,.026,.024)
 }else if(i<4)playNote(homeTune[i],1.11,0,.062);
 else playNote(i===4?523:392,i===4?.81:1.2,0,.056)
}
function homeChimes(m){
 m.homeMusic=null;
 const song=wildSongOf(dawnBook.flags);
 const names=seq=>[...seq].map(j=>wildKeys[j]).join(' · ');
 const ring=seq=>{
   m.homeMusic={at:performance.now(),arrival:dawnArrive,seq,next:0,beat:seq ? .334 : .41};
   homeNotes(m);
   dawnCaption(seq?names(seq)+'。铃铛摇了四下。':'从走廊那头，传来两声轻轻的合唱。',3.7)
 };
 // A draft stays inside this dialog until the player explicitly replaces the tune.
 const compose=()=>wildCompose(seq=>{
    if(seq===song)return ring(seq);
    dawnTalk(0,'把这四个音带去海边？','原来是「'+names(song)+'」。\n这次是「'+names(seq)+'」。',[
      ['换上新曲',()=>{
         dawnBook.flags.wildSong=seq;dawnSave();ring(seq);
         dawnCaption('贝铃记下来了。下次去森林，给白鹿听听。',4.8)
      }],['再编一遍',compose],['保留原曲',()=>ring(song)]])
 },'把海风编进窗铃');
 const options=[['听走廊的歌',()=>ring('')]];
 if(song)options.push(['听贝铃的歌',()=>ring(song)],['重编四个音',compose]);
 else options.push(['去海边找贝壳',()=>dawnVisit('TIDE')]);
 const hint=song?'尼德霍格把贝壳穿在了铜铃下面。开窗时，是海风先唱，还是走廊那头先唱？':'尼德霍格说，这串铃还缺点什么。也许可以去浅滩上捡几枚能唱歌的贝壳。';
 dawnTalk(114,'向阳窗的四音铃',hint,[...options,['松开手']])
}
function homeCorridor(m,g,u,s,dt){
 const f=dawnBook.flags;
 const old=m.chord;
 if(!old||old.age>dawnAge||abs(old.s-s)>14)m.chord={s,age:dawnAge,count:0,last:0};
 const bar=m.chord;
 if(s!==bar.s)bar.inward=s>bar.s;
 // A real crossing sounds one bell. Looking around or jumping from the menu is silent.
 if(dt&&s!==bar.s){
    for(let j=0;j<4;j++){
      let z=70+j*92;
      if(s<z||bar.s>=z)continue;
      const now=performance.now();
      if(now-bar.last<310)continue;
      bar.last=now;bar.count=bar.count===j?j+1:j===0?1:0;
      playNote(homeTune[j],1.17,0,.055);
      if(bar.count===4&&!f.homeBell){
        f.homeBell=true;
        const line='脚步敲完第四个音，尼德霍格替你哼完了最后一句。';
        dawnGift('homeBell','四音铃','尼德霍格把四枚小铃穿成一串，叮嘱你把它挂在窗边。走调的那一枚是他最喜欢的。',114);
        meetRecord('homeBell',line,'走廊上的歌',114);
        playNote(523,.84,.39,.06);playNote(392,1.54,.93,.054);
        if(!clean())dawnCaption('第四声响过。回自室抬头看窗边，多了一串小铃。',4.4)
      }
    }
 }
 bar.age=dawnAge;bar.s=s;
 if(s>466&&!heading&&bar.inward&&walkLevel>.08&&dt&&dawnAge>.43&&performance.now()-dawnArrive>530){schoolStairs(g);return}
 if(clean())return;
 if(s>=352&&abs(u)<64){
    dawnOffer('homeRoom','回自室',()=>dawnVisit('ROOM'),23);
 }else if(s>37&&s<180&&abs(u)<78){
    dawnOffer('homeSong',f.homeBell?'再哼一遍':'听尼德霍格哼歌',()=>{
      dawnTalk(114,'尼德霍格',f.homeBell?'我把那句收尾留给你了。等风从窗外吹过，你就能听见。':'从入口到楼梯，正好四架铃。你替我走一段，我就知道这首曲子怎么收尾了。',[
       ['听一遍',()=>{
          homeTune.forEach((v,j)=>playNote(v,1.11,j*.41,.062));
          if(f.homeBell){playNote(523,.81,1.66,.056);playNote(392,1.2,2.11,.058)}
          dawnCaption(f.homeBell?'最后一个音，在梁上多停了一会儿。':'顺着石廊一直往里走。第一架就在入口前方。')
        }],
       ['从入口出发',()=>dawnVisit('CORRIDOR',[41,0,0,.12])],['待会儿见']])
    },17)
 }
}
function homePrismStep(m,g,u,s){
 const f=dawnBook.flags,j=Number(f.homePrism)||0;
 const go=(view)=>()=>dawnVisit('CLINIC',homeView[view]);
 const start=()=>{
   dawnTalk(119,'波吕克斯','卡斯托尔练得肩膀都抬不起来了，还想跑去看流星。帮我把配药间桌上那块小棱镜拿来？',[
     ['我来想办法',()=>{f.homePrism=1;dawnSave();dawnCaption('从病房出去，向左走到配药间。棱镜就在桌上。',4.6)}],
     ['陪他坐会儿',()=>{playNote(330,1.35);dawnCaption('你把椅子挪到床边。窗外有只鸟，断断续续唱了好久。',4.8)}]])
 };
 const lift=()=>{
   f.homePrism=2;dawnSave();playNote(784,.74);
   dawnCaption('棱镜里映出一扇小窗。到窗前，抬头找那颗金星。',4.9)
 };
 const shine=assist=>{
   f.homePrism=3;dawnSave();m.homeLight=tick;
   [523,659,784,1047].forEach((v,i)=>playNote(v,1.15,i*.18,.046));
   dawnCaption((assist?'波吕克斯帮你托住棱镜。':'对准了。')+'一串星星溜到了床边，回头看看。',5)
 };
 const finish=choice=>{
   const s=choice===1?'你替卡斯托尔拉好薄毯。波吕克斯刚想宣布自己先看见了，毯子底下传来一声很小的「我赢了」。':'你们数到第十二颗的时候，卡斯托尔忽然指了指你的眼睛。「十三，十四。你还藏了两颗。」';
   f.homePrism=4;f.homeChoice=choice;
   dawnGift('homeGlass','星形玻璃坠','波吕克斯从棱镜旁边摘下这片小玻璃。只要一转，整间医务室的星光就落在你手心。',119);
   meetRecord('homePrism',s,choice===1?'睡着之前':'多出来的两颗星',113);
   dawnTalk(113,'床边的流星',s,[['收下玻璃坠',()=>dawnCaption('星形玻璃坠放进了自室的床头柜。')]])
 };
 const stageTalk=()=>dawnTalk(119,'波吕克斯','嘘。你猜，他睡着了吗？',[['替他拉好薄毯',()=>finish(1)],['一起数星星',()=>finish(2)]]);
 const next=()=>dawnTalk(113,'卡斯托尔',f.homeChoice===1?'那天我没睡。我还听见你把椅子往我这边挪了两次。':'今天多了几颗？先说好，你得把自己眼睛里的也算进去。',[
    ['再借一场流星',()=>{f.homePrism=1;dawnSave();dawnCaption('那块棱镜已经放回了配药台上。')}],
    ['坐下陪他',()=>{playNote(392,1.35);dawnCaption('两把椅子挨得很近。这次，谁也没先开口。',4.2)}]])
 if(s<=36)return;
 if(!j){
    dawnOffer('homeVisit','探望波吕克斯',start,14);
 }else if(j===1){
    if(hypot(u+58,s-285)<91)dawnOffer('homeLift','拿起小棱镜',lift,21);
    else dawnOffer('homeFindPrism','去配药台',go('prism'),13)
 }else if(j===2){
    if(s<202||u< -85||u>40){dawnOffer('homeGlass','找到药房的窗',go('glass'),13);return}
    const y=61+g.y-cam.y,dz=303-s;
    const want=Math.atan2(u+60,dz),pitch=Math.atan2(y,hypot(u+60,dz));
    const delta=cam.yaw-g.heading-want;
    const onStar=cos(delta)>.948&&abs(cam.pitch-pitch)<.205;
    if(onStar)dawnOffer('homeShine','接住星光',()=>shine(false),22);
    else dawnOffer('homeAim',cam.pitch<pitch-.16?'抬头找金星':'瞄准窗上金星',()=>{
      dawnTalk(119,'波吕克斯','把窗上的金星放在视野正中，再让光穿过棱镜。够不着的话，我来托着。',[
       ['我来试试'],['请他帮忙',()=>shine(true)]])
    },12)
 }else if(j===3){
    if(u< -165&&s>69)dawnOffer('homeStar','一起看流星',stageTalk,22);
    else dawnOffer('homeTurn','回到床边',go('stars'),12)
 }else dawnOffer('homeRemember','坐到床边',next,13)
}
function homeFrame(m,g,u,s,dt){
 if(g.key==='ROOM'){m.roomVisit=!!meetCurrent;homeNotes(m)}
 if(focused||!menu.hidden||!navigatorList.hidden)return;
 if(g.key==='CORRIDOR'||g.side)wingAction(g,u,s,dt);
 if(g.key==='CORRIDOR')return homeCorridor(m,g,u,s,dt);
 if(clean())return;
 if(g.key==='CLINIC')homePrismStep(m,g,u,s);
 else if(g.key==='ROOM'&&s>36&&!meetCurrent)homeCorner(m,g,u,s)
}
// Move relative to the doorway, not the camera. Backpedalling, forward travel
// and diagonal gamepad input all follow the same gentle bevel at the threshold.
function homeDoorStep(dx,dz,g,u,s){
 if(g.side||g.key==='CORRIDOR'){
   const aligned=wingAlignment(g,u,s,dx,dz);if(aligned||g.side)return aligned
 }
 const speed=hypot(dx,dz),forward=dx*g.dx+dz*g.dz,cross=dz*g.dx-dx*g.dz;
 const inside=forward>0;
 if(!speed||abs(forward)<.52*speed||inside&&g.key!=='CORRIDOR')return null;
 const gap=inside?420-s:s-(g.key==='ROOM'?48:g.key==='SUPPER'?32:g.key==='CLINIC'?40:10);
 if(gap>57||abs(u)>(g.key==='CLINIC'?35:54))return null;
 const run=abs(forward),aim=u+cross*max(0,gap)/run;
 if(abs(aim)>g.plan.edge+22&&cross*u>=0)return null;
 const side=Math.sign(u+cross)||1,goal=(inside?24:g.plan.edge-2)+max(0,gap-20)*.53;
 const slope=side*cross/run,limit=(goal-side*u)/max(4,run,gap);
 if(slope<=limit||abs(u)<8&&abs(aim)<goal)return null;
 const q=max(-2.1,limit),f=(inside?1:-1)*speed/Math.sqrt(1+q*q),r=side*q*abs(f);
 return [f*g.dx-r*g.dz,f*g.dz+r*g.dx]
}

// The hall is the only physical connection between separate school buildings.
function schoolLabel(g,u,s){
 if(g.side||g.key==='CORRIDOR'){
    const gate=wingNear(g,u,s,25);
    if(gate)return gate.exit?'通往学院走廊':gate.link.name+'门前'
 }
 switch(g.key){
   case 'GARDEN':return s>318?'北菜圃':s<190?'南菜圃':'东西小径';
   case 'DRILL':return s>306?'上楼 · 学院走廊':u>46?'东侧训练区':u< -46?'西侧训练区':'强化训练间';
   case 'CRAFT':return s>248?'上楼 · 学院走廊':Math.abs(u)>143?'材料架':'生产间';
   case 'PARLOR':return u<332?'红毯长廊':'会客室';
   case 'FORGE':return s<73?'锻造间门口':u>94&&s>111?'炉台':'锻造间';
   case 'ROOM':return s<42?'下楼 · 学院走廊':u>101&&s<137?'书桌与照片墙':u< -119&&s<149?'床边':s>164&&u< -44?'书柜':s>162?'向阳窗':'自室';
   case 'CLINIC':return u< -130?'病房':s>169?'配药间':s<40?'医务室门口':'医务室';
   case 'CORRIDOR':return s>416?'上楼 · 自室':s>339?'水池旁':Math.abs(u)>95?u<0?'西廊':'东廊':s>=74&&s<203?'十字厅':'学院走廊';
   case 'SUPPER':return u< -201?'厨房':s<58?'食堂门口':u>59&&s>240?'炉火旁':'食堂长桌';
   case 'BATH':return u<106?s<196?'浴场入口':'更衣间':u<380?'通往浴池的长廊':u<458?'木桥':s>357?'石像旁':'浴池边';
 }
 return g.title
}
function schoolStops(g){
 const go=(label,t,desc)=>[label,()=>launchWay(g.key,t),desc];
 if(g.side||g.key==='FORGE')return wingStops(g,go);
 if(g.key==='BATH')return [
   go('更衣间',[214,0,0,-.052],'柜子与衣篮'),go('浴池边',g.view,'选浴盐 · 纸舟'),
   go('长廊',[252,141,-PI/2,-.047],'穿过木桥'),go('池边小桌',[89,bathAxis-49,0,-.145],'坐下喝茶'),
   go('石像旁',[393,bathAxis+51,2.88,-.068],'回望浴池')];
 if(g.key==='SUPPER')return [
    go('食堂长桌',g.view,'和同伴开饭'),go('厨房',[187,-293,.05,-.078],'从左边穿过侧门'),go('炉火旁',[212,118,0,-.064],'靠近壁炉')];
 if(g.key==='CORRIDOR')return [
    go('十字厅',[97,0,0,-.04],'东廊与西廊'),...homeStops(g),
    go('楼梯前',[351,0,0,.088],'上楼回自室'),
    ...Object.entries(schoolWings).map(([key,v])=>[v.name,()=>wingWalk(g,key),v.direction])];
 if(g.key==='CLINIC')return [
    go('病房',[114,-197,1.07,-.135],'六张病床'),...homeStops(g)];
 return [
    go('自室',g.view,'进门处'),go('向阳窗',[156,0,0,.098],'开窗'),
    ...(pendingVisit()?[['门口的脚步声',()=>unfoldGuest(visitRoom(g)),'谁来看你了']]:[]),...homeStops(g)]
}
function indoorButtons(list){
 for(const [label,fn,desc]of list){
   const b=element('button');b.type='button';b.append(element('span',label),element('small',desc));
   b.onclick=()=>{menu.hidden=true;fn()};menu.append(b)
 }
}
let beforeVista=null;
function vistaEnd(g){return g.key==='ASTRA'?'结束观星':'离开灯市'}
function vistaBackLabel(){return beforeVista?.name||roadName(id)}
function vistaBookmark(){
 const p=beforeVista;
 if(!p||!district?.vistaOnly)return '';
 const a=p.key?p.loc:[p.cam.x,p.cam.z,p.cam.yaw,p.cam.pitch,p.cam.fov,p.lift];
 return [p.key||id,...a.map(v=>+v.toFixed(4))].join(',')
}
function restoreVista(value){
 if(!value||value.length>140)return;
 const [k,...data]=value.split(','),nums=data.map(Number);
 if(!nums.every(v=>Number.isFinite(v)&&abs(v)<6000))return;
 const [x,z,yaw,pitch,fov,h]=nums;
 if(abs(pitch)>1.27||fov<.48||fov>1.76)return;
 if(k===id&&nums.length===6&&h>=18&&h<=86&&grid.old.walk(x,z)){
   beforeVista={name:roadName(id),cam:{x,z,y:grid.old.stepLevel(x,z)+h,yaw,pitch,fov},lift:h}
 }else if(nums.length===5){
   const g=gates.find(t=>t.key===k&&!t.vistaOnly);
   if(g&&x>=0&&x<=g.L&&g.pass(z,x))beforeVista={name:g.title,key:k,loc:nums}
 }
}
function finishVista(){
 const saved=beforeVista;beforeVista=null;
 if(!saved){jump(0,true);return}
 if(saved.key)return launchWay(saved.key,saved.loc);
 halt();clearKeys();clearFocus();silence();menu.hidden=true;showWays(false);grid.lock(null);
 if(!grid.old.walk(saved.cam.x,saved.cam.z)){jump(0,true);return}
 Object.assign(cam,saved.cam);Object.assign(aim,cam);lift=targetHeight=saved.lift;
 loadArea(true);findPlace(cam.x,cam.z);labels();render(0);canvas.focus({preventScroll:true})
}
function skyViewMenu(g){
 indoorButtons([[vistaEnd(g),finishVista,'回到'+vistaBackLabel()],[g.sight,()=>launchWay(g.key),g.activity]])
}
function schoolMenu(g){
 indoorButtons([
   [g.exit,()=>dawnLeave(g),g.key==='ROOM'?'沿原路下楼':g.side?g.side.direction:'回到'+g.gateName],
   ...(g.key==='CORRIDOR'?[['回自室',()=>dawnVisit('ROOM'),'上楼']]:[]),
   ...schoolStops(g),
   ...(g.key==='ROOM'?[['去训练广场',()=>dawnReturnAt(656,244,PI),'直接前往'],['去学院农场',()=>dawnVisit('GARDEN',schoolWings.GARDEN.land),'直接前往'],['去会客室',()=>dawnVisit('PARLOR',schoolWings.PARLOR.land),'直接前往']]:[])
 ])
}
function schoolWays(g,holder){
 const room=g.key==='ROOM',corridor=g.key==='CORRIDOR';
 const stops=g.vistaOnly?[['home',vistaEnd(g),'返回'+vistaBackLabel(),finishVista],['sight',g.sight,g.activity,()=>launchWay(g.key)]]:[
   ['home',g.exit,room?'从楼梯下去':g.side?'沿来路回到'+g.side.direction:'从'+g.gateName+'出去',()=>schoolWalk(g,true)],
   ['sight',corridor?'回自室':g.sight,corridor?'穿过十字厅，上楼':g.activity,()=>schoolWalk(g,false)]
 ];
 if(corridor)for(const [key,v] of Object.entries(schoolWings))stops.push([key,v.name,v.direction,()=>wingWalk(g,key)]);
 if(g.key==='BATH')stops.push(['change','更衣间','沿原路回到衣柜前',()=>schoolLead(g,[251,0,0,-.05],'更衣间')]);
 if(g.key==='SUPPER')stops.push(['kitchen','厨房','走左手边的侧门',()=>schoolLead(g,[195,-290,0,-.07],'厨房')]);
 if(g.key==='CLINIC')stops.push(['meds','配药间','沿着窄廊往里走',()=>schoolLead(g,homeView.prism,'配药间')]);
 for(let [k,label,desc,fn] of stops){
   const button=element('button');button.type='button';button.dataset.road=k;
   button.innerHTML=roadWalk+'<span><strong>'+label+'</strong><small>'+desc+'</small></span>'+roadArrow;
   button.onclick=()=>{showWays(false);clearKeys();clearFocus();halt();silence();fn()};holder.append(button)
 }
}
function schoolLead(g,view,title,finish){
 const [s,u,yaw,pitch]=view;
 const entrance=!district&&g.threshold;
 const previous=grid.room;
 grid.lock(g);
 let ok=false;
 try{
   const target=g.flat(u,s);
   if(entrance){
     // Walk the real apron, then the centre of the threshold. Do not cut diagonally through a wall.
     const onStairs=g.entry.steps&&cam.z<=g.entry.bottom&&abs(cam.x-g.x)<=g.entry.span-6;
     const step=onStairs?[g.x,cam.z]:g.flat(0,-g.walkOut),door=g.flat(0,10);
     const direct=grid.clear(cam.x,cam.z,...door);
     const prefix=direct?[]:grid.old.clear(cam.x,cam.z,...step)?[step]:grid.old.path(cam.x,cam.z,...step);
     const inside=grid.path(...door,...target);
     if(inside.length&&(direct||prefix.length&&grid.clear(...step,...door))){
        queue=[...prefix,door,...inside];wander=true;targetHeight=37;ok=true
     }
   }else ok=moveTo(...target,true);
 }finally{grid.lock(previous)}
 if(!ok){tell('往过道中间走一步，再试试。');return false}
 heading={key:g.road,title,pathAction:finish?'stairs':'sight',angle:yaw,pitch,trail:g,finish};
 way.dataset.leading='1';sel('walkTo').textContent='去'+title;sel('progress').hidden=false;
 lastLeft=-1;nearRoad=null;signpost.hidden=true;aim.pitch=0;aim.fov=small()?1.26:1.11;
 updateRoad();canvas.focus({preventScroll:true});return true
}
function schoolWalk(g,back){
 if(g.side&&back)return wingWalk(g,g.key);
 if(!back&&(g.side||g.key==='FORGE')){
    const views={GARDEN:[291,0,0,-.19],PARLOR:g.view,DRILL:[219,0,PI,-.121],CRAFT:[127,0,1.22,-.157],FORGE:[135,96,-.52,-.091]};
    return schoolLead(g,views[g.key],g.sight)
 }
 if(g.key==='ROOM'&&back)return schoolLead(g,[14,0,PI,-.08],'学院走廊',()=>schoolStairs(g));
 if(g.key==='CORRIDOR'&&!back)return schoolLead(g,[466,0,0,.06],'自室',()=>schoolStairs(g));
 if(back){
   const dest=g.flat(0,11);
   let ok=moveTo(...dest,true);
   if(!ok){tell('往过道中间走一步，再试试。');return}
   const outside=g.flat(0,-g.walkOut);
   if(grid.clear(...dest,...outside))queue.push(outside);
   heading={key:g.road,title:'训练场',pathAction:'end',angle:PI,trail:g};way.dataset.leading='1';
   sel('walkTo').textContent='回训练场';sel('progress').hidden=false;lastLeft=-1;
   updateRoad();canvas.focus({preventScroll:true});return
 }
 return schoolLead(g,g.key==='ROOM'?[155,0,0,.05]:g.view,g.sight)
}
function schoolStairs(g){
 if(dawnBusy||!active||g!==district)return;
 const up=g.key==='CORRIDOR',next=gates.find(v=>v.key===(up?'ROOM':'CORRIDOR'));
 const [u]=g.local(cam.x,cam.z);
 const forwardView=up?0:PI;
 const facing=moveInput()||cos(cam.yaw-forwardView)>.35?cam.yaw:forwardView;
 // Preserve a held joystick or key through the stair landing. Released controls stay released.
 halt();clearFocus();wander=false;silence();
 dawnShade(()=>{
    if(!active||district!==g)return;
    placeAt(next,up?26:414,clamp(u,-18,18),facing,clamp(cam.pitch,-.21,.22),cam.fov);
    render(0)
 })
}
function schoolBathCue(g){
 const [u,s]=g.local(cam.x,cam.z);
 if(u<395){
   const label=u<89&&s<170?'去更衣间':u<89?'向右去浴池':'沿长廊去浴池';
   const first=u<89&&s<170;
   dawnOffer('bathWalk',label,()=>schoolLead(g,first?[249,0,-1.48,-.035]:g.view,first?'更衣间':'浴池边'),18)
 }else if(springPool.salt&&hypot(u-bathAxis+46,s-135)<54){
   dawnOffer('afterCup','在池边喝茶',()=>{const i=springPool.salt-1,k=lastVisitor||activeParty[0]||88;openSpring(g,k);springRest(i,k)},15)
 }
}

// Both manual and guided walking use the same door plane. The corridor return
// lands one cell inside, keeping the compass direction and any held movement key.
function wingNear(g,u,s,range=48){
 const exit=!!g.side;
 if(!exit&&g.key!=='CORRIDOR')return null;
 const choices=exit?[[g.key,g.side]]:Object.entries(schoolWings);
 for(const [key,link] of choices){
   const [z,x,a]=exit?link.back:link.door;
   const du=u-x,ds=s-z,gap=sin(a)*du-cos(a)*ds,side=cos(a)*du+sin(a)*ds;
   if(gap< -19||gap>range||abs(side)>(exit&&g.openAir?25:27))continue;
   return {key,link,exit,gap,side,a}
 }
 return null
}
function wingCross(g,key,manual=false){
 if(!active||dawnBusy||g!==district)return;
 const link=schoolWings[key],exit=!!g.side;
 const next=gates.find(v=>v.key===(exit?'CORRIDOR':key));
 if(!link||!next)return;
 const [s,u,a,p]=exit?link.returnAt:link.land;
 const yaw=manual?cam.yaw:a,pitch=manual?clamp(cam.pitch,-.25,.23):p;
 halt();clearFocus();silence();wander=false;
 if(!manual)clearKeys();
 dawnShade(()=>{
    if(!active||district!==g)return;
    placeAt(next,s,u,yaw,pitch,cam.fov);
    render(0)
 })
}
function wingAction(g,u,s,dt){
 if(heading||clean())return;
 const gate=wingNear(g,u,s);
 if(!gate)return;
 const {key,link,exit,a,gap,side}=gate;
 if(gap<4.5&&abs(side)<(g.openAir?20:9)&&dt&&dawnAge>.3&&walkLevel>.08){
   wingCross(g,key,true);return
 }
 if(gap<12||cos(cam.yaw-a)>.28){
    const title=exit?'回学院走廊':'去'+link.name;
    dawnOffer('door'+key,title,()=>wingCross(g,key),32)
 }
}
function wingAlignment(g,u,s,dx,dz){
 const gate=wingNear(g,u,s,60);if(!gate)return null;
 const {a,gap,side}=gate,forward=-sin(a)*dx-cos(a)*dz,drift=cos(a)*dx-sin(a)*dz,l=hypot(dx,dz);
 if(gap< -2||forward<.61*l||abs(side+drift*gap/forward)>27)return null;
 const tolerance=g.openAir?16:4.3;
 const slope=drift/forward,dir=Math.sign(side+drift)||1;
 const change=dir*min(slope*dir,max(-1.65,(tolerance-dir*side)/max(5,gap-18)));
 if(abs(slope-change)<.001)return null;
 const k=l/Math.sqrt(1+change*change);
 return [k*(change*cos(a)-sin(a)),-k*(cos(a)+change*sin(a))]
}
function wingWalk(g,key){
 const door=schoolWings[key];
 const [s,u,yaw]=g.side?door.back:door.door;
 return schoolLead(g,[s,u,yaw,-.03],g.side?'学院走廊':door.name,()=>wingCross(g,key))
}
function wingStops(g,go){
 switch(g.key){
  case 'FORGE':return [go('锻造间',g.view,'从正门看进去'),go('炉台',[135,76,-.575,-.073],'炉火与风箱'),go('护甲架',[123,-65,.889,-.07],'靠窗的陈列架')];
  case 'GARDEN':return [go('东西小径',g.view,'通往学院走廊'),go('北菜圃',[291,0,0,-.19],'木栅栏中间的小路'),go('南菜圃',[222,0,Math.PI,-.152],'沿田埂向南走')];
  case 'PARLOR':return [go('红毯长廊',[103.5,54,-PI/2,-.038],'西门与石柱'),go('会客厅',g.view,'长椅和壁画'),go('窗下长椅',[68,392,.048,-.06],'靠北窗坐坐')];
  case 'CRAFT':return [go('生产间',g.view,'从楼梯往里看'),go('工作台',[127,0,1.22,-.157],'左边的两张木桌'),go('材料架',[127,103,-PI/2,-.032],'窗边陈列架')];
  case 'DRILL':return [go('强化训练间',g.view,'两边的同伴'),go('西侧训练区',[199,-15,1.24,-.074],'找优利和雷多'),go('东侧训练区',[201,13,-1.34,-.092],'找苍岚和白小泽')];
 }
 return []
}

// Each place keeps just discoveries and a four-note phrase. Movement, showers,
// footprints and feeding are local to this visit, never timers on the host page.
function wildStops(g){
 const stop=(label,pose,text)=>[label,()=>launchWay(g.key,pose),text];
 switch(g.key){
 case 'MIST':return [
    stop('树洞下',[322,-6,0,.18,1.14],'听一声雨铃'),
    stop('白蝶停下的地方',[746,0,-.185,-.038,1.09],dawnBook.flags.wildRain?'草叶上的蹄印':'等到雨后'),
    stop('水月潭',wildPier,wildReady(dawnBook.flags)?'枫叶要启航了':'月光下的小船')];
 case 'TIDE':return [
    stop('灯塔弯',[263,-94,.36,.012,1.24],'看海鸟掠过'),
    stop('浪花里',[462,3,-.046,-.16,1.18],'浅水中的脚印')];
 case 'BROOK':return [
    stop('野餐布前',[316,-28,.42,-.334,1.17],'树下的两只茶杯'),
    stop('枫桥上',[512,0,-1.244,.112,1.22],'听瀑布'),
    stop('下游的深潭',[784,2,.01,-.23,1.13],'桥那边的锦鲤')];
 }
 return []
}
const wildPier=[891,-3,-.019,.016,1.099];
const wildReady=f=>!!(f.wildDoe&&f.wildKoi&&wildSongOf(f));
function wildMoon(g,state,f,u,s,k){
 const ready=wildReady(f),song=wildSongOf(f);
 const launch=()=>{
   const cast=()=>{
     const [x,z]=g.flat(2,1001);targetHeight=37;speech.hidden=true;
     aim.yaw=cam.yaw+radians(atan2(cam.x-x,cam.z-z),cam.yaw);
     aim.pitch=.008;aim.fov=small()?1.18:1.092;
     const first=!f.wildSail;
     f.wildSail=1;state.voyage=reduced?8.1:0;
     wildPlay(song,state);
     const line='白鹿衔来那片枫叶。你让贝铃响了四声，它就有了帆。';
     if(first)meetRecord('wildSail',line,'风藏在四个音里',k);
     dawnCaption(first?'枫叶展开了。吹起它的风，是你写的四个音。':'水月潭又起风了。',4.6)
   };
   if((abs(s-wildPier[0])>26||abs(u)>33)&&moveTo(...g.flat(wildPier[1],wildPier[0]),true)){
     state.guided={s:wildPier[0],u:wildPier[1],yaw:wildPier[2],pitch:wildPier[3],arrive:cast}
   }else cast()
 };
 const listen=()=>{
   if(ready){
     let title=f.wildSail?'又到了起风的时候':'枫叶没有沉下去';
     let line=f.wildSail?'你刚走到岸边，水里的小船就转了个方向。它记得上次的风。':'一对鹿角轻轻顶了顶你的口袋。\n那枚枫叶书签掉进了水里，自己立了起来。';
     dawnTalk(0,title,line,[[f.wildSail?'再听一遍':'面向月潭放船',launch],['坐一会儿',()=>{targetHeight=23}]]);
     return
   }
   const signs=[],dest=[];
   if(!f.wildDoe){signs.push('鹿角');dest.push(['回到林间',()=>dawnVisit('MIST',f.wildRain?[742,-4,-.21,-.022]:null)])}
   if(!song){signs.push('贝壳');dest.push(['去浅滩拾贝',()=>dawnVisit('TIDE')])}
   if(!f.wildKoi){signs.push('枫叶');dest.push(['去溪边看鱼',()=>dawnVisit('BROOK')])}
   dest.push(['静静听水']);
   dawnTalk(0,'水月潭','潭水把月光折成小船的形状。岸边石头上还刻着'+signs.join('、')+'。\n有人在旁边添了一行小字。「带来一阵风。」',dest)
 };
 if(state.voyage!=null&&state.voyage<5.8)return;
 dawnOffer('wildMoon',ready?(f.wildSail?'再听枫帆':'放下枫帆'):'听听水月潭',listen,11)
}
const wildNotes=[329.63,415.305,493.883],wildKeys=['杏贝','海星','月螺'];
function wildSongOf(f){return typeof f.wildSong==='string'&&/^[012]{4}$/.test(f.wildSong)?f.wildSong:''}
function wildPlay(song,state){
 if(!/^[012]{4}$/.test(song))return;
 state.song=song;state.chord=2.2;state.beat=1;
 playNote(wildNotes[song[0]],.92,0,.067);
 playNote(wildNotes[song[0]]*2,.71,.026,.024)
}
// Shared by the beach and the windowsill bell. Cancelling or changing
// locations never writes a half-finished phrase to the travel journal.
function wildCompose(settle,title='给海写四个音'){
 const play=input=>{
   if(input.length===4)return settle(input);
   const phrase=[...input].map(d=>wildKeys[d]).concat(Array(4-input.length).fill('○')).join('　');
   const buttons=wildKeys.map((name,j)=>[name,()=>{
      playNote(wildNotes[j],.51,0,.041);play(input+j)
   }]);
   buttons.push(['稍后再弹']);
   dawnTalk(0,title,'依次轻触贝壳，喜欢的声音可以多敲几次。\n'+phrase,buttons)
 };
 play('')
}
function wildHead(g,state,view,notice,arrive){
 const [s,u,yaw,pitch]=view;
 const [X,Z]=g.local(cam.x,cam.z);
 if(hypot(X-u,Z-s)<14){
   aim.yaw=cam.yaw+radians(g.heading+yaw,cam.yaw);
   aim.pitch=pitch;arrive?.()
 }else if(moveTo(...g.flat(u,s),true))state.guided={s,u,yaw,pitch,arrive};
 else if(launchWay(g.key,view))arrive?.();
 if(notice)dawnCaption(notice,3.7)
}
function wildRecord(key,title,text,gift,note,who){
 dawnGift(key,gift,note,who);
 meetRecord(key,text,title,who)
}
// The shell's level and mute controls also govern the little transient sounds.
// Reuse a quarter-second of noise and shape it differently for each splash.
let wildNoise;
function wildSplash(strength=.5,droplet=false){
 if(!localEffectGain())return;
 try{
   const audio=notesContext||new (window.AudioContext||window.webkitAudioContext)();
   notesContext=audio;
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   if(!wildNoise){
     wildNoise=audio.createBuffer(1,Math.ceil(audio.sampleRate*.29),audio.sampleRate);
     const channel=wildNoise.getChannelData(0);
     let seed=51641;
     for(let j=0;j<channel.length;j++){seed=seed*16807%2147483647;channel[j]=seed/1073741824-1}
   }
   const now=audio.currentTime+.009,duration=droplet?.18:.24;
   const wave=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
   wave.buffer=wildNoise;
   filter.type='bandpass';
   filter.frequency.setValueAtTime((droplet?1950:1120)+164*Math.sin(tick*3.97),now);
   filter.frequency.exponentialRampToValueAtTime(droplet?810:330,now+duration);
   filter.Q.value=droplet?1.73:.61;
   gain.gain.setValueAtTime(.0001,now);
   gain.gain.linearRampToValueAtTime(.104*strength,now+.024);
   gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
   wave.connect(filter);filter.connect(gain);gain.connect(chimesOut());
   wave.onended=()=>{wave.disconnect();filter.disconnect();gain.disconnect()};
   wave.start(now);wave.stop(now+duration+.01)
 }catch{}
}
function wildFrame(m,g,u,s,dt){
 const state=m.wild;if(!state)return;
 const cast=activeParty.join(',');
 if(state.trip!==dawnArrive||state.cast!==cast){
   state.trip=dawnArrive;state.cast=cast;state.guided=null;state.voyage=null;state.beat=0;state.waterStep=false;
   state.grain=state.shower=state.echo=state.chord=state.wish=0;
   state.pendingShell=false;state.pondPause=false;state.rained=wet;state.flushWake?.();
 }
 if(state.waterStep){state.waterStep=false;wildSplash(.63)}
 if(state.guided){
   if(queue.length)return;
   const {s:z,u:x,yaw,pitch,arrive}=state.guided;state.guided=null;
   if(!moveInput()&&hypot(u-x,s-z)<3){
     aim.yaw=cam.yaw+radians(g.heading+yaw,cam.yaw);aim.pitch=pitch;arrive?.()
   }
 }
 state.chord=max(0,(state.chord||0)-dt);
 if(state.voyage!=null){
   state.voyage+=dt;
   if(state.voyage>8.1||s<620)state.voyage=null
 }
 if(state.chord>0&&state.beat>0&&state.beat<4&&2.2-state.chord>=state.beat*.334){
   const hz=wildNotes[state.song[state.beat++]];
   playNote(hz,.92,0,.067);playNote(hz*2,.71,.026,.024)
 }
 state.echo=max(0,(state.echo||0)-dt);
 state.wish=max(0,(state.wish||0)-dt);
 const f=dawnBook.flags,k=activeParty[0]||0;
 if(g.key==='MIST')wildForest(g,state,f,u,s,k,dt);
 if(g.key==='TIDE')wildCove(g,state,f,u,s,k,dt);
 if(g.key==='BROOK')wildLunch(g,state,f,u,s,k,dt)
}
function wildForest(g,state,f,u,s,k,dt){
 const glade=[747,-4,-.256,-.003],bell=[319,0,.01,.198];
 const find=()=>wildHead(g,state,glade,'白蝶飞过树洞，在前面慢了下来。');
 const after=()=>{
   state.shower=0;state.rained=false;
   if(!f.wildRain){f.wildRain=1;dawnSave()}
   playNote(587.33,.86,0,.054);playNote(880,1.29,.23,.042);
   dawnCaption('雨停了。白蝶在往树洞深处飞。',4.6)
 };
 const shower=()=>{
   state.shower=reduced?1.33:4.6;state.echo=1.36;state.rained=true;
   [880,659.25,493.88,329.63].forEach((a,i)=>playNote(a,.92,i*.26,.061));
   dawnCaption('铃声从最高的树叶上落了下来。',3.75)
 };
 if(wet){state.rained=true;state.shower=0}
 if(state.shower>0){
   const beat=Math.floor(state.shower*4.3);
   state.shower=max(0,state.shower-dt);
   if(beat!==Math.floor(state.shower*4.3))wildSplash(.22+.28*abs(cos(beat*3.73)),true);
   if(!state.shower)after();
   else{
     if(s>68)dawnOffer('wildCatch','接住最后一滴雨',after,11);
     return
   }
 }else if(state.rained&&!wet&&rain<.19)after();
 if(s<=68)return;
 const ring=()=>{
   const lines=wet?'雨滴挂满了树洞。再轻轻敲一下铃，听最后一滴雨落到哪儿。':
    f.wildRain?'白蝶认得铃声。树洞另一头，草地上有两行小小的蹄印。':'雨铃底下刻着一只白蝶。\n它的翅膀要沾过水，才认得回家的路。';
   const choices=[[wet?'摇铃停雨':'摇落小雨',()=>{if(wet){toggleRain();state.echo=1.14;after()}else shower()}]];
   if(f.wildRain)choices[wet?'push':'unshift'](['跟上白蝶',find]);
   choices.push(['静静听一会儿']);
   dawnTalk(0,'藏在树里的雨',lines,choices)
 };
 const leaveDeer=act=>{
   let first=!f.wildDoe;
   f.wildDoe=act;state.wish=4.19;state.echo=1.07;
   const line=act===1?'白鹿把鼻尖贴在你手心。那只白蝶钻进了你的袖口。':'你退了一小步。白鹿也迈了一小步，正好填上了你们之间的空隙。';
   if(first)wildRecord('wildFawn','白蝶落在指尖',line,'白蝶翅印','衣袖上留下了一枚银白的翅印。换个角度看，能认出一对小鹿角。',k);
   else dawnSave();
   [523.25,659.25,783.99].forEach((n,i)=>playNote(n,1.08,i*.31,.061));
   if(first&&wildReady(f)&&!f.wildSail)dawnCaption('鹿角指向身后的水月潭。贝铃和枫叶同时亮了。',5.1);
   else dawnCaption(line,4.82)
 };
 const deer=()=>{
   const song=wildSongOf(f),side=!!f.wildDoe,buttons=[];
   let words=!side?'白鹿的耳朵转向你。它身后，道路的尽头也还是森林。':
     f.wildDoe===1?'你刚把手抬起来，它已经低下了头。':'这回它先往你这边迈了一步，然后等你。';
   if(side&&wildReady(f)){
     words+='\n它朝林子尽头的水月潭走了两步。';
     buttons.push(['去水月潭',()=>wildHead(g,state,wildPier,'白鹿在前面等你。')])
   }
   if(side&&song){
     words+='\n口袋里的贝壳互相碰了碰。它竖起耳朵。';
     buttons.push(['让白鹿听海',()=>{
       f.wildEncore=1;state.wish=5.19;wildPlay(song,state);
       let text='你给贝铃编的四个音，一颗一颗亮在了它的鹿角上。';
       meetRecord('wildEncore',text,'听见海的白鹿',k);dawnCaption(text,4.72)
     }])
   }
   buttons.push(['摊开手心',()=>leaveDeer(1)],['退一小步',()=>leaveDeer(2)]);
   if(side&&k===68)words+='\n岚崖也蹲了下来。这次他忍住了，没学鹿叫。';
   dawnTalk(0,'林深见鹿',words,buttons)
 };
 if(s>=881)return wildMoon(g,state,f,u,s,k);
 if(s<526&&!f.wildRain||wet&&s<540)dawnOffer('wildRain',wet?'摇铃停雨':'借一场小雨',ring);
 else if(!f.wildRain)dawnOffer('wildTrack','辨认蹄印',()=>{
   dawnTalk(0,'草丛里','蹄印太浅了。白蝶停在一枚刻痕旁，树洞上方的铃铛晃了晃。',[
     ['去摇雨铃',()=>wildHead(g,state,bell,'回去听听铃声。')],['再看看']])
 });
 else if(s<621)dawnOffer('wildFlutter',s<482?'听铃 · 跟上白蝶':'跟上白蝶',s<482?ring:find);
 else if(hypot(u-32,s-843)<152){
   if(state.wish<=0)dawnOffer('wildDeer',f.wildDoe?'向白鹿打招呼':'靠近白鹿',deer,12)
 }else dawnOffer('wildGo','跟上白蝶',find)
}
function wildCove(g,state,f,u,s,k,dt){
 state.stillWater=!playing||reduced;
 if(s<=68){state.pendingShell=false;return}
 const shells=state.shells,bits=(Number(f.wildShells)||0)&7,song=wildSongOf(f);
 const needed=[0,1,2].filter(j=>!(bits&(1<<j)));
 const place=[[211,6,-.19,-.24],[298,-97,.42,-.25],[343,62,-.31,-.232]];
 const words=['杏色的扇贝张开了。耳朵贴上去，能听到一声低低的「咚」。','灯塔下面，这颗星星没有滚回海里。用指尖碰一碰，会响。','月光螺的尖尖朝着天。它一露出水面，海鸟就跟着叫了一声。'];
 const clues=['干沙上那点金色的光。','灯塔方向，有一颗星星落在沙滩上。','帆船这一侧的潮水里，有一小点蓝光。'];
 const seek=j=>wildHead(g,state,place[j],clues[j]);
 const settle=phrase=>{
   const first=!song;
   f.wildSong=phrase;f.wildShells=7;
   const tune=[...phrase].map(d=>wildKeys[d]).join(' · ');
   if(first)wildRecord('wildChime','贝壳里的四个音','给三枚贝壳编了一小段曲子。浪声停了，贝壳还在唱。','潮音贝铃','三枚贝壳穿在同一根红线上。去雾雨之森，带给白鹿听一听。',k);
   else dawnSave();
   wildPlay(phrase,state);dawnCaption(wildReady(f)&&!f.wildSail?'贝铃轻轻颤动。回雾雨之森尽头的水月潭看看。':tune+'。贝铃记住了。',4.11)
 };
 const sunset=()=>{
   dawnMorning=false;lightStage=1;
   if(wet)toggleRain();else{sync();labels()}
   const viewpoint=[215,-14,.007,.026];
   wildHead(g,state,viewpoint,'浪花够不到这里。往旁边挪一点，还能再坐一个人。',()=>{targetHeight=23})
 };
 const jam=()=>{
   let hint=song?[88,97].every(together)?'柯鲁哼了前两声，戮路库把后两声拖得好长。':'海还是一下一下地拍，贝铃记得你上次敲的四个音。':'杏色扇贝的低音，海星贝的中音，月光螺的高音。把它们串成一只风铃吧。';
   const options=[['敲四个音',()=>wildCompose(settle)],[song?'听上次那一段':'听潮水编一段',()=>song?wildPlay(song,state):settle(['0102','0210','2101'][lightStage]||'0121')]];
   if(!song||lightStage!==1||wet)options.push(['坐看日落',sunset]);
   if(song&&wildReady(f))options.push(['带枫叶去水月潭',()=>dawnVisit('MIST',wildPier)]);
   else if(song)options.push(['循声去见白鹿',()=>dawnVisit('MIST',f.wildDoe?[748,-4,-.24,-.026]:null)]);
   dawnTalk(0,'一串贝铃',hint,options)
 };
 const gather=j=>{
   state.pendingShell=false;
   if(f.wildShells&(1<<j))return;
   f.wildShells=(bits|1<<j);dawnSave();playNote(wildNotes[j],1.12);
   const next=needed.find(i=>i!==j);
   const choices=next==null?[['串成贝铃',jam],['等一等']]:[['去找下一枚',()=>seek(next)],['自己走走']];
   dawnTalk(0,shells[j][2]+'　'+(4-needed.length)+' / 3',words[j]+(next==null?'\n三枚贝壳刚好能穿成一串。':'\n'+clues[next]),choices)
 };
 if(!needed.length){
   if(!(state.chord>0))dawnOffer('wildTune',song?'摇响贝铃':'串成贝铃',jam);
   return
 }
 const distance=j=>hypot(u-shells[j][0],s-shells[j][1]);
 let j=needed.reduce((a,b)=>distance(a)<distance(b)?a:b);
 const hiding=j===2&&state.tide>.14&&!state.stillWater;
 if(state.pendingShell){
   if(distance(2)>119||j!==2){state.pendingShell=false}
   else if(!hiding){gather(2);return}
   else{
     dawnOffer('wildCancel','不等了，继续走',()=>{state.pendingShell=false;dawnCaption('')});
     return
   }
 }
 if(distance(j)<116){
   if(hiding)dawnOffer('wildWait','等月光螺露头',()=>{
     state.pendingShell=true;
     dawnCaption('等浪退一点，听它出声。',4.95)
   });
   else dawnOffer('wildShell','拾起'+shells[j][2],()=>gather(j),11)
 }else dawnOffer('wildTide','循光找贝壳',()=>seek(j))
}
function wildLunch(g,state,f,u,s,k,dt){
 if(s<=68)return;
 const seat=[308,-32,.425,-.289],pond=[783,0,-.008,-.234];
 const toward=()=>wildHead(g,state,pond,'过了枫桥，沿着瀑布声走。');
 const seatView=()=>wildHead(g,state,seat,'毯子上留着两个软垫。',()=>{targetHeight=23});
 const invite=()=>{
   const before=f.wildLunch,lines={
     42:'你先看看篮子里有几颗苹果。少了一颗？那是你的。另一颗也是。',
     68:'我来倒茶。你猜，水声响的时候，杯子里的茶会不会也跟着动？',
     85:'我把饭团捏成了两个月亮。你挑圆的那个，我来吃另一个。',
     88:'蜜莓一定要留着最后再吃。这样回去的路上，手指也会是甜的。',
     97:'俺带了两只杯子。那只大的给你，俺跑一趟添水很快的。',
     92:'休息的时候也有一条规矩。谁先把茶喝完，谁给另一个人添上。',
     202:'水刚开，第一泡给溪涧闻闻。第二泡你来尝。'
   };
   let word=k?lines[k]||'我带了'+fav(k)+'。你先坐，看看天上有没有云飘进杯子里。':'野餐篮里放着一张便笺。\n「茶包夹在杯子里，果子留两颗在路上吃。」';
   if(before)word=before===1?'上回茶杯里那片红叶，今天落在了坐垫上。':'小碟子里又多了两颗果子。有人记得你上回挑的口味。';
   const picnic=kind=>{
     const title=kind===1?'溪畔的热茶':'树下的果子';
     const text=kind===1?'热茶还没凉，杯子里已经装满了枫叶。':'把最大的一颗果子分成两半。留给明天的那半更甜。';
     f.wildLunch=kind;meetRecord('wildLunch',text,title,k);
     playNote(kind===1?392:440,.83);playNote(kind===1?523.25:659.25,.91,.15);
     dawnTalk(0,title,text+'\n桥的那头，三尾锦鲤正在水面上等着捡碎屑。',[
       ['坐在垫子旁',seatView],['过桥看锦鲤',toward],[wet?'等雨停':'听会儿雨',()=>{
         toggleRain();dawnCaption(wet?'雨点叩在空杯里。':'树叶还在轻轻滴水。',4.01)
       }]])
   };
   dawnTalk(k,k?displayName(firstPal()):'树下的野餐篮',word,[
     [before?'添茶':'沏一壶热茶',()=>picnic(1)],['分两颗果子',()=>picnic(2)],...(before?[['去看锦鲤',toward]]:[])])
 };
 const feed=()=>{
   state.grain=8;state.pondPause=true;playNote(392,.53,0,.039);
   dawnCaption('碎屑落进水里。等一等，有尾巴动了。',3.29)
 };
 const catchLeaf=()=>{
   const first=!f.wildKoi;
   f.wildKoi=1;
   const text=wet?'雨落进深潭。锦鲤跃过一片红枫，谁的袖口先湿了？':'三尾锦鲤一齐摆尾，水珠把一片枫叶托上了岸。';
   if(first)wildRecord('wildLeaf','顺流而来的枫叶',text,'一枚枫叶书签','三道细细的金纹，像三尾游进书页的锦鲤。',k);
   else dawnSave();
   playNote(784,.91);playNote(988,.97,.19);
   const extra=wildReady(f)&&!f.wildSail;
   const choices=[['再喂一次',feed],['回到野餐席',seatView],['听会儿水声']];
   if(extra)choices.unshift(['去水月潭',()=>dawnVisit('MIST',wildPier)]);
   const end=extra?'叶脉轻轻发亮。雾雨之森尽头，水月潭传来熟悉的四个音。':first?'把它压进书里，带回自室。':'你又把它放回水里，让它顺流而下。';
   dawnTalk(0,'顺流而来的枫叶',text+'\n'+end,choices)
 };
 if(s<453){
   dawnOffer('wildLunch',f.wildLunch?'野餐篮里':'溪边野餐',invite);
 }else if(s<699)dawnOffer('wildBridge','过桥看锦鲤',toward);
 else if(s<730||abs(u)>63){
   dawnOffer('wildWalkBank','到溪水边',toward)
 }else if(state.pondPause&&state.grain<3.24){
   dawnOffer('wildLeaf','接住红枫',()=>{state.pondPause=false;catchLeaf()},12)
 }else if(!state.pondPause){
   dawnOffer('wildFish',f.wildKoi?'再喂一次锦鲤':'撒点碎屑',feed)
 }
}

// Only the walk's own state crosses this file boundary. Never enumerate storage.
// A local JSON file can bring memories to another browser without an account.
 const satchelTag='starlit.walk.1',satchelInput=sel('dawnImport');
 function satchelData(){
   if(!invitation)pinTrail(performance.now(),true);
   return {format:satchelTag,at:Date.now(),journey:dawnBook,position:visited(),
     party:getParty(),stamps:record,letters:readPost(),photos:wallPhotos(),fireworks:collectSkies(),levels:dialValues()}
 }
 function satchelText(d){
   return d.journey.history.length+' 段手记 · '+d.photos.length+' 张照片 · '+d.letters.length+' 封信\n'+Object.keys(d.journey.gifts).length+' 件纪念物 · '+d.fireworks.length+' 场烟花'
 }
 function dawnBackup(){
   const data=satchelData();
   dawnTalk(0,'随身行囊',satchelText(data)+'\n存成一个本地文件，换设备也能带走这些回忆。',[
     ['导出备份',()=>saveSatchel(data)],['从文件带回来',()=>{satchelInput.value='';satchelInput.click()}],['返回',()=>meetShow(meetTab)]])
 }
 function saveSatchel(data){
   try{
     const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'})),a=document.createElement('a');
     const t=new Date(),day=[t.getFullYear(),t.getMonth()+1,t.getDate()].map(i=>String(i).padStart(2,'0')).join('-');
     a.href=url;a.download='星灯同行·我的行囊-'+day+'.json';document.body.append(a);a.click();a.remove();
     setTimeout(()=>URL.revokeObjectURL(url),60000);dawnCaption('已打包。换设备时，从「备份与恢复」选取这个文件。',5.3)
   }catch{dawnTalk(0,'没能保存文件','浏览器没有成功导出，存档还在当前设备上。',[['返回',dawnBackup]])}
 }
 function satchelRead(data){
   const valid=(v)=>{if(!v)throw new Error('bad satchel')};
   const obj=o=>o&&typeof o==='object'&&!Array.isArray(o),text=(v,n=200)=>typeof v==='string'&&v.length<=n;
   const date=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000,place=v=>text(v,18)&&Object.hasOwn(stepNames,v);
   const list=(o,n)=>Array.isArray(o)&&o.length<=n,team=a=>list(a,2)&&a.every(k=>travelers.has(k)),person=k=>k===0||travelers.has(k);
   const token=k=>text(k,50)&&/^[a-zA-Z][a-zA-Z0-9._-]*$/.test(k)&&!Object.hasOwn(Object.prototype,k);
   valid(obj(data)&&data.format===satchelTag&&date(data.at)&&obj(data.journey)&&data.journey.version===1);
   const j=data.journey;
   valid(obj(j.gifts)&&Object.keys(j.gifts).length<=180&&obj(j.flags)&&list(j.history,96)&&team(data.party));
   const allowedFlags={tree:3,orchard:2,homeBell:1,homeBoat:2,homePrism:4,homeChoice:3,wildRain:1,wildDoe:3,wildSail:2,wildEncore:1,wildShells:7,wildLunch:3,wildKoi:1,spaCup:5,lateMeal:2};
   for(const [k,v]of Object.entries(j.flags)){
      if(k==='frostTrace')valid(frostValid(v));
      else if(k==='wildSong')valid(typeof v==='string'&&/^[012]{4}$/.test(v));
      else if(/^budPhoto\d+$/.test(k))valid(travelers.has(+k.slice(8))&&date(v));
      else if(/^spa[0-4]$/.test(k))valid(travelers.has(v));
      else valid((Object.hasOwn(allowedFlags,k))&&(typeof v==='boolean'||Number.isInteger(v)&&v>=0&&v<=(allowedFlags[k]??500)))
   }
   for(const [k,v]of Object.entries(j.gifts))valid(token(k)&&obj(v)&&text(v.name,54)&&text(v.note)&&date(v.when)&&place(v.place)&&person(v.who));
   for(const v of j.history)valid(obj(v)&&token(v.key)&&text(v.note,256)&&text(v.choice,66)&&date(v.when)&&person(v.who)&&place(v.area));
   valid(obj(data.stamps)&&list(data.letters,237)&&list(data.fireworks,36)&&list(data.photos,10));
   for(const [k,v]of Object.entries(data.stamps))valid(Object.hasOwn(laneMemory,k)&&obj(v)&&date(v.date)&&team(v.pals)&&text(v.note,48));
   valid(data.letters.every(v=>properNote(v)&&date(v.when)));
   valid(data.fireworks.every(v=>obj(v)&&date(v.time)&&team(v.team)&&text(v.shape,704)&&unpackDrawing(v.shape)));
   valid(data.photos.every(v=>obj(v)&&date(v.stamp)&&text(v.id,63)&&text(v.name,150)&&text(v.caption,400)&&text(v.area,70)&&team(v.pals)&&text(v.src,45000)&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*?$/.test(v.src)));
   valid(list(data.levels,2)&&data.levels.length===2&&data.levels.every(v=>Number.isFinite(v)&&v>=0&&v<=100));
   const pos=data.position;
   if(pos){
     valid(obj(pos)&&text(pos.id,12)&&Object.hasOwn(ui.names,pos.id)&&team(pos.pals)&&date(pos.when)&&obj(pos.world));
     valid(list(pos.eye,8)&&pos.eye.length===8&&pos.eye.every(v=>Number.isFinite(v)&&abs(v)<6000));
     if(pos.viewFrom!=null)valid(text(pos.viewFrom,140)&&/^[A-Z]+,[0-9.,-]+$/.test(pos.viewFrom));
     valid(pos.area===''||place(pos.area)&&WALKWAYS[pos.area]?.ends?.some(e=>e[0]===pos.id));
     valid([0,1,2].includes(pos.time)&&[0,1].includes(pos.sky)&&(!pos.meet||Object.hasOwn(meetTable,pos.meet)));
     for(const [k,v]of Object.entries(pos.world))valid(persistedKeys.includes(k)&&(Number.isFinite(v)||text(v,4000)))
   }
   return data
 }
 function satchelMerge(saved,other){
   function unique(a,b,key,maxItems){
     const seen=new Set();
     return [...a,...b].filter(v=>{const t=key(v);if(seen.has(t))return false;seen.add(t);return true}).slice(0,maxItems)
   }
   const x=saved.journey,y=other.journey;
   const flags={...y.flags,...x.flags};
   for(const k of ['tree','homePrism'])if(y.flags[k]!=null||x.flags[k]!=null)flags[k]=max(x.flags[k]||0,y.flags[k]||0);
   if(y.flags.wildShells!=null||x.flags.wildShells!=null)flags.wildShells=(x.flags.wildShells||0)|(y.flags.wildShells||0);
   const gifts={...y.gifts,...x.gifts};
   const brews=[0,1,2,3,4].filter(i=>flags['spa'+i]);
   if(brews.length)flags.spaCup=brews.length;
   if(brews.length===5&&!gifts.tealight)gifts.tealight={name:'五色走马灯',note:'五杯茶，五扇有颜色的小窗。坐在灯下，喝过的茶又香了一遍。',when:Date.now(),who:flags.spa4,place:'BATH'};
   return {journey:{version:1,flags,gifts,history:unique(x.history,y.history,v=>v.key+'/'+v.choice,96).sort((a,b)=>b.when-a.when)},
    stamps:{...other.stamps,...saved.stamps},
    letters:unique(saved.letters,other.letters,v=>v.who+'/'+v.ask,237).sort((a,b)=>b.when-a.when),
    photos:unique(saved.photos,other.photos,v=>v.id,10).sort((a,b)=>b.stamp-a.stamp),
    fireworks:unique(saved.fireworks,other.fireworks,v=>v.team.join('-')+'/'+v.shape,36).sort((a,b)=>b.time-a.time)}
 }
 function satchelApply(data,travel){
   const merged=satchelMerge(satchelData(),data),old=[];
   const items=[[dawnKey,merged.journey],[paperKey,merged.letters],[recordKey,merged.stamps],[photoKey,merged.photos],[sparkHead,merged.fireworks]];
   if(travel&&data.position)items.push([stepKey,data.position],[profileKey,data.position.pals],[mixPref,data.levels]);
   try{
     for(const [key,v]of items){
       const before=localStorage.getItem(key);
       localStorage.setItem(key,JSON.stringify(v));old.push([key,before])
     }
   }catch{
     for(const [key,v]of old.reverse())try{if(v==null)localStorage.removeItem(key);else localStorage.setItem(key,v)}catch{}
     dawnTalk(0,'行囊没能放下','存储空间不足或当前窗口没有写入权限。原来的回忆已经保留。',[['回到行囊',dawnBackup]]);return
   }
   dawnBook=merged.journey;postbox=merged.letters;record=merged.stamps;wallChanged();markPost();refreshDock();
   if(travel&&data.position){resumeSatchel(data.position,data.levels);return}
   if(invitation)openingChoices();
   dawnTalk(0,'回忆已经带回来了',satchelText(merged),[['翻开手记',()=>meetShow('notes')],['回自室',()=>dawnVisit('ROOM')]])
 }
 function resumeSatchel(s,dials=dialValues()){
   if(rejoining)return;
   rejoining=true;
   const eye=s.eye.slice(),gate=academyEntry[s.area];
   // Academy 412/413 saved global coordinates against a common z=206.
   // Carry the same room-local position across the new landings.
   if(gate&&s.campusVersion===2)eye[1]+=gate.z-206;
   const qs=new URLSearchParams({eye:'1',pals:filterParty(s.pals).join(','),footmark:eye.join(','),time:String(clamp(+s.time||0,0,2)),music:+sound(),sky:s.sky?1:0});
   qs.set('mix',dials.join('-'));if(hosted)qs.set('shell','1');if(s.area)qs.set('trail',s.area);
   // Old room coordinates can be legal in an entirely different part of the new plan.
   if(s.area&&![2,3].includes(s.campusVersion)&&(WALKWAYS[s.area]?.campus||WALKWAYS[s.area]?.vistaOnly))qs.set('campus','legacy');
   if(WALKWAYS[s.area]?.vistaOnly&&typeof s.viewFrom==='string'&&s.viewFrom.length<=140)qs.set('viewFrom',s.viewFrom);
   if(s.morning)qs.set('morning','1');if(s.meet&&Object.hasOwn(meetTable,s.meet))qs.set('meet',s.meet);
   for(const k of persistedKeys)if(s.world?.[k]!=null&&String(s.world[k]).length<4000)qs.set(k,s.world[k]);
   const dest=new URL(ui.names[s.id].file,location.href);dest.hash=qs.toString();
   playNote(440,.47);playNote(659,.52,.105);
   ui.find('pass').firstElementChild.textContent='回到'+stepNames[s.area||s.id];
   ui.find('pass').hidden=false;ui.find('pass').classList.add('go');
   setTimeout(()=>followLocal(dest),reduced?42:328)
 }
 satchelInput.onchange=async()=>{
   const file=satchelInput.files?.[0];if(!file)return;
   try{
    if(file.size>1800000)throw Error('file size');
    const data=satchelRead(JSON.parse(await file.text(),(key,v)=>{
      if(['__proto__','prototype','constructor'].includes(key))throw new Error('invalid key');return v
    }));
    const options=[['只并入收藏',()=>satchelApply(data,false)]];
    const area=data.position&&(data.position.area||data.position.id);
    if(area)options.push(['并入并回到'+stepNames[area],()=>satchelApply(data,true)]);
    options.push(['取消',dawnBackup]);
    dawnTalk(0,'带回这份行囊？',satchelText(data)+'\n相同条目保留本机版本。照片墙最多放 10 张，烟花册最多收 36 场。',options)
   }catch{dawnTalk(0,'没有认出这个文件','请选取从「星灯同行」导出的行囊 JSON 文件。', [['重新选择',dawnBackup],['关上']])}
 }


// Short acoustic cues share the volume and pause behaviour of the walk.
 function dawnSound(type,late=0){
   if(!localEffectGain())return;
   try{
     const a=notesContext=notesContext||new (window.AudioContext||window.webkitAudioContext)();
     a.resume().catch(()=>{});
     const start=a.currentTime+late;
     const envelope=(amp,duration,delay=0,on=.015)=>{
       const v=a.createGain(),t=start+delay;
       v.gain.setValueAtTime(.00001,t);v.gain.exponentialRampToValueAtTime(amp,t+on);
       v.gain.exponentialRampToValueAtTime(.00001,t+duration);
       v.connect(chimesOut());return [v,t]
     };
     function tone(amp,from,to,duration,delay,kind='sine',lp=0){
       const [gain,t]=envelope(amp,duration,delay),o=a.createOscillator();
       o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+.56*duration);
       o.type=kind;
       let node=o;if(lp){const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);node=f}
       node.connect(gain);o.start(t);o.stop(t+duration+.012);
       o.onended=()=>{o.disconnect();node.disconnect();gain.disconnect()}
     }
     function hiss(peak,duration,delay,freq,low,attack=.017){
       const [gain,t]=envelope(peak,duration,delay,attack),o=a.createBufferSource();
       const b=a.createBuffer(1,Math.floor(a.sampleRate*duration),a.sampleRate),arr=b.getChannelData(0);
       let last=0;
       for(let i=0;i<arr.length;i++){let s=(Math.random()-.5)*2;if(low)s=last=.93*last+.38*s;arr[i]=s}
       const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=freq;f.Q.value=.65;
       o.buffer=b;o.connect(f);f.connect(gain);o.start(t);o.onended=()=>{o.disconnect();f.disconnect();gain.disconnect()}
     }
     if(type==='frog'||type==='mimic'){
       const natural=type==='frog';
       for(let i=0;i<5;i++){
        const hz=(natural?196:235)*(1-.054*i),d=i*(natural?.047:.052);
        tone(.069*(1-i*.09),hz*1.62,hz,.132,d,'triangle',1150);
        tone(.024,hz*2.5,hz*1.25,.098,d,'sawtooth',950)
       }
       if(!natural)tone(.035,335,274,.21,.26)
     }else if(type==='knock'){
       tone(.157,321,173,.155,0);tone(.06,626,482,.11,.003);hiss(.06,.093,0,2200,false)
     }else if(type==='thunder'){
       hiss(.46,3.2,0,178,true,.33);hiss(.25,2.85,.58,119,true,.28);
       hiss(.089,1.89,.38,260,true,.065);tone(.042,91,41,2.6,.23,'sine')
     }else if(type==='rainleaf'){
       for(let i=0;i<4;i++)tone(.043,1046/(1+i*.19),1680/(1+i*.18),.24,.30*i+.08*i*i)
     }else if(type==='pour'){
       hiss(.073,.83,0,1380,false,.19);
       for(let j=0;j<8;j++)tone(.016,490+j*41,819+j*58,.17,j*.091)
     }else if(type==='clink'){
       tone(.072,1252,1252,.49,0);tone(.038,1764,1758,.37,.014);tone(.022,2574,2578,.25,.024)
     }else if(type==='tread')hiss(.032,.15,0,1250,false,.023)
   }catch{}
 }
 function dawnFog(v){
   dawnQuiet=1-.84*clamp(v);
   sel('dawnHush').style.opacity=reduced?'0':String(.93*clamp(v))
 }


 const sound=()=>hall?audioOn:band.on;
 const paused=()=>!!pageKey||ui.busy()||(story&&tales.busy)||farm&&inRoom()||hall&&!!visiting;
 const boat=()=>lake&&lakeWorld.boat.active;
 const upstairs=()=>inn&&loft.on;
 const cover=(v)=>{root.querySelector('.trim').inert=v;button.inert=v;ui.find('map').inert=v;el.classList.toggle('bare',v);zone.classList.toggle('bare',v);document.body.classList.toggle('no-print',v);if(v){showWays(false);menu.hidden=learn.hidden=whose.hidden=true;how.classList.add('hide');if(story)tales.hidePop()}};
 const clean=()=>el.classList.contains('bare');
 const moveInput=()=>keys.size||contacts.size||joystick[0]!==0||joystick[1]!==0;
 function notice(){
  quiet=performance.now();el.classList.remove('faint');zone.classList.remove('faint');
  if(performance.now()>helpTime)how.classList.add('hide')
 }
 function silence(){
  helpTime=0;how.classList.add('hide');sel('cue').hidden=true;clearTimeout(timer);whose.hidden=true
 }
 function tell(text,ms=2060){
  if(!active)return;
  if(scenic)return whisper(text,ms);
  silence();if(story)tales.hidePop();let b=sel('cue');b.textContent=text;b.hidden=!text;
  clearTimeout(timer);if(text)timer=setTimeout(()=>b.hidden=true,ms)
 }
 const icons={
 day:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
 evening:'M2 17h20M5 21h14M6 14a6 6 0 0 1 12 0M12 2v2M5 6l2 2m10 0 2-2',
 night:'M20 15A9 9 0 0 1 9 4a9 9 0 0 0 11 11Zm-2-12v6m3-3h-6',
 rain:'M5 15a4.5 4.5 0 0 1 .4-9A6 6 0 0 1 16.6 7a4 4 0 0 1 1.5 8M9 13l-1.4 3.4m7-3.4-1.4 3.4M11.3 18l-1.5 3.5',
 music:'M10 17V5l10-2v12M10 8l10-2M10 17a3.5 2.75 0 1 1-7 0 3.5 2.75 0 0 1 7 0ZM20 15a3.5 2.75 0 1 1-7 0 3.5 2.75 0 0 1 7 0Z',
 mute:'M11 7V5l9-2v9M10 17a3.5 2.75 0 1 1-7 0 3.5 2.75 0 0 1 7 0ZM10 17v-5M3 3l18 18',
 levels:'M4 7h6m4 0h6M4 17h2m4 0h10M14 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
 };
 function icon(key,ico,label,on){
   let b=sel(key);
   if(b.dataset.kind!==ico){b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[ico]+'"/></svg>';b.dataset.kind=ico}
   b.title=label;b.setAttribute('aria-label',label);if(on!=null)b.setAttribute('aria-pressed',''+on)
 }
 const quickTray=sel('moreShelf'),quickToggle=sel('fastMore');
 const isQuickOpen=()=>quickToggle.getAttribute('aria-expanded')==='true';
 function quickMenu(open=false){
   quickToggle.setAttribute('aria-expanded',String(open));
   if(open){notice();learn.hidden=menu.hidden=true;showWays(false)}
 }
 btnClick('fastMore',()=>quickMenu(!isQuickOpen()));
 quickTray.addEventListener('click',e=>{if(e.target.closest('button'))quickMenu()},true);
 document.addEventListener('pointerdown',e=>{if(isQuickOpen()&&!e.composedPath().includes(sel('optics')))quickMenu()},true);
 addEventListener('resize',()=>quickMenu(),{passive:true});
 function labels(){
   if(!loaded)return;
   let day=inn&&!district?2:worldHour(),aboard=boat();
   sel('title').textContent=district?.title||ui.name;sel('hour').textContent=wet?(day===2?'雨夜':'小雨'):[morningLight()?'清晨':'午后','黄昏','月夜'][day];
   sel('place').textContent=aboard?'泛舟':auto?'慢游':'漫步';
   updateHere();
   for(let [i,k]of [...menu.children].entries())k.setAttribute('aria-current',String(i===current));
   sel('here').setAttribute('aria-expanded',String(!menu.hidden));
   sel('cruise').setAttribute('aria-pressed',''+auto);sel('cruise').lastElementChild.textContent=auto?'停步':'慢游';sel('cruise').hidden=aboard;
   sel('stairs').hidden=!inn||(!upstairs()&&current>1&&current!==3);
   sel('stairs').lastElementChild.textContent=upstairs()?'下楼':'去阁楼';
   sel('stairs').firstElementChild.style.transform=upstairs()?'rotate(180deg)':'';
   sel('clock').hidden=inn&&!district;sel('levels').hidden=false;sel('lotus').hidden=sel('boat').hidden=!lake||!!district;
   if(district)sel('stairs').hidden=true;
   sel('cruise').hidden=aboard;sel('cruise').lastElementChild.textContent=district?'散步':auto?'停步':'慢游';
   sel('boat').lastElementChild.textContent=aboard?'靠岸':'乘船';el.classList.toggle('at-sea',!!aboard);
   if(lake)sel('lotus').querySelector('i').innerHTML=Array.from({length:3},(_,i)=>'<em class="'+(i<((lakeWorld.count-1)%3+1)?'on':'')+'"></em>').join('');
   icon('clock',['day','evening','night'][day],'切换到'+(morningLight()?'午后':['黄昏','夜晚','清晨'][day])+' · T');
   icon('wet','rain',(wet?'停雨':'下雨')+' · R',wet);
   const audible=sound()&&!(story&&band.locked);
   icon('listen',audible?'music':'mute',(audible?'关闭':'开启')+'原声 · M',audible);
   icon('levels','levels','音乐和环境声',!!localSoundOnly()||story&&band.only);
   button.lastElementChild.textContent=active?'俯瞰':'漫步';button.setAttribute('aria-label',active?'回到俯瞰':'平视漫步');
   button.title=active?'回到俯瞰 · Esc':'平视漫步 · V';button.setAttribute('aria-pressed',String(active));
   button.querySelector('path').setAttribute('d',active?'m3 9 9-5 9 5-9 5zm0 4 9 5 9-5M3 17l9 5 9-5':'M7 7a2 2 0 1 0-4 0c0 2 4 5 4 5s4-3 4-5c0-3-2-5-4-5M16 15l6 2-6 4v-5H7a3 3 0 1 0 0 6m10-10V6m-2 2 2-2 2 2');
 }
 function buildMenu(){
   wasSmall=small();stops=makeSights(id,wasSmall);menu.replaceChildren();
   for(let [i,o]of stops.entries()){
     let p=grid.nearest(o.x,o.z);if(p){o.x=p[0];o.z=p[1]}
     let b=document.createElement('button'),l=document.createElement('span'),s=document.createElement('small');
     l.textContent=o.name;s.textContent=o.hint;b.append(l,s);b.dataset.index=i;b.setAttribute('aria-label',o.name);
     b.onclick=()=>jump(i);menu.append(b)
   }
 }
 function size(){
  let x=innerWidth,y=innerHeight;
  if(screenW===x&&screenH===y)return;
  screenW=x;screenH=y;
     if(wasSmall!==small()){buildMenu();delete menu.dataset.road;buildItinerary()}
  let ratio=flat?Math.min(1,Math.sqrt(282000/(x*y))):Math.min(1.87,Math.max(1,devicePixelRatio||1),Math.sqrt((coarse?1620000:2640000)/(x*y)))*cap;
  controller.resize(max(2,round(x*ratio)),max(2,round(y*ratio)))
 }
 function clearKeys(){
  keys.clear();contacts.clear();joystick=[0,0];sel('stick').lastElementChild.style.transform='none';whose.hidden=true;wander=false
 }
 function halt(stop=true){
  stopGuide();
  queue=[];goal=-1;wait=0;
  if(auto&&stop){auto=false;labels()}
 }
 function shiftView(fn,ms=414){
   let n=++flash;
   if(reduced||!sel('shutter').animate){fn();return}
   let cover=sel('shutter');
   cover.getAnimations().forEach(o=>o.cancel());
   cover.animate([{opacity:0},{opacity:1,offset:.41},{opacity:.985,offset:.52},{opacity:0}],{duration:ms,easing:'ease-in-out'});
   setTimeout(()=>{if(n===flash&&active)fn()},ms*.42)
 }
 function mark(i){
   grid.lock(null);current=(i+stops.length)%stops.length;
   let v=stops[current];if(inn)loft.check(loft.valid(v.x,v.z));lift=targetHeight=v.height;
   Object.assign(cam,{x:v.x,z:v.z,y:grid.stepLevel(v.x,v.z)+lift,yaw:v.yaw,pitch:v.pitch,fov:v.fov});
   Object.assign(aim,cam);walkLevel=0;carry=0;
   nearest=-1;steering=0;labels();render(0)
 }
 function jump(i,fast=false,after){
   if(district&&!fast&&!after&&(i===current-1||i===current+1)){
     if(!menu.dataset.road)buildItinerary();
     const g=district,[,s]=g.local(cam.x,cam.z);
     const n=menu.children.length,v=round(clamp(s/g.L)*(n-1));
     menu.children[(v+(i<current?-1:1)+n)%n]?.click();return
   }
   if(!active)return;
   hiddenRoad=null;reentry=null;
   clearKeys();clearFocus();showWays(false);menu.hidden=true;how.classList.add('hide');halt();notice();
   silence();if(story)tales.hidePop();if(inn)innUI.foot('leave');if(edge&&spot===23){spot=-1;document.body.classList.remove('repose')}
   const go=()=>{if(boat())lakeWorld.row(false);mark(i);after?.()};
   if(fast)go();else shiftView(go)
 }
 function ride(v=true){
    if(!lake||!active)return;
    halt();menu.hidden=true;notice();clearKeys();
    if(!v){jump(0,false,()=>tell('回到了渡口。'));return}
    shiftView(()=>{
      lakeWorld.row(true);steering=0;aim.pitch=cam.pitch=-.085;cam.fov=aim.fov=1.14;
      current=0;cam.yaw=aim.yaw=lakeWorld.boat.yaw;
      if(!playing&&!reduced)playing=true;
      band.effect('wave',.17,.96);tell('可以拖动环看，船会沿着水道回到渡口。',3410);labels();render(0)
    },613)
 }
 function release(at){
   if(district)return;
   if(!lake||!active)return;
   let pos=at||lakeWorld.where(cam);
   function play(p){
     if(!lakeWorld.release(p))return;
     labels();if(!boat())halt();
     if(!reduced){if(lakeWorld.count%3===0)aim.pitch=.148;
       else if(!at){
         const range=hypot(cam.x-p[0],cam.z-p[1]);
         aim.pitch=-clamp(atan2(cam.y-WATER-6,range)-.11,.14,.45)
       }}
   }
   if(pos)play(pos);else if(boat()){
      const a=cam.yaw;play([cam.x-67*sin(a),cam.z-67*cos(a),a])
   }else jump(2,false,()=>play(lakeWorld.where(cam)||lakeWorld.where(null)))
 }
 function findPlace(a,b,d=0){
   let best=Infinity,index=current;
   for(let [i,u]of stops.entries()){
     let r=hypot(u.x-a,u.z-b);
     if(r<best){best=r;index=i}
   }
   if(d&&hypot(cam.x-a,cam.z-b)>d){jump(index);return}
   if(index!==current&&goal<0&&!boat()){current=index;labels()}else updateHere()
 }
 function moveTo(x,z,look=false){
    let end=grid.nearest(x,z,49);
    if(!end)return false;
    let steps=grid.path(cam.x,cam.z,...end);if(!steps.length)return false;
    queue=steps;targetHeight=37;wander=look;return true
 }
 function excursion(){
   if(district){if(heading)halt();else walkBeyond(district,cos(cam.yaw-district.angle)<0,1);return}
   if(auto){halt();notice();return}
   halt();clearFocus();showWays(false);menu.hidden=true;auto=true;goal=-1;queue=[];wait=.71;tourTime=0;
   if(!playing&&!reduced)playing=true;
   labels()
 }
 function following(dt){
   if(!auto)return;
   if(wait>0){wait-=dt;if(wait>0)return}
   if(goal===-1){
      goal=(current+1)%stops.length;let v=stops[goal];
      if(inn&&loft.valid(v.x,v.z)!==upstairs()){
        let i=goal;wait=5.6;goal=-1;shiftView(()=>{if(auto)mark(i)},710);return
      }
      if(!moveTo(v.x,v.z,true)){let i=goal;goal=-1;wait=4.7;shiftView(()=>{if(auto)mark(i)},640)}
   }
 }
 function turnTo(v){
   aim.yaw=cam.yaw+radians(v.yaw,cam.yaw);aim.pitch=v.pitch;targetHeight=v.height;aim.fov=v.fov
 }
 const tracks=[];
 function footstep(){
  if(!localEffectGain()||!playing)return;
  if(story){band.effect('step',wet?.083:.061,.86+Math.random()*.22,(step%2?.16:-.16));return}
  let a=tracks[step%3]??=new Audio(pack.step);
  a.playbackRate=.86+Math.random()*.26;a.volume=(wet?.076:.052)*localEffectGain();
  try{a.currentTime=0;a.play().catch(()=>{})}catch{}
 }
 function advance(dt){
   let x0=cam.x,z0=cam.z;
   if(boat()){
     if(!contacts.size)aim.yaw=cam.yaw+radians(lakeWorld.boat.yaw+steering,cam.yaw);
     let b=lakeWorld.boat;
     const deckDistance=activeParty.length?(small()?29:13):8;cam.x=b.x+deckDistance*sin(b.yaw);cam.z=b.z+deckDistance*cos(b.yaw);cam.y=b.y+29+(reduced?0:.3*sin(tick*2));
     let drive=(+keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.5;
     aim.yaw+=drive;steering+=drive;
   }else{
    if(lake&&lakeWorld.docked()){jump(0,true);tell('船回到了渡口。');return}
    following(dt);
    let turn=+keys.has('ArrowLeft')-keys.has('ArrowRight'),front=+keys.has('KeyW')+keys.has('ArrowUp')-keys.has('KeyS')-keys.has('ArrowDown')-joystick[1],side=+keys.has('KeyD')-keys.has('KeyA')+joystick[0];
    let accel=keys.has('ShiftLeft')||keys.has('ShiftRight')?134:district?87:74;
    if(joystick[0]||joystick[1])accel+=(114-accel)*clamp((hypot(...joystick)-.86)/.14);
    if(turn||side||front){
     halt();aim.yaw+=turn*dt*1.92;
     let n=max(1,hypot(side,front)),s=accel*dt/n;
     let dx=s*(side*cos(cam.yaw)-front*sin(cam.yaw)),dz=-s*(side*sin(cam.yaw)+front*cos(cam.yaw));
     [dx,dz]=easeThrough(dx,dz);
     let parts=Math.ceil(hypot(dx,dz)/2.8);
     for(let i=0;i<parts;i++){
       if(grid.walk(cam.x+dx/parts,cam.z))cam.x+=dx/parts;
       if(grid.walk(cam.x,cam.z+dz/parts))cam.z+=dz/parts
     }
     if(side||front)targetHeight=37
    }else if(queue.length){
     let [a,b]=queue[0],dx=a-cam.x,dz=b-cam.z,r=hypot(dx,dz),theta=atan2(-dx,-dz);
     if((auto||wander)&&!focused){
       let u=0,v=r,[ax,az]=queue[0];
       while(u<queue.length-1&&v<51){
        let [nx,nz]=queue[++u],l=hypot(nx-ax,nz-az),a=clamp((51-v)/max(.1,l));
        ax+=a*(nx-ax);az+=a*(nz-az);v+=l
       }
       theta=atan2(cam.x-ax,cam.z-az);aim.yaw=cam.yaw+radians(theta,cam.yaw);
       aim.pitch=auto?.021:clamp(aim.pitch,-.19,.16)
     }
     let look=auto||heading?clamp(1.42-abs(radians(theta,cam.yaw)),.075,1):1;
     let travel=min(r,look*(auto?42:heading?103:focused?116:92)*dt);
     if(r>.001){cam.x+=dx*travel/r;cam.z+=dz*travel/r}
     if(r<travel+.09){
       cam.x=a;cam.z=b;queue.shift();
       if(!queue.length&&heading)reachRoad();
       if(!queue.length&&goal>=0){
         current=goal;turnTo(stops[current]);goal=-1;wait=4.68;tourTime=0;labels()
       }
     }
    }
    let moved=hypot(cam.x-x0,cam.z-z0);
    if(moved>.01){
      carry+=moved;roll+=moved*.18;findPlace(cam.x,cam.z);
      if(carry>=17.6){carry%=17.6;step++;footstep()}
    }
    walkLevel+=(clamp(moved/(dt*46+.002))-walkLevel)*(1-exp(-dt*12));
    lift+=(targetHeight-lift)*(1-exp(-dt*6.7));
    cam.y=grid.stepLevel(cam.x,cam.z)+lift+(reduced?0:.61*sin(roll*2)*walkLevel+.124*sin(tick*1.17));
   }
   if(focused)trackPerson();followSky(dt);
   let rate=contacts.size?28:auto?3.1:heading?4.5:boat()?6:focused?7.9:10.4;
   const turnDelta=radians(aim.yaw,cam.yaw)*(1-exp(-dt*rate));
   const maxTurn=heading?2.16*dt:auto?1.77*dt:focused?3.1*dt:PI;
   cam.yaw+=clamp(turnDelta,-maxTurn,maxTurn);
   cam.pitch+=(aim.pitch-cam.pitch)*(1-exp(-dt*rate));
   cam.fov+=(aim.fov-cam.fov)*(1-exp(-dt*10.7))
 }

 function projection(x,y,z){
    let dx=x-cam.x,dy=y-cam.y,dz=z-cam.z,f=-sin(cam.yaw)*dx-cos(cam.yaw)*dz;
    let d=f*cos(cam.pitch)+dy*sin(cam.pitch);
    if(d<2.7)return null;
    let s=.5*innerHeight/(tan(cam.fov*.5)*d);
    return [innerWidth*.5+(cos(cam.yaw)*dx-sin(cam.yaw)*dz)*s,innerHeight*.5+(f*sin(cam.pitch)-dy*cos(cam.pitch))*s,s,d]
 }
 function objects(){
  const push=(key,x,y,z,width,height,label,action=label,range=240,body=false)=>{
    let p=projection(x,y,z);
    if(!p||p[3]>range)return;
    let [u,v,s,d]=p;if(u< -s*width||u>innerWidth+s*width||v< -s*height||v>innerHeight+s*height)return;
    let dist=hypot(cam.x-x,cam.z-z);
    if(dist>116&&!upstairs()&&!boat()&&!hall&&!(lake&&(key==='spring'||key==='foldedNote'||key==='ride'||key==='sage'))){
       let a=clamp(1-45/dist);
       if(!grid.clear(cam.x,cam.z,cam.x+(x-cam.x)*a,cam.z+(z-cam.z)*a))return
    }
    const w=Math.max(coarse?19:9,s*width),h=Math.max(coarse?20:10,s*height);
    seen.push({key,x,y,z,u,v,s,w,h,d,dist,label,action,body})
  };
  seen=[];
  if(district){}else if(upstairs())loft.spots(push);
  else if(inn){
   for(let [key,[x,y,z,w,h,str,,btn]]of Object.entries(innUI.spots)){
    if(key==='crane'&&tales.state.meal!==3)continue;
    let actor=key==='cook'||key==='kook';
    push(key,x,y,z,w,h,str,key==='tea'?(innUI.brewing?'斟茶中':'沏茶'):actor?'找'+str:btn||str,actor?290:214,actor)
   }
   push('sign',652,25,316,25,18,'酒馆马车站','车站');
  }else if(hall){
    for(let [j,u]of cast.entries())if(meetCurrent?.key!=='laps'&&!together(u.id)&&hypot(u.X-cam.x,u.Z-cam.z)>=21)push(j,u.X,(u.high||44)*.5,u.Z,min(19,u.w*.45),(u.high||44)*.5,u.name,'看近景',260,true);
    push('sign',1024,25,626,31,22,'东南马车站','车站',245)
  }else{
   for(let [i,u]of folk.entries()){
     let h=u.top||u.h||43;
     let action=edge?(i===3?'喂小白鸡':'找'+u.name):lake?['找麦穗','打招呼','看看宝箱','听泉'][i]:i<2?'找'+u.name:i===2?'逗小猪':'摸摸奶牛';
     push(lake||edge?u.id:i,u.x,u.y+h*.5,u.z,Math.max(14,(u.drawW||32)*.46),h*.5,u.name,action,222,true)
   }
   if(edge){
     for(let i=0;i<3;i++){
       let [x,z,w,d,h,X,,n]=homes[i];
       if(cam.z>z+8)push('room'+i,X,23,z+4,19,24,n,'进'+n,193)
     }
     push('well',720,23,153,29,25,'石井','打水');
     push('seat',568,13,428,27,13,'长凳','坐一会儿');
     push('sign',176,25,220,22,18,'村口马车站','车站')
   }else if(lake){
     push('sign',772,21,1311,21,15,'马车地图');
     if(unreadNote()&&!boat())push('foldedNote',...letterPoint(tick),17,13,'漂流纸舟','拆回信',248);
     if(!boat())push('ride',lakeWorld.boat.x,3,lakeWorld.boat.z,36,18,'登船','乘船',246);
     push('fire',688,15,1328,18,17,'添柴');
     push('pause',677,15,782,42,16,'湖心亭','进亭歇脚',180)
   }else{
     push('sign',496,28,510,27,19,'庄园马车站','车站');
     push('well',753,25,185,19,24,'水井','打水');
     push('stump',367,LOW+12,668,19,13,'树桩','坐一会儿')
   }
  }
  let best=Infinity;hot=null;
  if(!boat()&&!auto&&!queue.length){
   for(let u of seen){
     // Side characters remain tappable, without a centre-screen prompt
     // covering the steps while looking at the gate.
     if(hall&&region?.entry&&!district&&u.body&&abs(u.u-innerWidth*.5)>innerHeight*.39)continue;
     if(u.key==='foldedNote'||u.key==='ride'||u.key==='pause'||lake&&small()&&u.dist>118||u.dist>132||u.dist<12||u.v<0||u.v>innerHeight*.9)continue;
     let score=hypot((u.u-innerWidth*.5)/innerWidth,(u.v-innerHeight*.5)*.48/innerHeight)+u.dist/1333-(u.body?.156:0)-(u.key==='sash'?.099:0);
     if(score<best&&score<.33){best=score;hot=u}
   }
  }
  updateRoad();
  if(focused||heading||meetCurrent&&!meetCurrent.done||hot?.key==='sign'&&nearRoad===bySign)hot=null;
  let b=sel('encounter');
  if(hot?.action!==chosen){
    chosen=hot?.action;b.hidden=!hot;
    if(hot)b.lastElementChild.textContent=hot.action
  }
 }
 function find(x,y){
  if(hall||farm){
    let exact=exactActor(x,y);if(exact)return exact
  }
  let score=1e4,p=null;
  for(let t of seen){
   if((hall||farm)&&t.body&&!coarse)continue;
   let u=abs(x-t.u)/(t.w+4),v=abs(y-t.v)/(t.h+3);
   let cost=hypot(u,v)+.0028*t.dist-(t.body?.251:0)+(t.key==='sash'?.37:0);
   if(u<=1&&v<=1&&cost<score){score=cost;p=t}
  }
  return p
 }
 function doAct(t){
   if(!t)return;
   let k=t.key;halt();menu.hidden=true;how.classList.add('hide');whose.hidden=true;
   if(k==='sign'){
     if(!bySign)return ui.map();
     if(distanceTo(bySign)>bySign.r)return lead(bySign);
     hiddenRoad=null;clearFocus();showRoad(bySign);return
   }
   if(upstairs()){loft.act(k,jump,tell);return}
   if(inn){
     if(k==='tea'&&!(t.dist<85&&cam.z>406)){jump(3,false,()=>innUI.foot('tea'));return}
     innUI.foot(k);
   }else if(lake){
     if(k==='foldedNote')readShore();else if(k==='ride')ride();else if(k==='fire')lakeWorld.kindle();else if(k==='pause')jump(3);else tales.say(k)
   }else if(edge){
     if(k.startsWith('room')){band.effect('Open1',.26);tales.house([106,103,105][+k[4]])}
     else if(k==='well')tales.well();
     else if(k==='seat')sitNear();
     else tales.say(k)
   }else if(farm){
     if(k==='well'){band.effect('Water1',.19,1.2);tell('井水冰凉，用来镇果茶正好。')}
     else if(k==='stump'){gesture('rest',-1);tell('农夫在树桩上坐下了。')}
     else if(k<2){facePerson(k)}
     else if(k===2){pokePig();tell('小猪跑去找农夫了。')}
     else{folk[k].bounce=.63;folk[k].pleased=2;band.effect('Decision2',.11,1.14);tell('奶牛蹭了蹭你的手。')}
   }else if(hall){facePerson(k)}
 }
 function seatTea(){
    if(!inn||!active)return;
    halt();targetHeight=29.5;aim.fov=.949;aim.pitch=-.131;
    tell(wet?'雨在屋檐上，茶在手边。':'杯口还热着，坐着听一会儿风吧。',2880)
 }
 function sitNear(){
  jump(5,false,()=>{
   spot=23;let v=grid.nearest(541,484)||[561,529];cam.x=v[0];cam.z=v[1];targetHeight=27;
   aim.yaw=atan2(cam.x-579,cam.z-438);aim.pitch=-.059;
   tell('吉洛坐下了。点他可以接着聊。')
  })
 }
 function direct(key){
  if(!active)return false;
  if(inn){
    let index={tea:3,kook:4,cook:1,wine:2,crane:1}[key];
    if(index==null)return false;
    jump(index,false,()=>{
     if(key==='crane'){
       aim.yaw=atan2(cam.x-421,cam.z-373);aim.fov=.66;aim.pitch=.046
     }
    });return true
  }
  if(edge){
    if(key==='seat'){sitNear();return true}
    let i={well:3,ghost:1,jilo:5,hen:4,keeper:2}[key];if(i==null)return false;
    jump(i);return true
  }
  if(lake){
    let i={mai:6,sage:4,spring:7,camp:6,dock:0,cache:5}[key];if(i==null)return false;
    jump(i,false,()=>{
     if(key==='cache'){
       let g=grid.nearest(206,316);if(g){
        cam.x=g[0];cam.z=g[1];aim.yaw=cam.yaw=atan2(cam.x-240,cam.z-244);aim.pitch=-.221
       }
     }
    });return true
  }
  return false
 }
 function tapAt(x,y){
    if(paused()||invitation||partyPanel||mini)return;
    const chosenPal=partyHit(x,y);
    if(chosenPal){roleAction(chosenPal);return}
    if(scenic){scenic.hidden=false;notice();updateReel(performance.now());return}
    silence();
    if(clean()){cover(false);return}
    if(!menu.hidden||!learn.hidden||!navigatorList.hidden){showWays(false);learn.hidden=menu.hidden=true;labels();return}
    if(auto||heading){halt();if(!find(x,y))return}
    if(story&&tales.adjusting){tales.hidePop();return}
    let t=find(x,y);if(t)return doAct(t);
    if(focused){clearFocus();return}
    if(boat())return;
    let u=(x-innerWidth/2)*tan(cam.fov/2)*2/innerHeight,v=(innerHeight/2-y)*tan(cam.fov/2)*2/innerHeight;
    let f=cos(cam.pitch)-v*sin(cam.pitch),dy=sin(cam.pitch)+v*cos(cam.pitch);
    let dx=-f*sin(cam.yaw)+u*cos(cam.yaw),dz=-f*cos(cam.yaw)-u*sin(cam.yaw);
    let horizontal=hypot(dx,dz),l=dy<-.03?min(328,lift/-dy):126;
    let a=cam.x+dx*l,b=cam.z+dz*l;
    if(farm&&dy<-.025){l=clamp((cam.y-grid.stepLevel(a,b))/-dy,14,352);a=cam.x+l*dx;b=cam.z+l*dz}
    if(lake&&!district&&dy<-.094){
      let dist=(cam.y-WATER)/-dy,U=cam.x+dist*dx,V=cam.z+dist*dz;
      if(swimmable(U,V)&&dist<240){release([U,V,atan2(-dx,-dz)]);return}
    }
    if(moveTo(a,b))return;
    let last=0;
    for(let d=3;d<l;d+=3){if(!grid.walk(cam.x+dx*d,cam.z+dz*d))break;last=d}
    if(last>8)moveTo(cam.x+last*dx,cam.z+last*dz);else{aim.yaw=cam.yaw+radians(atan2(-dx,-dz),cam.yaw);if(!dy||dy>-.04)aim.pitch=clamp(cam.pitch+v*.38,-.85,1.06)}
 }
 function toggleMusic(){
   if(hall)$('sound').click();else if(story)band.toggle();else band.set(!band.on);
   if(!sound())tracks.forEach(a=>a.pause());tuneChimes();sync();labels();window.updateWalkAudio?.()
 }
 function toggleTime(){
  if(inn&&!district)return;
  const hour=worldHour(),morning=morningLight();
  if(meetCurrent)encounterEnd();
  if(hour===0&&morning)dawnMorning=false;
  else{
    const next=(hour+1)%3;
    if(inn)innHour=next;else lightStage=next;
    dawnMorning=next===0
  }
  if(!inn)sync();labels()
 }
 function toggleRain(){
  wet=!wet;
  if(!hall){band.listen();band.weather(wet?.16:0)}
  sync();labels()
 }
 function hiddenForPhoto(v){
   cover(v);notice()
 }
 function full(){
  const a=document.documentElement;
  try{
    let f=document.fullscreenElement||document.webkitFullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen)?.call(document):(a.requestFullscreen||a.webkitRequestFullscreen)?.call(a);
    f?.catch(()=>tell('浏览器目前没有打开全屏。'))
  }catch{tell('浏览器目前没有打开全屏。')}
 }
 function photo(){
   if(photoPending||restoringView)return;
   photoPending=true;
   let wide=innerWidth/innerHeight,y=max(2,round(min(1890,2580/wide,Math.sqrt(4020000/wide)))),x=max(2,round(y*wide));
   try{
    if(!flat)controller.resize(x,y);
    render(0,true);
    sceneSurface.toBlob(blob=>{
      photoPending=false;if(!blob)return tell('照片没有保存成功。');
      let url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=ui.name+'-'+(boat()?'泛舟':stops[current].name)+'-'+Date.now()+'.png';
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
      tell('已拍下这一刻。')
    },'image/png');
   }catch{photoPending=false;tell('照片没有保存成功。')}
   finally{screenW=0;render(0)}
 }
 function worldStep(dt){
   let v=1-exp(-dt*3.67);rain+=((wet?1:0)-rain)*v;
   if(!inn){dusk+=(Number(lightStage===1)-dusk)*v;night+=(Number(lightStage===2)-night)*v}
   if(playing)tick+=dt;
   if(inn){
      innUI.update(dt);
      if(upstairs()){loft.update(dt,cam);return}
      let r=hypot(cam.x-494,cam.z-355);
      band.near(clamp(1-r/307),clamp(.67+abs(cam.x-447)/582-r/693))
   }else if(hall){if(playing)updateCast(tick);adjustAudio()}
   else{
     if(farm)realTime+=dt;
     if(lake||playing)bustle(dt);else if(farm||edge)bustle(dt,true);
     band.weather(rain);
     if(edge)band.near(.74*clamp(1-min(...torches.map(([x,z])=>hypot(x-cam.x,z-cam.z)))/229));
     if(lake)band.near(clamp(1-hypot(cam.x-688,cam.z-1328)/138),.82)
   }
 }
 function render(dt,freeze=false){
   if(!controller||!active||restoringView)return;
   if(!freeze){size();if(!scenic?.held)worldStep(dt);if(mini?.ink)frameSky(dt);else if(invitation)introCamera(dt);else if(welcome)welcome.pose(dt);else if(!scenic)advance(dt)}
   if(scenic&&!freeze)advanceTour(dt);
   const old=[cur.yaw,sy,cy,sp,cp];cur.yaw=cam.yaw;sy=sin(cam.yaw);cy=cos(cam.yaw);sp=0;cp=1;
   try{
      if(upstairs())loft.changing(flat);else if(hall)changing(academyView(freeze?0:dt));else changing();
      const journey=extraFrame(freeze?0:dt);
      controller.draw(cam,tick,inn?0:dusk,inn?1:night,journey)
   }finally{[cur.yaw,sy,cy,sp,cp]=old}
   bearing.style.transform='rotate('+(cam.yaw*180/PI)+'deg)';
   objects();if(!freeze)crossingStep(dt)
 }
 function issue(e){
   console.error('漫步 '+String(e.stack||e).slice(0,324));glitch=true;exit();if(story)tales.toast('漫步暂时无法加载，已回到俯瞰。')
 }
 function frame(t){
   if(!active)return;
   raf=requestAnimationFrame(frame);
   if(staging||held||inTransit||restoringView){prev=t;return}
   if(partyPanel){prev=t;if(innerWidth!==screenW||innerHeight!==screenH)render(0);return}
   if(paused()||document.hidden){prev=t;if(keys.size||contacts.size||joystick[0]||joystick[1])clearKeys();return}
   const ms=t-prev,moving=!!(mini?.ink&&mini.phase==='show'||cinema||invitation||scenic&&!scenic.held||auto||moveInput()||queue.length||boat()||focused);
   const following=moving||contacts.size||keys.size||welcome||meetCurrent&&!meetCurrent.done||lightShow&&lightShow.age<10;
   if(following)lastMotion=t;
   const idle=coarse&&!following?t-max(quiet,lastMotion):0;
   if(ms<(flat?(following?42:idle>21000?98:76):(following?14:idle>21000?65:idle>7100?44:31)))return;
   let dt=clamp(ms*.001,.0001,.116);prev=t;
   if(ms>0&&ms<200&&t-lastEye>3800&&!flat&&idle<7100){
    rounds++;quickSum+=ms;
    if(rounds>54){
     const avg=quickSum/rounds;let target=cap;
     if(avg>51&&cap>.675)target=max(.664,cap-.118);
     else if(avg<24&&cap<.996)target=min(1,cap+.085);
     if(target!==cap){cap=target;screenW=0}
     rounds=quickSum=0
    }
   }
   if(!learn.hidden||!menu.hidden||!navigatorList.hidden){if(screenW!==innerWidth||screenH!==innerHeight)render(0);return}
   if(scenic){updateReel(t);if(scenic.held&&screenW===innerWidth&&screenH===innerHeight)return}
   if(t>helpTime)how.classList.add('hide');
   if(t-quiet>5150&&!el.classList.contains('faint')&&!moveInput()&&!isQuickOpen()){el.classList.add('faint');zone.classList.add('faint')}
   try{render(dt)}catch(e){issue(e)}
   pinTrail(t)
 }

 async function enter(i,done){
   if(!loaded||booting||active||paused()||glitch)return false;
   booting=true;button.disabled=true;const pin=++author;
   try{
     if(!controller){
       sky.src=pack.sky;await Promise.all([sky.decode(),wayTextures()]);
       if(pin!==author||paused())return false;
       try{controller=footView(canvas,id,pack.program,sky,bookImage)}
       catch{controller=canvasFallback()}
       if(!controller){flat=true;controller=softFoot(canvas,id,sky,bookImage)}
       grid=roadGrid(footGrid(id),gates);buildMenu()
     }else if(hall)controller.refresh?.();
     if(pin!==author||paused())return false;
     if(inn){innUI.done();innUI.foot('arrive');if(armed&&i==null)loft.check(loft.valid(cam.x,cam.z))}
     else if(hall){stopFollow();clearHover();dismissIntro();orbiting=false}
     else {stopFollow();clearHover();orbit=false}
     if(story)tales.hidePop();
     document.body.classList.remove('repose');document.body.classList.add('strolling');
     el.hidden=false;active=true;auto=false;steering=0;queue=[];goal=-1;screenW=0;
     if(ui.find('hover'))ui.find('hover').hidden=true;
     if(!$('help')?.hidden)$('help').hidden=true;
     menu.hidden=learn.hidden=whose.hidden=sel('cue').hidden=true;
     notice();lastEye=prev=performance.now();helpTime=prev+5940;how.classList.remove('hide');
     let line=coarse?'滑动环视　·　摇杆行走　·　点问路找出口':'拖动环视　·　WASD 或点地面走动　·　按 N 问路';
     how.textContent=story&&band.on&&!band.active?'轻点开启原声　·　'+line:line;
     if(!pickup()&&!setJourney()&&!arrive()){
       if(typeof i==='number')mark(i);
       else if(!armed)mark(0);
       else{labels();render(0)}
     }
     if(controller.error?.())throw Error('浏览器无法绘制街景');
     armed=true;if(!staging)canvas.focus({preventScroll:true});sync();ui.sync();
     if(!reduced&&el.animate&&done!==startPrelude&&!q.has('from')&&!document.documentElement.classList.contains('onRoad'))el.animate([{opacity:.64},{opacity:1}],{duration:235,easing:'ease-out'});
     prev=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
     if(done)done();streetUp();freshGreeting();mailStart();homeReady();skyReady();meetOnLoad();if(q.get("finale")==="1"&&lake&&!staging&&!firstReady){firstReady=true;finale()}return true
   }catch(e){issue(e);return false}
   finally{button.disabled=false;booting=false}
 }
 function exit(){
   author++;flash++;if(!active)return;
   releaseWarm();pinTrail(performance.now(),true);firstHome=false;
   if(scenic)cancelTour();
   if(welcome)welcome.end();
   partyClose();district=region=null;previousArea='';el.classList.remove('byway');
   if(boat()){lakeWorld.row(false);armed=false}
   if(inn){innUI.done();loft.check(false)}
   if(edge&&spot===23)spot=-1;
   if(story)tales.hidePop();
   halt();clearKeys();showWays(false);clearFocus();dismissRoad();cover(false);active=false;
   cancelAnimationFrame(raf);document.body.classList.remove('strolling','repose');zone.classList.remove('faint');
   el.hidden=true;last=performance.now();needs=true;sync();labels();ui.sync();wake();
   if(lake)dayLabel();
   if(!document.hidden&&loaded){draw();needs=true}
 }
 function toggle(){
   if(active)exit();else enter()
 }
 function ready(){
   labels();
   if(lake&&q.get('overture')==='1'){
      const curtain=$('status');
      curtain.style.setProperty('display','grid','important');curtain.style.zIndex='23';
      enter(0,startPrelude).finally(()=>{
        curtain.style.pointerEvents='none';
        const clear=()=>{curtain.hidden=true;curtain.style.removeProperty('display')};
        if(reduced||!curtain.animate){clear();return}
        curtain.animate([{opacity:1},{opacity:0}],{duration:468,easing:'ease-out'}).finished.then(clear,clear)
      });return
   }
   if(story&&q.get('nightwalk')==='1'){
      playTour();return
   }
   if(q.get('eye')==='1'||lake&&q.get('eye')!=='0'){
     let i=q.has('stop')&&/^[0-7]$/.test(q.get('stop'))?+q.get('stop'):0;
     enter(i)
   }
 }
 function keyDown(e){
   if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||!loaded)return;
   if(!active){
     if(e.code==='KeyV'&&!e.repeat&&!button.hidden&&!['INPUT','TEXTAREA'].includes(e.target?.tagName)){
        e.preventDefault();e.stopImmediatePropagation();enter()
     }
     return
   }
   if(keyParty(e))return;
   if(welcome&&!paused()){welcome.key(e);return}
   if(scenic&&!paused()&&tourKey(e))return;
   if(paused()||e.code==='KeyG'||story&&tales.adjusting&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Escape'].includes(e.code))return;
   notice();silence();
   const k=e.code;
   if(k==='Tab'||k==='Enter'&&e.composedPath()[0]?.tagName==='BUTTON'||k==='Space'&&e.composedPath()[0]?.tagName==='BUTTON')return;
   e.stopImmediatePropagation();
   if(k==='Escape'){
      if(isQuickOpen()){quickMenu();quickToggle.focus({preventScroll:true});e.preventDefault();return}
      if(!learn.hidden||!menu.hidden||!navigatorList.hidden){showWays(false);menu.hidden=learn.hidden=true;labels()}
      else if(clean())cover(false);
      else if(focused)clearFocus();
      else if(heading||auto)halt();
      else if(nearRoad)dismissRoad();
      else if(boat())ride(false);else exit();
      e.preventDefault();return
   }
   if(k==='KeyN'&&!e.repeat&&!clean()){sel('way').click();e.preventDefault();return}
   if(!learn.hidden||!menu.hidden||!navigatorList.hidden){if(k!=='Slash')return}
   if(/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(k)){
     if(!keys.has(k)&&!k.startsWith('Shift')){halt();clearFocus()}keys.add(k);e.preventDefault();return
   }
   if(e.repeat)return;
   switch(k){
    case 'KeyV':exit();break;
    case 'KeyB':if(lake&&!district)ride(!boat());break;
    case 'KeyL':release();break;
    case 'BracketLeft':jump(current-1);break;
    case 'BracketRight':jump(current+1);break;
    case 'Home':case 'Digit0':jump(0);break;
    case 'KeyT':toggleTime();break;
    case 'KeyR':toggleRain();break;
    case 'KeyM':toggleMusic();break;
    case 'KeyP':openAlbum();break;
    case 'KeyO':photo();break;
    case 'KeyH':hiddenForPhoto(!clean());break;
    case 'KeyF':full();break;
    case 'Slash':sel('manual').click();break;
    case 'Enter':case 'KeyE':
       if(!sel('pickPost').hidden&&!mini){readShore();break}
       if(!mini&&!doScene.hidden&&(district||dawnAction)){startActivity()}
       else if(focused){if(visit.hidden)clearFocus();else openFromFeet()}
       else if(nearRoad&&!clean())depart(nearRoad,nearRoad.to[0]);
       else if(hot)doAct(hot);break;
    case 'Space':if(boat())ride(false);else excursion();break;
    case 'Equal':zoomBy(-.08);break;
    case 'Minus':zoomBy(.08);break;
    default:return
   }
   e.preventDefault()
 }
 addEventListener('keydown',keyDown,true);
 addEventListener('keyup',e=>{keys.delete(e.code)},true);
 addEventListener('blur',clearKeys);
 function sleepTrail(){
    tracks.forEach(a=>a.pause());clearKeys();remotePad=false;
    if(active){pinTrail(performance.now(),true);releaseWarm()}
 }
 addEventListener('pagehide',sleepTrail);
 document.addEventListener('visibilitychange',()=>{
    if(document.hidden)sleepTrail();else if(active){prev=performance.now();notice();screenW=0}
 });
 addEventListener('soundready',()=>{
    if(!active||!story)return;
    if(welcome)welcome.refresh();
    labels();if(scenic)statusTour();
    if(!band.locked){
      if(how.textContent.startsWith('轻点开启原声'))how.textContent=how.textContent.split('　·　').slice(1).join('　·　');
      if(scenic&&caption.textContent.startsWith('轻点画面'))whisper('')
    }
 });
 // 画布在 pointerup 就完成一次互动。阻止触屏随后把同一指再点到刚打开的对话选项上。
 for(const surface of new Set([canvas,V,$('safe')]))if(surface?.tagName==='CANVAS')
   surface.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 function zoomBy(delta){
    if(focused)focused.zoom=clamp((focused.zoom||0)+delta,-.48,.51);
    else aim.fov=clamp(aim.fov+delta,.59,1.43)
 }
 canvas.addEventListener('wheel',e=>{
    e.preventDefault();if(paused()||isDialog())return;cinema=null;if(scenic)cancelTour();notice();zoomBy(e.deltaY*.0012)
 },{passive:false});
 const span=()=>{let [a,b]=contacts.values();return hypot(a.x-b.x,a.y-b.y)};
 canvas.addEventListener('pointerdown',e=>{
    if(paused()||mini||partyPanel||invitation||e.button>0)return;notice();if(scenic){scenic.hidden=false;updateReel(performance.now())}
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    contacts.set(e.pointerId,{x:e.clientX,y:e.clientY,a:e.clientX,b:e.clientY,drag:false});
    if(contacts.size>1){startD=span();contacts.forEach(o=>o.drag=true)}
 });
 canvas.addEventListener('pointermove',e=>{
    if(paused()||invitation||mini||partyPanel)return;notice();
    let x=e.clientX,y=e.clientY,t=contacts.get(e.pointerId);
    if(!t){
      if(e.pointerType==='mouse'&&!clean()){
       const pal=partyHit(x,y);let f=pal?{label:pal.r.name}:find(x,y);
       whose.hidden=!f;canvas.style.cursor=f?'pointer':'grab';
       if(f){whose.textContent=f.label;whose.style.left=clamp(x+13,5,innerWidth-122)+'px';whose.style.top=max(8,y-39)+'px'}
      }
      return
    }
    let dx=x-t.x,dy=y-t.y;t.x=x;t.y=y;
    if(contacts.size>=2){if(scenic)cancelTour();
       let d=span();if(d>20&&startD>20)zoomBy(aim.fov*(startD/d-1));
       startD=d;return
    }
    if(!t.drag&&hypot(x-t.a,y-t.b)<4)return;cinema=null;
    if(scenic)cancelTour();whose.hidden=true;t.drag=true;halt();clearFocus();how.classList.add('hide');
    // On touch, swipe right to turn right (-yaw), up to look up (+pitch).
    // Mouse and pen keep grab-to-pan on both axes.
    const k=(e.pointerType==='touch'?-1.55:1.55)*aim.fov/max(265,min(innerWidth,innerHeight));
    aim.yaw+=k*dx;aim.pitch=clamp(aim.pitch+k*dy,-1.15,1.24);
    if(boat())steering=radians(aim.yaw,lakeWorld.boat.yaw)
 });
 canvas.addEventListener('pointerup',e=>{
    let t=contacts.get(e.pointerId);contacts.delete(e.pointerId);
    if(!contacts.size&&t&&!t.drag&&hypot(e.clientX-t.a,e.clientY-t.b)<9)tapAt(e.clientX,e.clientY)
 });
 for(let k of ['pointercancel','lostpointercapture'])canvas.addEventListener(k,e=>contacts.delete(e.pointerId));
 canvas.addEventListener('pointerleave',()=>whose.hidden=true);
 canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();if(flat||restoringView||!controller)return;
    restoringView=true;clearKeys();remotePad=false;releaseWarm();
    if(active){pinTrail(performance.now(),true);if(!staging&&!held&&!partyPanel)tell('正在恢复画面…',3100)}
    viewTimer=setTimeout(()=>recoverView(false),2700)
 });
 canvas.addEventListener('webglcontextrestored',()=>recoverView(true));
 const pad=sel('stick');
 function joy(e){
    let r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.5;
    // A half-pixel centre on a landscape screen should not steer a straight
    // push sideways. Feather the small dead zone into deliberate diagonals.
    const dead=1.15+.039*max(abs(x),abs(y));
    x*=clamp((abs(x)-dead)*.5);y*=clamp((abs(y)-dead)*.5);
    const d=max(24,hypot(x,y));
    joystick=[x/d,y/d];remotePad=false;if(inTransit||held)hostMsg('drive',{stick:joystick});pad.lastElementChild.style.transform='translate('+(x/d*24)+'px,'+(y/d*24)+'px)';notice()
 }
 pad.addEventListener('pointerdown',e=>{e.preventDefault();halt();clearFocus();pad.setPointerCapture(e.pointerId);joy(e)});
 pad.addEventListener('pointermove',e=>{if(pad.hasPointerCapture(e.pointerId))joy(e)});
 for(let k of ['pointercancel','pointerup','lostpointercapture'])pad.addEventListener(k,()=>{joystick=[0,0];if(inTransit||held)hostMsg('drive',{stick:joystick});pad.lastElementChild.style.transform='none'});
 btnClick('backward',()=>jump(current-1));btnClick('forward',()=>jump(current+1));btnClick('here',()=>{
   showWays(false);learn.hidden=true;menu.hidden=!menu.hidden;how.classList.add('hide');clearKeys();
   if(story)tales.hidePop()
 });
 btnClick('stairs',()=>{if(!inn)return;band.effect('Open1',.16,1.09);jump(upstairs()?1:6,false,()=>{if(upstairs())tell('可以推窗、拨风铃，也可以翻翻桌上的手记。',3840)})});
 btnClick('cruise',excursion);btnClick('lotus',()=>release());btnClick('boat',()=>ride(!boat()));btnClick('encounter',()=>doAct(hot));
 btnClick('photo',photo);btnClick('clean',()=>hiddenForPhoto(true));btnClick('levels',soundRoom);
 btnClick('listen',toggleMusic);btnClick('wet',toggleRain);btnClick('clock',toggleTime);
 sel('idea').textContent=({
  LAKE:'去渡口放莲灯，或坐上小船穿过月光。篝火旁的麦穗知道湖里的秘密。',
  INN:'在门廊找主厨，或在茶桌前给自己倒一杯热茶。去阁楼可以推窗、读手记，也可以坐在壁炉旁。',
  EDGE:'走进有红白遮篷的杂货铺，去村东听听井里的声音。吉洛在长凳旁等你。',
  FARM:'沿着石阶走到南牧场。点农夫或欧卡涅看近景，再进入个人页。',
  HALL:'走近你想见的人。点小人先看近景，再从名字旁进入个人页。'
 })[id];
 btnClick('manual',()=>{showWays(false);menu.hidden=true;learn.hidden=!learn.hidden;clearKeys();if(story)tales.hidePop()});
 btnClick('ok',()=>learn.hidden=true);
 button.onclick=()=>{button.blur();toggle()};
 
 // 夜游只借用正在运行的场景。游览期间的灯不会记进玩家收集的莲灯。
 let scenic=null;
 const program={
   EDGE:{tag:'一　边境的村落',line:'夕照长街',offset:0,next:'INN',shots:[
     [0,8.5,'lane'],[5,6.8,'bench'],[4,9.3,'nightfall']
   ]},
   INN:{tag:'二　林间酒馆',line:'檐下听雨',offset:24.6,next:'LAKE',shots:[
     [0,8.6,'road'],[1,5.5,'door'],[7,5.6,'fire'],[6,10.5,'window']
   ]},
   LAKE:{tag:'三　木莲湖畔',line:'灯起星河',offset:54.8,shots:[
     [1,7.12,'bridge'],[0,10.6,'float'],[0,14.75,'drift']
   ]}
 };
 const reel=sel('reel'),slug=sel('slug'),line=sel('running').firstElementChild,caption=sel('pitchmark');
 let noteId=0;
 function whisper(str,duration=2100){
   if(!scenic)return;
   caption.hidden=!str;caption.textContent=str;clearTimeout(noteId);
   if(str)noteId=setTimeout(()=>caption.hidden=true,duration)
 }
 function statusTour(){
   if(!scenic)return;
   let b=sel('reelhold'),held=scenic.held;
   b.title=held?'继续夜游':'暂停夜游';b.setAttribute('aria-label',b.title);
   b.querySelector('path').setAttribute('d',held?'M6 5v14l12-7Z':'M8 5v14m8-14v14');
   let enabled=sound()&&!band.locked;
   icon('reelsound',enabled?'music':'mute',enabled?'关闭原声':'开启原声',enabled);
   sel('reelskip').setAttribute('aria-label',scenic.shot===scenic.plan.shots.length-1&&lake?'结束夜游':'下一幕');
   sel('reelskip').title=sel('reelskip').getAttribute('aria-label')
 }
 function takeOver(){
   if(!scenic)return;
   const riding=boat();cancelTour();
   if(active)tell(riding?'小船会自己靠岸。拖动环看，或点「靠岸」回渡口。':'拖动画面环视，点地面走一走。',3020)
 }
 function cancelTour(){
   if(!scenic)return;
   const original=scenic.played;scenic=null;
   if(!original&&!boat())playing=false;
   clearTimeout(noteId);reel.hidden=caption.hidden=true;slug.classList.remove('appear');sel('shutter').style.opacity='';
   el.classList.remove('cinema');cover(false);notice();silence();
   lift=targetHeight=cam.y-(boat()?lakeWorld.boat.y:grid.stepLevel(cam.x,cam.z));
   if(boat())steering=radians(cam.yaw,lakeWorld.boat.yaw);
   Object.assign(aim,cam);labels();sync();ui.sync()
 }
 function allowTour(){
   if(!active||!story||!program[id])return;
   if(scenic)cancelTour();
   halt();clearKeys();tales.hidePop();silence();cover(true);notice();
   if(boat())lakeWorld.row(false);
   if(inn){innUI.foot('leave');innUI.foot('arrive')}
   if(edge&&spot===23)spot=-1;
   document.body.classList.remove('repose');
   el.classList.add('cinema');
   reel.hidden=false;reel.className='';caption.hidden=true;
   sel('lyric').textContent=program[id].line;sel('part').textContent=program[id].tag;
   scenic={played:playing,held:false,hidden:false,shot:-1,t:0,plan:program[id],duration:0,done:0,handing:false};
   playing=true;wet=inn;rain=inn?.16:0;
   if(!inn){lightStage=edge?1:2;dusk=edge?1:0;night=1-dusk}
   band.weather(rain);band.listen();beginShot(0);
   sync();labels();prev=performance.now();objects();
   if(!band.active&&band.on)setTimeout(()=>{if(scenic&&!band.active&&band.on)whisper('轻点画面，听见沿途的声音。',5600)},540)
 }
 function playTour(){
   if(!story||!loaded||glitch)return;
   if(!active)enter(0,allowTour);else allowTour();
   // 浏览器后退或刷新时回到自由漫步，避免再次接力跳转。
   if(q.has('nightwalk'))try{
      let p=new URL(location.href),v=new URLSearchParams(p.hash.slice(1));
      v.delete('nightwalk');p.hash=v.toString();history.replaceState(history.state,'',p.href)
   }catch{}
 }
 function beginShot(i){
   const v=scenic;if(!v||v.handing)return;
   const p=v.plan.shots[i];
   if(!p){
     if(v.plan.next){
       v.handing=true;v.held=true;reel.classList.add('hush');
       if(!ui.onward(v.plan.next))takeOver()
     }else takeOver();
     return
   }
   current=p[0];v.shot=i;v.duration=p[1];v.place=p[2];v.t=0;v.sent=0;
   v.done=v.plan.offset+v.plan.shots.slice(0,i).reduce((s,o)=>s+o[1],0);
   if(inn)loft.check(current>=6);
   if(v.place==='window'&&loft.open)loft.act('sash',jump,tell);
   if(v.place==='drift'){lakeWorld.row(true);steering=0;band.effect('wave',.164,.91)}
   if(v.place==='nightfall')lightStage=2;
   if(v.place==='road'){wet=true;rain=.16}
   const p0=stops[current];Object.assign(cam,{x:p0.x,y:p0.height+grid.stepLevel(p0.x,p0.z),z:p0.z,pitch:p0.pitch,yaw:p0.yaw,fov:p0.fov});
   statusTour();advanceTour(0)
 }
 function advanceTour(dt){
   const v=scenic;if(!v||v.handing)return;
   if(!v.held)v.t+=dt;
   if(v.t>=v.duration){beginShot(v.shot+1);return}
   const t=v.t,k=clamp(t/v.duration);
   const ease=(a,b)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
   const p=reduced?.59:(.19*k+.81*k*k*(3-2*k)),s=small(),o=stops[current];
   function glide(a,b){
     const mix=n=>a[n]+(b[n]-a[n])*p;
     let x=mix(0),z=mix(1);
     if(!grid.walk(x,z)){const u=grid.nearest(x,z,18);if(u)[x,z]=u;else{x=o.x;z=o.z}}
     let y=grid.stepLevel(x,z)+mix(4)+(reduced?0:.147*sin(1.36*t));
     Object.assign(cam,{x,z,y,yaw:mix(2),pitch:mix(3),fov:mix(5)+(s?.173:0)})
   }
   if(v.place==='lane'){
     glide([177,295,s?-1.196:-1.29,.179,38,1.168],[234,283,s?-.918:-1.034,-.035,35,1.082])
   }else if(v.place==='bench'){
     glide([530,546,-.697,.014,34.6,1.171],[568,535,-.297,-.092,32.6,1.039]);
     if(s)cam.yaw=atan2(cam.x-598,cam.z-455)-.071;
     if(t>1.13&&v.sent<1){v.sent=1;band.effect('Frog',.108,.96,-.36)}
   }else if(v.place==='nightfall'){
     const a=ease(.45,8.39);dusk=1-a;night=a;
     glide([819,284,1.362,.072,37.9,1.144],[742,284,1.569,.045,36.4,1.09])
   }else if(v.place==='road'){
     rain=.16+.84*ease(1.17,6.04);band.weather(rain);
     glide([497,685,.03,.155,37.8,1.088],[s?466:481,s?626:558,s?.042:.139,.225,37,1.168])
   }else if(v.place==='door'){
     glide([468,483,.573,.101,37,1.11],[432,472,.365,-.077,35.6,1.02]);
     if(t>2.25&&v.sent<1){v.sent=1;innUI.foot('lamp4')}
   }else if(v.place==='fire'){
     glide([s?516:526,222,-1.36,-.108,28.6,1.163],[s?526:539,206,-1.672,-.16,29,1.083]);
     if(t>1.66&&v.sent<1){v.sent=1;loft.act('embers',jump,()=>{})}
   }else if(v.place==='window'){
     let x=s?518:523,z=s?203:191,a=s?-.249:-.162;
     glide([x-2.2,z+2.4,a+.077,-.216,32,1.098],s?[521,218,-.249,.013,31.8,1.215]:[x,z,a-.039,.056,31.8,1.101]);
     if(t>1.71&&v.sent<1){v.sent=1;loft.act('refill',jump,()=>{})}
     if(t>6.02&&v.sent<2){v.sent=2;loft.act('sash',jump,()=>{})}
   }else if(v.place==='bridge'){
     glide([681,1173,-.092,-.111,36,1.124],[686,1077,s?-.555:-.431,.062,35.5,1.109])
   }else if(v.place==='float'){
     let turn=s?-.696:-.861;
     glide([o.x,o.z,turn-.06,-.253,31.5,1.096],[o.x,o.z,turn+.056,.181,37,1.112]);
     cam.pitch=reduced?.071:-.2+.379*ease(4.33,8.03);
     if(v.sent<3&&t>[.93,2.66,4.46][v.sent]){
       let c=lakeWorld.where(cam,v.sent)||lakeWorld.where(null);
       lakeWorld.release(c,true,++v.sent)
     }
   }else if(v.place==='drift'){
     let b=lakeWorld.boat;
     cam.x=b.x+8*sin(b.yaw);cam.z=b.z+8*cos(b.yaw);cam.y=b.y+29+(reduced?0:.25*sin(tick*2.24));
     cam.yaw=b.yaw+.163*sin(p*3.72);cam.pitch=.083-.141*p;cam.fov=(s?1.296:1.159)-.029*p
   }
   Object.assign(aim,cam);
   let fade=v.shot===0?.68:.523;
   const last=v.shot===v.plan.shots.length-1;
   sel('shutter').style.opacity=String(reduced?0:max(1-ease(.0,fade),last?0:ease(v.duration-.638,v.duration)));
   slug.classList.toggle('appear',v.shot===0&&t>.49&&t<5.47);
   line.style.transform='scaleX('+clamp((v.done+t)/87.27)+')'
 }
 function updateReel(t){
   if(!scenic)return;
   reel.classList.toggle('asleep',!scenic.held&&t-quiet>3370);
   reel.classList.toggle('hush',scenic.hidden||scenic.handing)
 }
 function pauseTour(){
    if(!scenic||scenic.handing)return;
    scenic.held=!scenic.held;statusTour();notice();updateReel(performance.now())
 }
 function skipTour(){
    if(!scenic||scenic.handing)return;
    scenic.held=false;beginShot(scenic.shot+1);notice()
 }
 function filmSound(){
    if(!scenic)return;
    toggleMusic();statusTour()
 }
 function tourKey(e){
   if(!scenic)return false;
   const k=e.code;
   if(k==='Tab'||(k==='Enter'||k==='Space')&&e.composedPath()[0]?.tagName==='BUTTON')return false;
   if(k==='KeyG'||k==='KeyV'||/^Key[WASD]$/.test(k)){cancelTour();return false}
   e.preventDefault();e.stopImmediatePropagation();notice();if(e.repeat)return true;
   if(k==='Escape')takeOver();
   else if(k==='Space')pauseTour();
   else if(k==='KeyP')photo();
   else if(k==='KeyM')filmSound();
   else if(k==='ArrowRight')skipTour();
   else if(k==='KeyH')scenic.hidden=!scenic.hidden;
   else if(k==='KeyF')full();
   return true
 }
 for(let [key,action]of [['reelhold',pauseTour],['reelskip',skipTour],['reelsound',filmSound],['reelshot',photo],['free',takeOver]]){
  sel(key).onclick=e=>{if(!scenic||!active)return;notice();action();e.currentTarget.blur()}
 }


 
// 由单独的入口进入。相机真的落在船上，不写入收集数，也不更改正常环景的出生点。
function startPrelude(){
  const page=sel('overture'),oldTitle=document.title,go=sel('embark'),walk=sel('ramble'),map=sel('frontmap'),tune=sel('frontsound');
  const prevPlay=playing;
  let tx=0,ty=0,px=0,py=0,t=0,off=false;
  function refresh(){
    const audible=band.on&&!band.locked;
    icon('frontsound',audible?'music':'mute',audible?'关闭原声 · M':'开启原声 · M',audible)
  }
  function pose(dt){
    t+=dt;
    const portrait=innerWidth<=innerHeight,slim=innerWidth/innerHeight<.65;
    const b=lakeWorld.boat,f=reduced?0:1,x=1-exp(-dt*1.37);
    px+=(tx-px)*x;py+=(ty-py)*x;
    const look=f*(sin(.203*t)*.038+px*.039);
    cam.x=b.x+10*sin(b.yaw);cam.z=b.z+10*cos(b.yaw);
    if(portrait){cam.x-=cos(b.yaw)*3.4;cam.z+=sin(b.yaw)*3.4}
    cam.y=b.y+(portrait?28.85:28.2)+f*.25*sin(t*1.47);
    cam.yaw=portrait?(slim?-.646:-.608)+look*.49:b.yaw+Math.atan(.342*min(2.1,innerWidth/innerHeight))+.056+look;
    cam.pitch=(portrait?-.139:.146)+f*(sin(t*.304)*.018+py*.028);
    cam.fov=(portrait?1.31:1.12)+f*(.05*exp(-t*.31)+.006*cos(.19*t));
    Object.assign(aim,cam)
  }
  function end(){
    if(!welcome)return;
    welcome=null;page.hidden=true;lakeWorld.title(false);
    document.title=oldTitle;cover(false);clearKeys();silence();notice();playing=prevPlay;
    canvas.focus({preventScroll:true});
    try{const u=new URL(location.href);const params=new URLSearchParams(u.hash.slice(1));params.delete('overture');u.hash=params.toString();history.replaceState(history.state,'',u.href)}catch{}
  }
  function roam(){
    if(off||ui.busy())return;
    off=true;band.effect('wave',.135,1.14);
    shiftView(()=>{
      end();mark(0);how.textContent=coarse?'滑动环视　·　摇杆行走　·　点问路找出口':'拖动环视　·　WASD 或点地面走动　·　按 N 问路';
      helpTime=performance.now()+4750;how.classList.remove('hide')
    },731)
  }
  function begin(){
    if(off||ui.busy())return;
    band.effect('Chime1',.127,.95);
    if(ui.onward('EDGE')){off=true;setTimeout(()=>{off=false},980)}
  }
  function key(e){
    const k=e.code;
    if(k==='KeyG'||k==='Tab'&&ui.busy())return;
    if((k==='Enter'||k==='Space')&&e.composedPath()[0]?.tagName==='BUTTON')return;
    e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
    if(k==='Escape'||k==='KeyV')roam();
    else if(k==='Enter'||k==='Space')begin();
    else if(k==='KeyM'){toggleMusic();refresh()}
    else if(k==='KeyP')photo();
    else if(k==='KeyF')full();
    else if(k==='Tab'){
      const nav=[go,walk,tune,map],i=nav.indexOf(root.activeElement);
      nav[i<0?0:(i+nav.length+(e.shiftKey?-1:1))%nav.length].focus()
    }
  }
  page.onpointermove=e=>{if(e.pointerType==='mouse'){tx=.5-e.clientX/innerWidth;ty=.5-e.clientY/innerHeight}};
  page.onpointerleave=()=>tx=ty=0;
  go.onclick=begin;walk.onclick=roam;map.onclick=()=>ui.map();tune.onclick=()=>{toggleMusic();refresh();tune.blur()};
  welcome={key,pose,refresh,end};
  clearKeys();halt();silence();cover(true);page.hidden=false;document.title='星灯夜游 · 木莲湖畔';
  lakeWorld.title(true);lightStage=2;night=1;dusk=0;wet=false;rain=0;playing=true;
  band.weather(0);refresh();pose(0);render(0,true)
}

 return {get worldHour(){return worldHour()},get atDawn(){return worldHour()===0&&(morningLight()||dawnMorning)},get mixState(){
    const k=active&&district?.key,d=district?district.forward(cam.x,cam.z):0;
    const lane=district?.room&&!district.dawn&&d<20?'':k;
    tuneChimes();return {lane,soften:dawnQuiet,levels:dialValues(),only:localSoundOnly(),stream:lane==='PINES'?clamp(1-abs(district.local(cam.x,cam.z)[1]-670)/390):0,
        menu:!!partyPanel&&partyPanel!==roomTone,reading:!!pageKey,dormant:staging||held,playing:!!mini||!!scenic}
   },openOriginal:openNative,openAlbum,launchWay,profile:personCard,isWalkingWith:k=>active&&!focused&&(together(k)||meetCurrent?.key==='laps')&&!boat()&&!upstairs(),hidePanel:partyClose,get inDialog(){return isDialog()},get stamps(){return Object.keys(record)},focus:facePerson,resume,get region(){return district?.key||null},get location(){return district?.local(cam.x,cam.z)},get room(){return id},get party(){return getParty()},get prepared(){return prepared},get warming(){return staging},get face(){return active&&focused?focused.k:-1},get way(){return heading?.key},get nearby(){return nearRoad?.key},enter,exit,playTour,cancelTour,get onTour(){return !!scenic},get greeting(){return !!welcome},silence,seatTea,ready,toggle,ride,jump,release,direct,labels,get active(){return active},get position(){return{...cam}},get current(){return current},get flat(){return flat},get touring(){return auto},get interaction(){return hot?.key},get disabled(){return glitch},get sights(){return stops.map(x=>x.name)}}
}

;
function streetPack(){return {"markup":"<style>:host{all:initial;font:14px/1.5 \"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",system-ui,sans-serif;--paper:#fff5dd;--sun:#ffda93;--near:max(23px,max(env(safe-area-inset-left),var(--outer-left,0px)));--far:max(23px,max(env(safe-area-inset-right),var(--outer-right,0px)));--base:max(23px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));--top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));--title:\"Songti SC\",STSong,\"Noto Serif CJK SC\",serif;display:block;position:fixed;inset:0;z-index:10;background:#0d1d27;overflow:hidden;color:var(--paper);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n*{box-sizing:border-box}:host([hidden]),[hidden]{display:none!important}\nbutton{font:inherit;letter-spacing:.065em;border:0;padding:0;background:none;color:inherit;display:flex;align-items:center;justify-content:center;outline:none;cursor:pointer;gap:6px;transition:background-color .22s,color .22s,opacity .22s,transform .16s;flex:none;touch-action:manipulation}\nbutton:active{transform:scale(.953)}\nbutton:focus-visible{outline:2px solid var(--sun);outline-offset:3px}\nbutton>*{pointer-events:none}\nsvg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}\np,h2,h3,hr{margin:0}\n#pan,#shutter,.trim{position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline:none}\n#pan{cursor:grab}\n#pan:active{cursor:grabbing}\n#shutter{background:#0e1a22;z-index:2;pointer-events:none;opacity:0}\n.trim{pointer-events:none;transition:opacity .54s;background:linear-gradient(180deg,#000c162e,transparent 18%,transparent 78%,#000a1426)}\n.trim>*{position:absolute}\nnav,#list,#stick{pointer-events:auto}\n:host(.bare) .trim{opacity:0}\n:host(.bare) .trim *{pointer-events:none}\n.trim header{left:calc(var(--near) + 4px);top:var(--top);text-shadow:0 1px 6px #111821b5,0 1px 11px #001017a3,0 1px 2px #0809158c}\nheader h2{font:600 25px/1.48 var(--title);letter-spacing:.145em}\nheader p{display:flex;align-items:center;gap:9px;font-size:11px;letter-spacing:.145em;color:#ffebb7}\nheader p i{width:20px;height:1px;background:#ecc67b}header p b{transform:rotate(45deg);width:4px;height:4px;background:#f7cb7d}\n.glass,#cue,#whose{border:1px solid #ffe7af47;background:linear-gradient(145deg,#213432de,#101c20dc);color:var(--paper);-webkit-backdrop-filter:blur(17px);backdrop-filter:blur(17px);box-shadow:0 3px 20px #09191c35,inset 0 0 0 1px #ffffff04;text-shadow:0 1px 4px #0309138a}\n#walknav,#optics,#actions{display:flex;align-items:center;white-space:nowrap;bottom:var(--base);border-radius:30px;padding:4px;gap:1px;font-size:13px}\n#walknav{left:var(--near)}\n#optics{right:var(--far)}\nnav button,#ok{height:37px;min-width:37px;border-radius:24px}\nnav hr{width:1px;height:17px;background:#ffefc534;border:0;margin:0 4px}\nnav button[aria-pressed=true],nav button[aria-expanded=true]{background:#e0cc881a;color:var(--sun)}\n#here{padding:0 8px;font-size:13px}\n#here strong{font-weight:550;letter-spacing:.125em}\n#here .compass{stroke-width:1.5;color:var(--sun);width:21px;height:21px}\n#bearing{transform-origin:12px 12px}\n#here .caret{width:12px;opacity:.81;margin:0 1px}\n#cruise{padding:0 11px 0 8px}\n#cruise svg{width:18px}\n#list{left:var(--near);bottom:calc(var(--base) + 59px);border-radius:19px;width:248px;padding:7px;max-height:calc(100dvh - 156px);overflow:auto;scrollbar-width:thin}\n#list button{padding:0 12px;justify-content:space-between;width:100%;height:42px;border-radius:12px;font-size:14px}\n#list small{font-size:11px;letter-spacing:.045em;color:#f6e5c0bd}\n#list button[aria-current=true]{color:var(--sun);background:#ffc9701c}\n#actions{left:50%;transform:translateX(-50%);gap:10px;padding:0}\n#actions button{height:46px;padding:0 19px;font-weight:530;letter-spacing:.12em}\n#actions button svg{width:19px;height:19px}\n.special{box-shadow:0 2px 16px #00151a42,inset 0 1px #fff6bcad;background:linear-gradient(123deg,#ffebbc,#f0bb70);color:#422d1d;text-shadow:none}\n#lotus i{display:flex;align-items:center;gap:4px;margin:0 1px 0 3px}\n#lotus em{width:6px;height:6px;transform:rotate(45deg);border:1px solid #73512998;border-radius:1px}\n#lotus .on{background:#69411d;box-shadow:0 0 4px #ffdb88}\n#how,#cue,#whose{font-size:12px;letter-spacing:.083em;white-space:nowrap;line-height:1.65;pointer-events:none;border-radius:14px}\n#how,#cue{max-width:85vw;width:max-content;white-space:normal;bottom:calc(var(--base) + 62px);left:50%;transform:translateX(-50%);padding:6px 15px;text-align:center;transition:opacity .63s}\n#whose{padding:6px 12px}#how.hide{opacity:0}\n#learn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:23px;background:linear-gradient(141deg,#203b36f5,#112224fa);width:min(367px,90vw);max-height:85dvh;padding:23px 27px 24px;overflow:auto}\n#learn h3{font:600 23px/1.4 var(--title);letter-spacing:.11em}#learn p{color:#f6d49d;font-size:13px;line-height:1.9;margin:9px 0 11px}#learn div{display:flex;justify-content:space-between;line-height:2.58;border-bottom:1px solid #faedd519;font-size:12px}#learn div span{color:#efe6cb}#learn small{display:block;text-align:center;margin-top:15px;font-size:12px;color:#fbe0ac}#ok{position:absolute;top:17px;right:16px}\n#stick{display:none;width:85px;height:85px;bottom:calc(var(--base) + 65px);left:var(--near);background:#13212152;border-radius:50%;border:1px solid #fff0ba62;touch-action:none;box-shadow:inset 0 0 16px #0210153d}\n#stick b{position:absolute;width:32px;height:32px;border:1px solid #fff1b782;background:#fff5db57;box-shadow:0 3px 11px #07171540;border-radius:50%}\n#stick i{position:absolute;top:9px;width:8px;height:8px;transform:rotate(45deg);border-top:2px solid #fff1bc8c;border-left:2px solid #fff1bc8c}\n:host(.at-sea) #stick{display:none}\n:host(.faint) .trim header,:host(.faint) .trim nav:not(:hover){opacity:.45}\n.trim header,.trim nav{transition:opacity .63s}\n@media(hover:hover){\n nav button:hover,#ok:hover,#list button:hover{background-color:#ead5a222;color:#ffdfa3}\n nav button.special:hover{color:#3f2811;background:#ffe8b1}\n nav button.glass:hover{border-color:#ffe3a081}\n}\n@media(pointer:coarse){#stick{display:flex}}\n@media(max-width:970px){\n :host{--near:max(15px,max(env(safe-area-inset-left),var(--outer-left,0px)));--far:max(15px,max(env(safe-area-inset-right),var(--outer-right,0px)));--base:max(15px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n #actions{bottom:calc(var(--base) + 58px)}\n #actions button{height:40px;font-size:12px;padding:0 15px}\n #how,#cue{bottom:calc(var(--base) + 110px)}\n}\n@media(max-width:625px){\n :host{--top:max(16px,max(env(safe-area-inset-top),var(--outer-top,0px)));--base:max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n header h2{font-size:19px}header p{font-size:10.5px;gap:6px;letter-spacing:.065em}header p i{width:12px}\n #optics,#walknav{padding:3px;gap:0}\n #optics{right:50%;transform:translateX(50%)}\n #walknav{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 51px)}\n #actions{bottom:calc(var(--base) + 105px)}\n #actions button{height:40px}\n #how,#cue{bottom:auto;top:calc(var(--top) + 62px);font-size:11px;letter-spacing:.04em;max-width:92vw;padding:6px 13px}\n #stick{bottom:calc(var(--base) + 152px);width:76px;height:76px}\n #list{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 107px);max-height:calc(100dvh - 217px);z-index:2}\n #list button{height:39px}\n}\n@media(max-height:550px){\n :host{--top:max(11px,max(env(safe-area-inset-top),var(--outer-top,0px)));--base:max(10px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n header h2{font-size:18px}header p{font-size:10px}nav button{height:32px;min-width:32px}#walknav,#optics{gap:0;padding:3px}\n #actions{bottom:calc(var(--base) + 48px)}#actions button{height:35px;padding:0 13px}\n #how,#cue{font-size:11px;bottom:auto;top:13px;max-width:48vw}\n #stick{width:71px;height:71px;bottom:calc(var(--base) + 53px)}\n #list{bottom:calc(var(--base) + 46px);max-height:calc(100dvh - 124px)}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n:host(.at-sea) #walknav hr{display:none}\n#how.hide{visibility:hidden;transition:opacity .3s,visibility 0s .32s}\n#pan:focus{outline:0}\n#list{z-index:3;overscroll-behavior:contain}\n@media(min-width:971px) and (max-width:1040px){\n #actions{gap:7px}#actions button{padding-inline:14px}#optics button{min-width:35px}\n}\n@media(max-width:625px){\n #actions{gap:7px}\n #actions button{padding:0 12px}\n #actions:has(#encounter:not([hidden])):has(#lotus:not([hidden])) button{padding:0 10px}\n}\n@media(max-width:375px){\n #actions:has(#encounter:not([hidden])):has(#lotus:not([hidden])){gap:5px}\n #actions button{gap:4px;letter-spacing:.066em}\n #actions #encounter svg{display:none}\n #actions #lotus i{gap:3px}\n #lotus em{width:5px;height:5px}\n #walknav{padding:2px}\n}\n@media(max-width:343px){\n #actions #boat svg{display:none}\n}\n@media(max-width:625px) and (max-height:550px){\n #actions{bottom:calc(var(--base) + 93px)}#stick{bottom:calc(var(--base) + 137px);width:61px;height:61px}\n #list{bottom:calc(var(--base) + 89px);max-height:calc(100dvh - 159px)}\n #how,#cue{top:calc(var(--top) + 50px);max-width:84vw}\n}\n\n#reel{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:linear-gradient(180deg,#07101b2b 0%,transparent 17%,transparent 77%,#030a172e 100%)}\n#reelnav{position:absolute;right:var(--far);bottom:var(--base);border-radius:24px;pointer-events:auto;display:flex;padding:4px;align-items:center;transition:opacity .66s}\n#reelnav button{height:36px;min-width:39px;border-radius:22px;font-size:12px;letter-spacing:.1em}\n#reelnav button:hover{background:#e6cb8d29;color:#ffdda1}#reelnav #free{color:#ffdfa6;padding:0 12px}\n#reelnav #free:before{content:\"\";height:13px;width:1px;background:#eddec451;position:relative;left:-10px}\n#reelnav svg{width:17px;height:17px}\n#slug{position:absolute;bottom:calc(var(--base) + 15px);left:calc(var(--near) + 16px);opacity:0;text-shadow:0 1px 12px #120e18,0 1px 3px #100e12;transition:opacity .9s,transform 1.95s;transform:translateY(8px)}\n#slug div{display:flex;gap:10px;align-items:center;font-weight:500;color:#ffdb96;letter-spacing:.19em;font-size:12px}\n#slug i{width:22px;height:1px;background:linear-gradient(90deg,transparent,#e6b75d)}\n#slug i:last-child{transform:rotate(180deg)}\n#slug b{width:5px;height:5px;transform:rotate(45deg);background:#ffce79}\n#slug h3{font:600 clamp(28px,3vw,42px)/1.42 var(--title);letter-spacing:.194em;margin-top:5px}\n#reel.asleep #reelnav:not(:hover){opacity:.16}\n#reel.asleep #running{opacity:.39}\n#running{position:absolute;bottom:max(7px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));left:var(--near);right:var(--far);height:2px;background:#f6e4ba22;transition:opacity 1.2s}\n#running i{display:block;height:100%;background:#ffdb8cd4;width:100%;transform-origin:0 0;transform:scaleX(0)}\n#pitchmark{position:absolute;top:var(--top);left:50%;transform:translateX(-50%);padding:7px 18px;border-radius:22px;font-size:12px;background:#0c1f28b5;letter-spacing:.06em;max-width:86vw;width:max-content;text-align:center;color:#ffeac4}\n#reel.hush{opacity:0}#reel.hush *{pointer-events:none}\n#slug.appear{opacity:1;transform:translateY(0)}\n@media(max-width:665px){\n #reelnav{right:50%;transform:translateX(50%);bottom:calc(var(--base) + 9px)}\n #slug{bottom:calc(var(--base) + 87px);left:26px}\n #slug div{font-size:10px}\n}\n@media(max-height:400px){#reelnav button{height:31px;min-width:32px}#slug h3{font-size:24px}#slug div{font-size:9px}}\n\n/* A single, local prompt at the edge of the view. */\n#way{padding:0 11px 0 7px;color:#ffe3a6}\n#way svg{width:17px}\n#way[data-leading]{background:#ffde962c}\n#waypoints,#nearby,#companion,#progress{pointer-events:auto;box-shadow:0 8px 26px #030d1f42,inset 0 0 0 1px #fff1bc0b}\n#waypoints{bottom:calc(var(--base) + 58px);left:var(--near);width:min(305px,92vw);max-height:calc(100dvh - 154px);overflow:auto;overscroll-behavior:contain;padding:10px;border-radius:20px;z-index:4}\n#waypoints p{font:600 17px/1.5 var(--title);letter-spacing:.1em;color:#ffe6ad;padding:5px 10px 9px;margin-bottom:3px;border-bottom:1px solid #ffe5b128}\n#waypoints button{width:100%;padding:10px 8px;border-radius:13px;text-align:left;gap:11px;justify-content:flex-start}\n#waypoints button span{display:grid;gap:4px}\n#waypoints svg,#via svg{color:#ffd48c}\n#waypoints button svg:last-child{margin-left:auto;width:16px}\n#waypoints strong{font:550 14px/1.5 \"PingFang SC\",sans-serif}\n#waypoints small,#remains,#whoJob{color:#eadfc9cc;font-size:11px;letter-spacing:.06em}\n#companion,#nearby,#progress{display:flex;align-items:center;justify-content:center;left:50%;transform:translateX(-50%);gap:11px;border-radius:26px;white-space:nowrap;max-width:calc(100vw - 22px);width:max-content;letter-spacing:.075em}\n#nearby,#progress{bottom:calc(var(--base) + 63px);padding:5px 6px 5px 16px}\n#nearby{animation:signIn .24s ease-out both}\n@keyframes signIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0 0}}\n#via,#options{display:flex;align-items:center;justify-content:center;gap:7px}\n#via{font-size:12px;color:#ffe7b4}\n#via svg{width:17px}\n#options button,#stopWay,#meet{height:36px;border-radius:21px;padding:0 13px;font-size:13px;font-weight:530;color:#ffe0a8;border:1px solid #f7cf8452;background:#f8c26514}\n#options svg,#meet svg{width:15px}\n#options button:first-child,#meet{color:#402c19;background:linear-gradient(128deg,#fff0bf,#f1bf71);text-shadow:none;box-shadow:inset 0 1px #ffe5a7}\nkbd{font:600 11px/17px system-ui;border:1px solid #784b2680;border-radius:5px;width:18px}\n#roadDismiss,#unfocus{width:32px;height:34px;border-radius:18px;color:#ffe9bf}\n#progress{padding-left:19px;font-size:13px}\n#progress i{width:7px;height:7px;transform:rotate(45deg);background:#ffd68e;box-shadow:0 0 11px #ffda9e}\n#companion{bottom:calc(var(--base) + 68px);padding:9px 9px 9px 22px;gap:14px;border-radius:21px;min-height:66px}\n#companion>div{display:grid;gap:1px;min-width:78px;white-space:normal;overflow-wrap:anywhere}\n#whoName{font:600 19px/1.35 var(--title);letter-spacing:.12em}\n#whoJob:empty{display:none}\n#meet{height:39px;font-size:14px;padding-left:18px}\n:host(.meeting) #actions,:host(.meeting) #how,:host(.meeting) #cue,.trim:has(#waypoints:not([hidden])) :is(#actions,#how,#stick),.trim:has(#list:not([hidden])) :is(#actions,#stick,#companion),.trim:has(#progress:not([hidden])) :is(#encounter,#how),.trim:has(#nearby:not([hidden])) :is(#how,#cue){display:none}\n#waypoints button:hover,#roadDismiss:hover,#unfocus:hover,#stopWay:hover{background:#f8cf8526}\n#options button:hover,#meet:hover{filter:brightness(1.11)}\n@media(max-width:1150px){\n #actions{bottom:calc(var(--base) + 58px)}\n #nearby,#progress,#how,#cue{bottom:calc(var(--base) + 113px)}\n #companion{bottom:calc(var(--base) + 60px)}\n}\n@media(max-width:690px){\n #waypoints{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 109px);max-height:calc(100dvh - 209px)}\n #way{padding:0 9px 0 6px}\n #walknav{white-space:nowrap;font-size:12px}\n #here{padding:0 5px;font-size:12px}\n #cruise{padding:0 7px}\n #walknav button{gap:4px;min-width:31px}\n #optics{right:50%;transform:translateX(50%)}\n #walknav{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 51px)}\n #actions{bottom:calc(var(--base) + 106px)}\n #nearby,#progress,#how,#cue{bottom:auto;top:calc(var(--top) + 63px)}\n #companion{bottom:calc(var(--base) + 107px);padding:7px 7px 7px 17px;gap:9px;min-height:56px}\n #whoName{font-size:17px}\n #whoJob{font-size:10px}\n #nearby{flex-wrap:wrap;border-radius:19px;padding:7px 11px 10px;min-width:222px;gap:6px}\n #via{width:100%;font-size:11px;line-height:20px}\n #roadDismiss{position:absolute;right:2px;top:0;height:29px}\n #options button{font-size:12px;padding:0 12px}\n #stick{bottom:calc(var(--base) + 154px)}\n :host(.meeting) #stick{bottom:calc(var(--base) + 179px)}\n #list{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 108px)}\n}\n@media(max-width:380px){\n #way span,#here .caret{display:none}\n #way{padding:0 7px}\n #meet{padding:0 10px}\n #walknav button{min-width:29px}\n}\n@media(max-height:550px) and (min-width:691px){\n #nearby,#progress,#how,#cue{top:var(--top);bottom:auto;max-width:calc(100vw - 406px)}\n #nearby{padding:3px 4px 3px 10px;gap:6px}\n #via span{display:none}\n #waypoints{max-height:calc(100dvh - 108px);bottom:calc(var(--base) + 47px)}\n #waypoints button{padding:6px}\n #companion{bottom:calc(var(--base) + 49px);min-height:46px;padding-block:4px}\n #whoName{font-size:16px}\n}\n@media(max-height:550px) and (max-width:690px){\n #waypoints{bottom:calc(var(--base) + 98px);max-height:calc(100dvh - 125px)}\n #nearby,#progress{top:calc(var(--top) + 49px)}\n #stick{bottom:calc(var(--base) + 104px)}\n}\n\n#overture{position:absolute;inset:0;cursor:default;touch-action:manipulation;background:\n radial-gradient(ellipse 49% 68% at 15% 51%,#06102781,transparent),\n linear-gradient(90deg,#06112678 0%,#0811262e 35%,transparent 58%),\n linear-gradient(180deg,#050c1f3b 0%,transparent 17%,transparent 78%,#040c1c3f)}\n#frontnav{position:absolute;right:var(--far);top:var(--top);display:flex;gap:9px}\n#frontnav button{height:41px;font-size:13px;letter-spacing:.135em;gap:8px;border-radius:40px;color:var(--paper);background:#10233392;padding:0 16px}\n#frontnav #frontsound{width:41px;padding:0}\n#frontnav svg{width:17px;height:17px;color:#f1d7a3}\n#verse{position:absolute;left:7.3%;top:48%;width:max-content;text-align:center;transform:translateY(-50%);isolation:isolate;filter:drop-shadow(0 3px 12px #030a2470)}\n#verse h1{font:600 clamp(48px,min(6.15vw,10vh),112px)/1.3 var(--title);letter-spacing:.116em;margin:.055em 0 0 .116em;color:#fffae9;text-shadow:0 0 .34em #ffdea426,0 2px 6px #0c132882}\n#lampmark{display:flex;justify-content:center;align-items:center;color:#ffdfa3;gap:13px;filter:drop-shadow(0 1px 5px #ffcc6029)}\n#lampmark svg{width:clamp(74px,min(8.5vw,13vh),158px);height:auto;stroke-width:1.3}\n#lampmark i{display:block;width:23%;height:1px;background:linear-gradient(to right,transparent,#e0bf79d9);margin-top:7%}\n#lampmark i:last-child{transform:rotate(180deg)}\n#nights{font:500 clamp(12px,min(1.12vw,2.02vh),19px)/1.6 var(--title);letter-spacing:.17em;color:#ffdfa5;display:flex;align-items:center;justify-content:center;gap:.9em;margin-top:.72em;padding-left:.15em;text-shadow:0 1px 5px #010613}\n#nights i{display:block;transform:rotate(45deg);width:.25em;height:.25em;background:#ffdf95}\n#frontactions{display:flex;align-items:center;justify-content:center;gap:clamp(14px,1.18vw,24px);margin-top:clamp(24px,5vh,58px)}\n#frontactions button{border-radius:60px;height:clamp(46px,5.97vh,62px);letter-spacing:.095em;padding:0 clamp(17px,1.64vw,37px);font-size:clamp(14px,1.01vw,19px);gap:.58em}\n#frontactions #embark{background:linear-gradient(135deg,#ffebbe,#f9cf82);color:#493118;box-shadow:inset 0 0 0 1px #fff0be,0 3px 22px #ffc95638}\n#embark b{font-weight:600;letter-spacing:.14em;white-space:nowrap}\n#embark svg{width:1em;height:1em}\n#embark span{font-size:.8em;letter-spacing:.04em;color:#674729;border-left:1px solid #83532170;padding-left:.78em;line-height:1;white-space:nowrap}\n#ramble{background:#07192f8a;border:1px solid #eee3ce87;color:#fff2d6;backdrop-filter:blur(12px);white-space:nowrap}\n#frontactions #ramble svg{width:1.18em;height:1.18em;color:#ffdc9d}\n@media(hover:hover){\n #frontactions button:hover{transform:translateY(-2px)}\n #frontactions #embark:hover{box-shadow:0 0 28px #ffc86f7a;background:#ffe5a8}\n #frontactions #ramble:hover,#frontnav button:hover{background:#57442bca;color:#ffeba1}\n}\n@media(min-width:830px) and (max-aspect-ratio:13/10){#verse{left:5.1%}}\n@media(max-aspect-ratio:1/1){\n #overture{background:linear-gradient(180deg,#080c1c1c,transparent 39%,#070f2724 51%,#040d22e6 100%)}\n #verse{left:50%;top:auto;bottom:max(10vh,calc(44px + max(env(safe-area-inset-bottom),var(--outer-bottom,0px))));transform:translateX(-50%)}\n #verse h1{font-size:clamp(43px,11.9vw,85px);text-shadow:0 2px 15px #01122a}\n #lampmark svg{width:clamp(67px,18.3vw,120px)}\n #nights{font-size:clamp(11px,2.99vw,18px);letter-spacing:.107em}\n #frontactions{gap:12px;margin-top:clamp(25px,4.15vh,42px)}\n #frontactions button{height:47px;font-size:14px;padding:0 19px}\n}\n@media(max-width:370px),(max-height:495px){\n #frontactions{gap:11px;margin-top:22px}\n #frontactions button{height:39px;font-size:13px;gap:7px;padding:0 13px}\n #frontnav button{height:35px;padding:0 11px;font-size:12px}\n #frontnav #frontsound{width:35px}\n #frontnav svg{width:16px;height:16px}\n #verse h1{font-size:42px}\n #nights{letter-spacing:.072em;font-size:11px}\n #lampmark svg{width:62px}\n}\n@media(max-height:495px) and (min-aspect-ratio:1/1){#verse{left:5%;top:51%}}\n@media(max-width:302px),(max-height:322px){#embark span{display:none}#lampmark{display:none}}\n@media (prefers-reduced-motion:no-preference){\n #verse>*{animation:constellation .96s cubic-bezier(.3,.75,.24,1) backwards}\n #lampmark{animation-name:lampfade}@keyframes lampfade{from{opacity:0}to{opacity:1}}\n #verse h1{animation-delay:.114s}#nights{animation-delay:.28s}#frontactions{animation-delay:.41s}\n #lampmark g{animation:twinkle 2.7s ease-in-out infinite alternate}\n @keyframes constellation{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:none}}\n @keyframes twinkle{from{opacity:.38}to{opacity:1}}\n}\n\n:host(.starStart) .trim,:host(.inGame) .trim,:host(.companions) .trim{visibility:hidden;opacity:0}\n:host(.starStart) .trim *,:host(.inGame) .trim *,:host(.companions) .trim *{pointer-events:none!important}\n#friendsDock{display:flex;align-items:center;gap:7px;left:var(--near);top:calc(var(--top) + 68px);pointer-events:auto;z-index:1}\n:host(.meeting) #friendsDock,.trim:has(:is(#list,#waypoints):not([hidden])) :is(#friendsDock,#skySpeech,#arrival){visibility:hidden}\n#friendsDock button{border-radius:32px;height:40px;min-width:40px;font-size:12px;position:relative}\n#pair{padding:0 12px 0 6px}\n#pair[data-filled=\"0\"]{padding-inline:14px}\n#pair svg{width:15px;color:var(--sun)}\n.rowFaces,.rowFaces i,#slots,.slot{display:flex;align-items:center}\n.rowFaces i{border-radius:50%;background:#32474b;box-shadow:0 0 0 1px #ceb67b7a;overflow:hidden}\n.rowFaces i+i{margin-left:-5px}\n.rowFaces:empty,#sealCount:empty{display:none}\n#heads canvas,#welcomePals canvas,.velvet canvas,.pickOne img{image-rendering:pixelated}\n#sealCount{position:absolute;background:#ffdc8d;color:#243638;width:16px;height:16px;border-radius:9px;line-height:16px;right:-2px;top:-3px;font:600 11px/16px system-ui}\n#skySpeech{top:calc(var(--top) + 14px);left:50%;transform:translateX(-50%);border:1px solid #ffebb93d;max-width:min(480px,55vw);width:max-content;display:flex;align-items:baseline;gap:12px;line-height:1.65;letter-spacing:.05em;color:#fff7df;padding:11px 20px;background:#0b1923db;border-radius:19px;text-align:left;text-shadow:0 1px 4px #061b24;box-shadow:0 5px 26px #0003;animation:lineUp .35s ease both;pointer-events:none}\n#skySpeech b{color:var(--sun);font-weight:550;flex:none}\n#arrival{top:23%;left:50%;transform:translateX(-50%);width:max-content;display:flex;align-items:center;justify-content:center;gap:18px;color:#fff5d9;text-shadow:0 2px 9px #081620,0 1px 25px #081620,0 1px 4px #081620;font:600 clamp(21px,3vw,34px)/1.45 var(--title);letter-spacing:.22em;animation:risePlace 3.1s ease both}\n#arrival i{display:block;width:52px;height:1px;background:linear-gradient(90deg,transparent,#ffe7a9)}\n#arrival i:last-child{transform:scaleX(-1)}\n#together{border-radius:22px;padding:0 14px;height:38px;font-size:13px}\n/* A clear view of the whale stays open on the right. */\n#beginStory{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,#040e21e8 0%,#091932a6 24%,#07122822 47%,transparent 66%),linear-gradient(0deg,#040e2199,transparent 27%,transparent 84%,#040e2144);animation:faint .68s ease;--edge:clamp(30px,6vw,120px)}\n#introType{position:relative;padding-left:var(--edge);align-self:flex-start;display:flex;flex-direction:column;align-items:flex-start;color:#fff0ca;text-shadow:0 3px 27px #04152b,0 1px 4px #09152c;animation:emerge 1.12s ease both}\n#introTop{display:flex;justify-content:space-between;position:absolute;inset:var(--top) var(--far) auto var(--near);align-items:center;gap:16px}\n#introTop>span{display:flex;align-items:center;gap:10px;font-size:12px;color:#f5dbac;letter-spacing:.25em;text-shadow:0 1px 5px #041b29}\n#introTop i{width:7px;height:7px;border:1px solid #ffda93;transform:rotate(45deg);margin-left:8px;box-shadow:inset 0 0 0 1px #142233,0 0 13px #ffd993;background:#ffdf9e}\n#earlySound{width:46px;height:46px;border-radius:50%;background:#09183280}\n.skySigil{width:157px;height:auto;stroke-width:1.22;color:#f9cd87;filter:drop-shadow(0 1px 8px #ffb75866)}\n#introType h1{font:600 clamp(48px,6.8vw,112px)/1.38 var(--title);margin:12px 0 8px -.035em;letter-spacing:.107em;white-space:nowrap}\n#introType p{font:400 clamp(14px,1.32vw,19px)/1.7 var(--title);color:#fff3cf;letter-spacing:.13em}\n#welcomePals{display:flex;align-items:center;gap:20px;padding:clamp(22px,5vh,56px) 0 19px;font-size:13px}\n#welcomePals button{letter-spacing:.09em;text-shadow:0 1px 5px #0c161d;color:var(--paper)}\n#welcomePals canvas{border-radius:50%;background:#10213280;border:1px solid #f9ce886e;box-shadow:0 2px 12px #06132290}\n.startButtons{display:flex;gap:13px}\n.startButtons button{font-size:15px;height:50px;padding:0 26px;border-radius:32px;letter-spacing:.125em;gap:13px;white-space:nowrap}\n.startButtons .special{font-weight:600;padding-inline:29px;box-shadow:0 0 21px #ffcc7f22,inset 0 1px #fff5cd}\n.startButtons .glass{background:#142239a8;border-color:#f1d69c77}\n#introFoot{position:absolute;bottom:calc(var(--base) + 6px);left:var(--edge);display:flex;align-items:center;gap:15px;color:#eae7dacc;font-size:12px;letter-spacing:.116em;text-shadow:0 2px 6px #071325}\n#introFoot i{height:3px;width:3px;border-radius:50%;background:#ffdc96b8}\n.velvet{position:absolute;inset:0;z-index:7;display:grid;place-items:center;background:#06152488;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);padding:var(--top) var(--far) var(--base) var(--near);animation:faint .17s ease both;--line:#e5c98938;--muted:#becdc8;--tint:#eed297}\n.velvet article{background:radial-gradient(ellipse at top right,#31424588,transparent 65%),linear-gradient(135deg,#102433fa,#101f2dfc);border:1px solid #e5c98961;border-radius:26px;width:min(880px,100%);max-height:100%;padding:25px 29px;box-shadow:0 24px 92px #031422a8,inset 0 0 0 5px #172b38,inset 0 0 0 6px #e7d49810;min-height:0;min-width:0;overflow:hidden;animation:emerge .28s ease both}\n.velvet header,.velvet footer,.journalActions,#activity header{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.velvet header{grid-area:h}\n.velvet header small,#actMark{display:block;color:var(--sun);font-size:11px;letter-spacing:.19em}\n.velvet h2{letter-spacing:.14em;font:600 27px/1.4 var(--title)}\n.xBtn{height:38px;width:38px;border-radius:100%;border:1px solid #ffedb733;background:#c5eafa07}\n.velvet footer{grid-area:f;padding-top:17px;border-top:1px solid var(--line)}\n.velvet :where(footer,.journalActions,#personActions) button{height:41px;padding:0 22px;border-radius:30px}\nbutton:disabled{opacity:.44;cursor:default}\n#buddies article{display:grid;height:min(682px,100%);grid-template-columns:minmax(0,1.54fr) minmax(234px,1fr);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:\"h h\" \"a b\" \"f f\";gap:17px 26px}\n#slots{margin-left:auto;gap:9px;margin-right:15px}\n#slots button{width:46px;height:46px;border:1px dashed #e4c07861;border-radius:50%;background:#0a1a2866;overflow:hidden;color:#f5d69d;font-size:20px}\n#slots button:has(canvas){border-style:solid;background:#ab865d2e}\n.leftBook{grid-area:a;display:flex;flex-direction:column;gap:13px;min-height:0;min-width:0}\n.findFriend{display:flex;align-items:center;padding:0 16px;gap:12px;min-height:41px;border-radius:14px;background:#040e1870;border:1px solid #e5d6ad22;box-sizing:border-box}\n.findFriend svg{color:#dbd4ba;width:16px}\n#findFriend{background:none;outline:none;color:var(--paper);border:0;width:0;flex:1;min-width:0;font:14px/1.3 inherit;line-height:1.4;font-family:inherit;font-size:14px;user-select:text;-webkit-user-select:text}\n.findFriend:focus-within{border-color:#e6ca85a1}\n#findFriend::placeholder,.findFriend small{color:#b0bfbd;letter-spacing:.09em;font-weight:400}\n#gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(69px,1fr));grid-auto-rows:max-content;align-content:start;gap:6px;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#928568 #07182344;touch-action:pan-y;min-height:0;padding:1px 3px 4px 0;overscroll-behavior:contain;flex:1}\n#gallery button{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;min-width:0;overflow:hidden;text-align:center;border-radius:13px;color:#edecde;font-size:12px;border:1px solid #bcd7da0f;background:linear-gradient(25deg,#a4cbe906,#bbcbbf12);height:81px;padding:0 3px;position:relative}\n#gallery button[aria-current=true]{border-color:#f5d89f;box-shadow:inset 0 0 17px #ffd27f17;background:#e6ac5326;color:var(--sun)}\n#gallery button[aria-pressed=true]::before{content:\"\";width:6px;height:6px;position:absolute;top:8px;right:8px;background:var(--sun);box-shadow:0 0 8px var(--sun);transform:rotate(45deg)}\n#gallery i{width:48px;display:flex;justify-content:center;overflow:hidden}\n#gallery span{white-space:nowrap;width:100%;overflow:hidden;text-overflow:ellipsis;letter-spacing:.035em}\n#gallery.none:after{content:\"换个名字试试\";grid-column:1/-1;text-align:center;color:var(--muted);font-size:13px;padding-top:24px}\n.rightBook{grid-area:b;display:flex;align-items:center;flex-direction:column;justify-content:space-between;min-width:0;min-height:0;padding:7px 10px 14px;background:radial-gradient(ellipse at 50% 25%,#4b9f9a3b,transparent 58%),linear-gradient(#86dbda0d,#10253400);border:1px solid #d4e7e216;border-radius:17px;gap:9px;overflow:auto;touch-action:pan-y}\n#stand{position:relative;flex:1;min-height:86px;width:100%;display:flex;align-items:center;justify-content:center;padding:0;overflow:hidden}\n#stand:before{content:\"✦   ✧\";color:#ffe49f88;letter-spacing:4em;position:absolute;top:17%;left:3%;right:3%;font:20px/1 var(--title);transform:rotate(19deg);text-shadow:74px -16px 4px #fff9cc66}\n#standee{position:absolute;width:auto;height:min(100%,222px);max-width:118%;object-fit:contain;animation:floatPals 4.8s ease-in-out infinite;filter:drop-shadow(0 7px 5px #0004)}\n#stand .floor{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:49%;height:9%;border-radius:50%;border:1px solid #d8c98d33;background:#00101942}\n.friendBio{width:100%;padding:0 9px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:9px}\n.friendName{display:flex;align-items:baseline;justify-content:center;gap:9px;flex-wrap:wrap}\n#friendName{font:600 24px/1.3 var(--title);letter-spacing:.09em}\n#friendJob,#wardrobe small{color:#dec891;font-weight:400;letter-spacing:.12em;font-size:12px}\n#wardrobe{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}\n#wardrobe button{font-size:12px;border-radius:18px;border:1px solid var(--line);height:27px;padding:0 10px;letter-spacing:.05em;color:#cedcda}\n#wardrobe button[aria-pressed=true]{background:#fbe2ae28;color:var(--sun);border-color:#e9cd8b7a}\n#friendWords{font-size:14px;line-height:1.7;letter-spacing:.055em;min-height:48px;color:#e4e8df}\n#personActions{display:flex;justify-content:center;gap:9px;width:100%}\n#personActions button{font-size:13px;padding:0 17px}\n#unpair{margin-right:auto;padding-left:2px;color:#c3ccc6;font-size:13px}\n#letsGo{min-width:142px}\n#portraitTogether{color:#eed198}\n#journal article{width:min(629px,100%);display:flex;flex-direction:column;gap:16px}\n#journalList{overflow:auto;min-height:0;overscroll-behavior:contain;touch-action:pan-y}\n#journalList button{position:relative;padding:13px 10px 13px 2px;gap:14px;width:100%;text-align:left;border-bottom:1px solid #ffda931e;letter-spacing:.04em;justify-content:flex-start}\n#journalList i{width:38px;height:38px;border:1px solid #fff2cf33;border-radius:50%;display:grid;place-items:center;color:#f1cd88aa;flex:none}\n#journalList .signed i{border:2.6px double #efa777cf;background:#923e292e;color:#ffba8e;font:600 21px/1 var(--title);transform:rotate(-12deg);border-radius:12px}\n#journalList strong{display:block;letter-spacing:.06em;font:600 16px/1.55 var(--title)}\n#journalList small{display:block;color:var(--muted);letter-spacing:.04em;font-size:12px;line-height:1.56;margin-top:3px}\n#journalList span{margin-left:auto;font-size:12px;color:var(--sun);flex:none}\n#journalLine{font-size:13px;color:#efd4a0;line-height:1.6}\n.journalActions{justify-content:center}\n#memo article{display:flex;align-items:center;justify-content:center;gap:13px;flex-direction:column;width:max-content;max-width:100%;padding:16px;border-radius:18px}\n#memo article>div{max-width:100%;min-height:0;display:grid;place-items:center}\n#memo #film{display:block;max-width:100%;width:auto;max-height:calc(100dvh - var(--top) - var(--base) - 110px);height:auto;object-fit:contain;image-rendering:auto;user-select:auto;-webkit-user-select:auto;touch-action:manipulation}\n#memo footer{padding:0;border:0;justify-content:center;gap:10px}\n#activity{position:absolute;z-index:6;bottom:max(var(--base),5vh);left:50%;transform:translateX(-50%);width:min(438px,calc(100% - var(--near) - var(--far)));border-radius:23px;padding:17px 24px 22px;box-shadow:0 24px 68px #020a1988,inset 0 0 0 4px #e3cf9b05;background:linear-gradient(145deg,#152c3de5,#0f1e2ff0);backdrop-filter:blur(19px);-webkit-backdrop-filter:blur(19px);border-color:#f7d99b63;animation:lineUp .37s ease both;text-align:center}\n#activity header{margin-bottom:2px}\n#stopGame{height:30px;width:30px}\n#stopGame svg{width:15px}\n#actName{font:600 25px/1.46 var(--title);letter-spacing:.11em;color:#fff4db}\n#actText{font-size:14px;line-height:1.6;letter-spacing:.06em;margin-top:7px;color:#f9e8c9}\n#choices,#actSteps{display:flex;align-items:stretch;justify-content:center;gap:10px;margin-top:18px}\n#choices:empty,#actSteps:empty{display:none}\n#actSteps i{height:4px;width:23px;border-radius:4px;background:#ffe9b533;transition:background .16s}\n#actSteps .lit{background:#ffd08a;box-shadow:0 0 10px #ffd89083}\n.pickOne{border-radius:15px;flex:1;min-width:0;min-height:56px;border:1px solid #ffdd9738;background:linear-gradient(#49666974,#49666925);font-size:15px;display:flex;flex-direction:column;padding:11px 5px;letter-spacing:.085em;transform-origin:50% top;gap:5px}\n.pickOne img{width:39px;height:39px}\n.pickOne svg{height:33px;width:33px;stroke-width:1.42}\n.pickOne.note0{color:#b6f7ee;background:linear-gradient(#28626f77,#20576832);border-color:#b0ffe15c}\n.pickOne.note1{color:#ffdf98;background:linear-gradient(#996f3677,#b6854826);border-color:#ffd2846e}\n.pickOne.note2{color:#dccaff;background:linear-gradient(#6759986e,#4d377533);border-color:#d2abff63}\n#activity[data-kind=\"SUPPER\"] .pickOne{font-size:13px}\n#fireflies{position:absolute;inset:0;z-index:5;overflow:hidden;touch-action:none;background:radial-gradient(ellipse at 50% 38%,#04233908,#030d2399)}\n#fireflies[data-kind=\"star\"]{background:linear-gradient(0deg,#08132840,#08132844 66%,#050c24a8)}\n#fireflies>svg{position:absolute;inset:0;width:100%;height:100%;display:block;stroke-width:.25;stroke:#fbf0be;filter:drop-shadow(0 0 5px #ffe394)}\n#fireflies button{border-radius:50%;position:absolute;width:68px;height:68px;display:grid;place-items:center;margin:-34px 0 0 -34px;outline-offset:-7px;background:radial-gradient(circle,#66c5ee36,transparent 70%);color:#89cbff}\n#fireflies button svg{width:24px;height:24px;fill:currentColor;stroke:currentColor;filter:drop-shadow(0 0 11px #8cddff)}\n#fireflies button.active,#fireflies button.link{background:radial-gradient(circle,#ffca697d,transparent 69%);color:#ffffcd;opacity:1}\n#fireflies .active svg{width:32px;height:32px;filter:drop-shadow(0 0 10px #ffb945)}\n#fireflies button.active:after,#fireflies b{content:\"\";display:block;position:absolute;inset:6px;border-radius:50%;border:1px solid #ffe287cc;animation:beckon 1.83s ease infinite}\n#fireflies[data-kind=\"fly\"] button{background:radial-gradient(closest-side,#faffaa 3%,#f9ff80a1 19%,#d5ff4936 53%,transparent);animation:flyLight 4.5s ease-in-out infinite alternate}\n#fireflies i{display:block;border-radius:50%;background:#ffffb9;box-shadow:0 0 7px #fffede,0 0 19px #fffda9;width:12px;height:14px}\n#fireflies em,#fireflies em:after{position:absolute;display:block;width:16px;height:8px;background:#ffffd4ce;border-radius:100%;content:\"\"}\n#fireflies em{transform:translate(-9px,-6px) rotate(34deg)}\n#fireflies em:after{transform:translate(14px,-10px) rotate(-68deg)}\n#fireflies[data-kind=\"fly\"] button:disabled{opacity:0;pointer-events:none}\n@keyframes faint{from{opacity:0}to{opacity:1}}\n@keyframes lineUp{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}\n@keyframes risePlace{0%{opacity:0;transform:translate(-50%,11px)}18%,68%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-5px)}}\n@keyframes emerge{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:translateY(0)}}\n@keyframes flyLight{0%{transform:translate(-12px,2px)}35%{transform:translate(15px,-19px)}70%{transform:translate(22px,-5px)}100%{transform:translate(-4px,-28px)}}\n@keyframes beckon{0%{opacity:.97;transform:scale(.56)}100%{opacity:0;transform:scale(1.27)}}\n@keyframes floatPals{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}\n@media(hover:hover){\n .velvet button:not(:disabled):hover,#friendsDock button:hover,.startButtons button:hover,.pickOne:hover,#earlySound:hover{filter:brightness(1.15);border-color:#ffde93b3}\n #gallery button:hover,#journalList button:hover,.xBtn:hover{background-color:#ffe2b410}\n #welcomePals button:hover{color:#ffdc8b;transform:translateY(-2px)}\n}\n@media(max-width:930px){\n #skySpeech{max-width:45vw;top:var(--top);font-size:13px;gap:10px}\n #buddies article{gap:13px 15px;grid-template-columns:minmax(0,1.44fr) minmax(224px,1fr);padding:19px 20px}\n .startButtons button,.startButtons .special{height:46px;font-size:14px;padding:0 21px}\n}\n@media(max-width:740px),(max-aspect-ratio:9/10){\n #friendsDock{top:calc(var(--top) + 54px);gap:6px}\n #friendsDock button{height:36px;min-width:36px;font-size:11px}\n #pair{gap:5px;padding:0 9px 0 5px}\n #heads canvas{max-width:26px;max-height:26px}\n #friendsDock #pairName:not(:first-child){letter-spacing:.025em}\n #skySpeech{top:calc(var(--top) + 104px);max-width:calc(100vw - 38px);padding:10px 15px;line-height:1.55}\n #arrival{top:32%;gap:10px}#arrival i{width:30px}\n #companion{gap:7px}\n #companion>div{min-width:63px}\n #together{font-size:12px;padding:0 9px;height:34px}\n #activity{padding:13px 16px 18px;border-radius:20px;bottom:calc(var(--base) + 13px)}\n #choices{gap:7px}\n .pickOne{font-size:14px;letter-spacing:.04em}\n #actText{font-size:13px}\n #actName{font-size:22px}\n #actMark{font-size:10px}\n #memo footer button{padding:0 15px;font-size:13px}\n}\n@media(max-width:680px) and (orientation:portrait),(max-aspect-ratio:9/10){\n #beginStory{justify-content:flex-end;align-items:center;background:linear-gradient(0deg,#040c20f6 0%,#071731ca 26%,#07172b12 61%,transparent 80%,#071a344f)}\n #introType{align-self:center;padding:0 10px;align-items:center;margin-bottom:calc(var(--base) + max(54px,7vh));text-align:center}\n #introType h1{font-size:clamp(42px,12.6vw,69px);margin:6px -.15em 4px 0;letter-spacing:.15em}\n #introType p{font-size:14px;letter-spacing:.083em}\n .skySigil{width:125px}\n #introTop span{font-size:11px}\n #earlySound{width:40px;height:40px}\n #welcomePals{gap:18px;padding:18px 0 16px}\n .startButtons{gap:11px}\n .startButtons button,.startButtons .special{font-size:14px;letter-spacing:.08em;height:46px;padding:0 20px;gap:8px}\n #introFoot{left:0;right:0;justify-content:center;font-size:11px;gap:11px}\n}\n@media(max-width:680px) and (min-height:521px){\n .velvet{padding:max(12px,max(env(safe-area-inset-top),var(--outer-top,0px))) 10px max(12px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n .velvet article,#buddies article{padding:16px 15px;gap:13px;border-radius:20px}\n #buddies article{height:min(780px,100%);grid-template-columns:minmax(0,1fr);grid-template-areas:\"h\" \"a\" \"b\" \"f\";grid-template-rows:auto minmax(70px,1fr) auto auto}\n .velvet h2{font-size:22px}\n .velvet header small{font-size:10px}\n #slots{margin-right:3px;gap:5px}\n #slots button{width:41px;height:41px}\n .leftBook{gap:9px}\n .findFriend{min-height:38px}\n #findFriend{font-size:16px}\n #gallery{grid-template-columns:repeat(auto-fill,minmax(57px,1fr));gap:4px}\n #gallery button{font-size:11px;gap:3px;height:70px}\n #gallery canvas{max-height:43px;max-width:43px}\n .rightBook{display:grid;grid-template-columns:minmax(74px,32%) minmax(0,1fr);grid-template-rows:max-content auto;gap:8px 2px;padding:10px 6px;overflow:visible}\n #stand{grid-row:1/3;align-self:stretch;height:100%}\n #standee{max-width:143%}\n .friendBio{gap:6px;text-align:left;align-items:flex-start;padding:0 2px}\n #friendName{font-size:19px}\n #friendJob,#wardrobe small{font-size:11px}\n .friendName,#wardrobe{justify-content:flex-start;gap:5px}\n #wardrobe button{padding-inline:7px;height:25px;font-size:11px}\n #friendWords{min-height:39px;font-size:12px;line-height:1.56;letter-spacing:.02em}\n #personActions{justify-content:flex-start}\n #personActions button{height:34px;font-size:12px;padding:0 12px}\n .velvet footer{padding-top:12px;gap:8px}\n .velvet footer button,.velvet .journalActions button{padding-inline:13px;font-size:13px;height:39px}\n #unpair{padding:0 3px;font-size:12px}\n #letsGo{min-width:93px}\n #portraitTogether{padding:0 7px}\n #journalList button{gap:10px;padding:13px 0}\n #journalList strong{font-size:14px}\n #journalList small{font-size:12px}\n #journalList span{font-size:11px}\n #journalLine{font-size:12px}\n}\n@media(max-height:555px){\n #beginStory{--edge:6vw}\n #introType h1{font-size:clamp(36px,6vw,56px);margin-block:3px}\n #introTop span,.skySigil{display:none}\n #introTop{justify-content:flex-end}\n #earlySound{height:36px;width:36px}\n #introType p{font-size:13px}\n #welcomePals{padding:14px 0}\n #introFoot{bottom:12px;font-size:10px}\n .startButtons button,.startButtons .special{font-size:13px;height:40px;padding-inline:17px}\n .velvet{padding:8px max(10px,max(env(safe-area-inset-right),var(--outer-right,0px))) 8px max(10px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n .velvet article,#buddies article{padding:11px 16px;gap:8px 14px;border-radius:16px}\n #buddies article{grid-template-columns:minmax(0,1.16fr) minmax(225px,1fr);grid-template-areas:\"h h\" \"a b\" \"f f\";grid-template-rows:auto minmax(0,1fr) auto}\n .velvet h2{font-size:20px}\n .velvet header>div:first-child{display:flex;align-items:center;flex-direction:row-reverse;gap:12px}\n #slots{margin-right:0}\n #slots button,.xBtn{width:34px;height:34px;overflow:hidden}\n .leftBook{gap:7px}\n .findFriend{min-height:33px}\n #gallery{grid-template-columns:repeat(auto-fill,minmax(55px,1fr));gap:4px}\n #gallery button{height:64px;font-size:11px}\n #gallery canvas{max-width:39px;max-height:39px}\n .rightBook{display:grid;grid-template-columns:34% 1fr;grid-template-rows:auto auto;padding:8px;gap:5px}\n #stand{height:100%;grid-row:1/3}\n .friendBio{padding:0 3px;gap:5px;align-items:flex-start}\n #friendName{font-size:17px}\n #friendWords{font-size:12px;line-height:1.45;text-align:left;min-height:auto}\n #wardrobe{justify-content:flex-start}\n #wardrobe button{font-size:11px;padding:0 5px;height:23px}\n #personActions{justify-content:flex-start}\n #personActions button{height:30px;font-size:11px;padding:0 10px}\n .velvet footer{padding-top:8px}\n .velvet :is(footer,.journalActions) button{height:34px;font-size:12px}\n #activity{padding:8px 15px 12px;border-radius:15px;bottom:10px}\n #actName{font-size:18px}\n #actText{font-size:12px;margin-top:2px}\n #choices,#actSteps{margin-top:8px}\n .pickOne{flex-direction:row;min-height:42px;font-size:13px;padding:6px 3px}\n .pickOne svg,.pickOne img{max-height:26px;max-width:26px}\n #activity:is([data-kind=ASTRA],[data-kind=PINES]) #actName{display:none}\n #activity:is([data-kind=ASTRA],[data-kind=PINES]){padding-block:6px 10px}\n #friendsDock{top:calc(var(--top) + 46px)}\n #friendsDock button{height:31px;min-width:31px}\n #skySpeech{font-size:12px;top:var(--top);max-width:42vw;padding:8px 12px}\n #arrival{top:29%}\n}\n@media(prefers-reduced-motion:reduce){\n #fireflies *,#arrival,#skySpeech,.velvet,.velvet *,#beginStory,#introType,#activity{animation:none!important}\n}\n.trim:has(#progress:not([hidden]),#nearby:not([hidden]),#how:not(.hide),#cue:not([hidden])) #skySpeech{opacity:0;visibility:hidden}\n@media(max-width:740px) and (min-height:556px){\n #nearby,#progress,#how,#cue{bottom:auto;top:calc(var(--top) + 100px)}\n}\n@media(min-width:741px) and (max-width:1020px){\n #skySpeech{max-width:44vw}\n}\n#journal .journalActions{justify-content:center;gap:9px}\n#journal .journalActions button{white-space:nowrap;padding-inline:clamp(7px,3.2vw,20px);font-size:clamp(12px,3.05vw,14px);letter-spacing:.04em}\n#inviteLink{user-select:text;-webkit-user-select:text;min-height:39px;outline:none;font:13px system-ui;border:1px solid var(--line);border-radius:12px;background:#0b1322;color:#ffefcb;padding:8px 11px}\n#learn{max-height:calc(100dvh - 2 * var(--base));overflow:auto;touch-action:pan-y}\n@media(max-width:375px){#journal .journalActions{gap:5px}#journal .journalActions button{padding-inline:7px}}\n/* The album is part of the world UI, completely outside the legacy HTML. */\n#albumStart,#albumBtn,#albumLink{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}\n#albumBtn{padding:0 14px}\n:is(#albumStart,#albumBtn,#albumLink)>svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}\n#albumStart{border-color:#ffdca786;color:#ffe7b5}\n.startButtons button{white-space:nowrap}\n#introTop{gap:10px;z-index:2}\n#shortWays{margin-left:auto;display:flex;align-items:center;gap:10px}\n#shortWays button{height:44px;border-radius:30px;padding:0 18px;gap:7px;white-space:nowrap;font-size:14px;line-height:1.2;background:#0d24378c;border:1px solid #edd09870;color:#fff1ca;letter-spacing:.08em}\n#shortWays svg{width:18px;height:18px}\n#shortWays b{font-weight:500}\n#shortWays button:hover{background:#21516bdb;border-color:#fff0be}\n#springStart:not(.hasLetter) svg+svg,#springStart.hasLetter svg:first-child{display:none}\n#shortWays #springStart.hasLetter{color:#ffd998;background:#1c3a4db5}\n@media(max-width:710px),(max-height:500px){\n #introTop,#shortWays{gap:8px}#shortWays button{height:37px;padding:0 13px;font-size:13px;letter-spacing:.03em;gap:5px}\n #shortWays svg{width:16px;height:16px}\n}\n@media(max-width:550px){#introTop>span{display:none}#shortWays{margin:0 auto 0 0}#introTop{gap:6px}}\n@media(max-width:361px){#shortWays button{font-size:12px;padding-inline:9px}#shortWays{gap:5px}}\n@media(max-height:348px){#shortWays button{height:33px;font-size:12px;padding-inline:11px}}\n#personActions #albumLink{color:#ffe1a0;background:#744d2847;border-color:#e2bf8299}\n#personActions:has(#albumLink:not([hidden])) button{padding-inline:13px}\n#album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 14px) max(13px,max(env(safe-area-inset-right),var(--outer-right,0px))) calc(max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) + 14px) max(13px,max(env(safe-area-inset-left),var(--outer-left,0px)));overflow:hidden;z-index:18}\n#album article{display:flex;flex-direction:column;gap:0;width:min(908px,100%);height:min(692px,100%);max-height:100%;margin:0;padding:0;background:radial-gradient(ellipse at 82% -5%,#265655a6,transparent 61%),linear-gradient(129deg,#0d1e30f8,#122c37fc 47%,#0e202dfd);border:1px solid #e3c38162;overflow:hidden;box-shadow:0 24px 90px #02091677}\n#album :is(header,footer){padding:15px clamp(16px,2.2vw,28px);flex:none}\n#album header{gap:16px;justify-content:flex-start}\n#album .albumHead{display:flex;align-items:center;gap:18px;flex:1;min-width:max-content}\n#album .albumHead h2{order:-1;white-space:nowrap;letter-spacing:.08em}\n#album .albumHead small{letter-spacing:.08em;border-left:1px solid #f6d69742;padding-left:18px}\n.folioSwitch{display:flex;gap:3px;padding:3px;background:#07142172;border-radius:30px;border:1px solid #eeead122}\n.folioSwitch button{font:500 13px/1 system-ui;height:31px;border-radius:24px;padding-inline:16px;color:#cbdbd9;white-space:nowrap}\n.folioSwitch button[aria-pressed=\"true\"]{background:#395257;color:#ffe9bc;box-shadow:inset 0 0 0 1px #f6dfab39}\n.folioSwitch b{font:400 11px/1 system-ui;opacity:.72;margin-left:4px;font-variant-numeric:tabular-nums}\n#folioGrid{display:grid;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;grid-template-columns:repeat(6,minmax(0,1fr));align-content:space-evenly;align-content:safe space-evenly;scrollbar-color:#ffc6804d transparent;scrollbar-width:thin;gap:clamp(12px,2.4vh,24px) 10px;border-top:1px solid #eed19829;padding:18px clamp(12px,2vw,30px);background:linear-gradient(165deg,#edfbea04,transparent)}\n.folioTile{display:flex;flex-direction:column;align-items:center;text-align:center;border-radius:13px;gap:0;white-space:nowrap;min-width:0;touch-action:pan-y}\n.folioTile .porcelain{--side:min(11vw,13.5vh,101px);position:relative;border-radius:50% 50% 43% 43%;aspect-ratio:1;height:var(--side);margin:2px 0 7px;background:linear-gradient(145deg,#fce5ab,#b18752 40%,#eec68e 85%);padding:1px;box-shadow:0 5px 18px #07111c42;transition:transform .24s,box-shadow .24s}\n.folioTile .folioFace{display:block;width:100%;height:100%;background-size:1000% 1000%;border-radius:inherit;background-color:#436171}\n.folioTile:nth-child(3n+2) .folioFace{background-color:#545171}.folioTile:nth-child(3n+3) .folioFace{background-color:#45625c}\n.folioTile strong{font:600 16px/1.4 var(--title);letter-spacing:.06em;color:#fff1d5}\n.folioTile small{font:12px/1.35 system-ui;color:#adc3c2;margin-top:1px;max-width:100%;overflow:hidden;text-overflow:ellipsis}\n.folioTile em{position:absolute;bottom:1px;right:-10px;background:#184f50;border:1px solid #96d4b985;color:#ccffe3;letter-spacing:.05em;padding:3px 7px;font:500 10px/1.1 system-ui;border-radius:20px}\n#folioGrid.extra{grid-template-columns:repeat(3,minmax(0,1fr));align-content:center}\n#folioGrid.extra .porcelain{--side:min(15vw,22vh,128px)}\n#folioGrid.extra .porcelain:has(span+span){left:-12%}\n#folioGrid.extra .porcelain :nth-child(2){position:absolute;left:53%;bottom:0;width:76%;height:76%;border:1px solid #f6da99}\n#album footer{border-color:#eed19829;font-size:12px;letter-spacing:.07em;color:#d0dacc}\n#album footer button{height:36px;padding-inline:15px}\n#album #lastPage{color:#e6cf98;padding-left:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#allPals{white-space:nowrap;flex-shrink:0}\n@media(hover:hover){.folioTile:hover .porcelain,.folioTile:focus-visible .porcelain{transform:translateY(-3px);box-shadow:0 5px 26px #f9c9784d}#albumStart:hover,#albumBtn:hover{background:#465660d9}}\n@media(max-width:660px) and (orientation:portrait){\n #album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 10px) 9px calc(max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) + 10px)}\n #album article{height:100%;border-radius:22px}\n #album :is(header,footer){padding:12px 14px;gap:7px}\n #album .albumHead small{display:none}\n #album h2{font-size:21px}.folioSwitch button{padding:0 10px;font-size:12px}.folioSwitch b{font-size:10px;margin-left:2px}\n #folioGrid{grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;gap:19px 8px;padding:17px 12px 25px}\n #folioGrid.extra{grid-template-columns:minmax(0,1fr);align-content:safe center}\n #folioGrid .porcelain,#folioGrid.extra .porcelain{--side:min(20vw,12vh,93px)}\n #folioGrid.extra .porcelain:has(span+span){left:-5%}\n .folioTile strong{font-size:14px}.folioTile small{font-size:11px}\n #album footer button{padding:0 12px}\n #introType .startButtons{width:100%;gap:8px;justify-content:center}\n #introType .startButtons button{font-size:13px;letter-spacing:.02em;height:44px;gap:4px;padding:0 clamp(11px,4vw,19px)}\n #introType .startButtons button svg{width:15px}\n #friendsDock #albumBtn{padding-inline:11px;font-size:12px}\n #personActions:has(#albumLink:not([hidden])){gap:7px}\n #personActions:has(#albumLink:not([hidden])) button{padding-inline:13px}\n}\n@media(max-width:360px){#album .folioSwitch b,#albumStart>svg,#introType #setOut>svg,#albumBtn>svg{display:none}#personActions:has(#albumLink:not([hidden])) button{font-size:12px;padding-inline:10px}}\n@media(orientation:landscape) and (max-height:538px){\n #album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 6px) max(12px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(5px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(12px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n #album article{border-radius:18px;height:100%}\n #album :is(header,footer){padding:6px 15px;gap:10px}\n #album header h2{font-size:20px}#album header small{display:none}\n #album .xBtn{width:32px;height:32px}\n .folioSwitch button{font-size:12px;height:26px;padding:0 12px}\n #folioGrid{align-content:start;grid-template-columns:repeat(6,minmax(0,1fr));padding:10px;gap:12px 4px}\n .folioTile .porcelain{--side:min(10.8vw,16.5vh);margin-bottom:4px}\n .folioTile strong{font:600 13px/1.42 var(--title)}.folioTile small{font-size:10px}\n #album footer button{height:30px}#album footer{font-size:11px}\n #introType .startButtons button{height:38px;padding-inline:14px;font-size:13px;gap:5px}\n #introType .startButtons{gap:9px}\n #friendsDock #albumBtn{height:33px;padding-inline:10px}\n #personActions:has(#albumLink:not([hidden])) button{font-size:12px;padding:0 11px}\n}\n@media(max-width:700px) and (orientation:landscape){.folioTile small{display:none}#introType .startButtons button{padding-inline:10px;font-size:12px}#albumStart>svg{display:none}}\n#album .albumHead{justify-content:flex-start;align-items:center;flex-direction:row}\n#album .albumHead h2{flex:initial;margin:0}\n#album header{justify-content:space-between}\n@media(orientation:landscape) and (max-height:538px){\n #album #folioGrid:not(.extra){grid-template-rows:repeat(3,minmax(0,1fr));align-content:stretch;gap:5px 4px;padding-block:6px 7px}\n #album #folioGrid:not(.extra) .folioTile{height:100%;justify-content:center;gap:1px;min-height:0}\n #album #folioGrid:not(.extra) .porcelain{height:calc(100% - 22px);max-height:min(9.5vw,84px);aspect-ratio:1;min-height:32px;margin:0 auto 1px}\n #album #folioGrid:not(.extra) .folioTile small{display:none}\n #album #folioGrid:not(.extra) .folioTile strong{line-height:1.32;letter-spacing:.025em;font-size:13px}\n #album .folioTile em{bottom:-1px;right:-13px;font-size:9px;padding:2px 4px}\n #album footer{padding-block:5px}\n}\n@media(max-height:335px) and (orientation:landscape){#album footer{display:none}#album .folioTile strong{font-size:12px}}\n/* Let the available column, not the device model, choose the action text. */\n#buddies #personActions{min-width:0;gap:5px;container:friendActions / inline-size}\n#buddies #personActions>button{min-width:0;flex:1 1 0;padding-inline:2px;letter-spacing:.02em;white-space:nowrap}\n#buddies #personActions #albumLink{flex-grow:1.21}\n#buddies #personActions #befriend{flex-grow:1.25}\n#personActions .swapFull{display:none}\n@container friendActions (min-width:254px){\n #buddies #personActions #befriend:has(.swapFull){flex-grow:1.85}\n #personActions .swapFull{display:block}#personActions .swapCompact{display:none}\n}\n@media(max-height:555px){\n #buddies .rightBook{grid-template-columns:minmax(55px,32%) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;overflow:hidden;gap:4px;padding:6px}\n #buddies .friendBio{min-width:0;max-height:100%;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}\n #buddies #personActions>button{font-size:12px;height:34px}\n}\n@media(max-width:359px){\n #buddies footer{gap:5px}\n #buddies footer button{padding-inline:8px;font-size:12px}\n #buddies footer #unpair{padding-left:1px}\n #buddies #letsGo{min-width:81px}\n}\n#spring{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;z-index:6;--salt:#ffe4a5;padding:var(--top) var(--far) max(4vh,var(--base)) var(--near);background:linear-gradient(180deg,transparent 44%,#0212211f 61%,#06142780);pointer-events:auto}\n.tub{position:relative;width:min(680px,100%);max-height:100%;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;border:1px solid #e4c37f77;box-shadow:0 12px 48px #06102155,inset 0 0 40px #23394377;background:radial-gradient(ellipse 64% 100% at 15% 0%,#25506197,transparent),linear-gradient(120deg,#0b2634ed,#142837fb);-webkit-backdrop-filter:blur(21px);backdrop-filter:blur(21px);padding:17px 21px 15px;border-radius:25px;color:var(--paper)}\n.tub header,.tub footer,#guests,#changeBather,#saltCaption,#saltCaption button,#guestFilter{display:flex;align-items:center;gap:13px}\n.tub footer{margin-top:14px;justify-content:space-between}\n#changeBather{padding-right:12px;gap:6px;flex-shrink:0;border-right:1px solid #ffda933b;max-width:41%;letter-spacing:.08em}\n#changeBather:hover:not(:disabled) b{color:var(--sun)}#changeBather b{font-size:15px;font-weight:600}\n#changeBather:disabled{opacity:1;cursor:default}#changeBather:disabled svg{display:none}\n#changeBather svg{height:16px;width:16px;color:#ffde9b}\n#springFace,#spring .folioFace,#letters .folioFace{display:block;flex-shrink:0;background-size:1000% 1000%;border-radius:50%;overflow:hidden}\n#springFace{width:53px;height:53px;box-shadow:0 0 0 1px #ffcf88b8;margin-right:3px}\n#spring .folioFace,#letters .folioFace{width:100%;height:100%;background-color:#426471}\n#spring .folioFace canvas,#letters .folioFace canvas{max-width:100%;max-height:100%;image-rendering:pixelated}\n#springMark{color:var(--salt);font-weight:500;letter-spacing:.105em;font-size:11px}\n#springWhisper{font-size:15px;letter-spacing:.045em;line-height:1.58;font-family:var(--title);font-weight:600;margin-top:2px}\n.mistTitle{flex:1;min-width:0}\n#springBack{align-self:flex-start;height:33px;width:33px;flex:none}\n#brews{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:16px}\n.grain{position:relative;flex-direction:column;gap:4px;min-height:74px;padding:8px 1px 6px;background:#ebfffe0b;border:1px solid #b3e1f526;border-radius:12px;font-weight:500;font-size:13px;text-align:center;letter-spacing:.036em}\n.grain img{height:31px;width:31px;image-rendering:pixelated;filter:drop-shadow(0 3px 3px #000b164f)}\n.grain:is(:hover,:focus-visible){background-color:#ffffff1a}\n.grain[aria-pressed=true]{background:linear-gradient(150deg,#ffedbb29,#e6c0780d);box-shadow:inset 0 0 22px #edb04618;border-color:var(--hue);color:var(--hue)}\n.grain[aria-pressed=true]::after{content:\"\";position:absolute;width:5px;height:5px;top:7px;right:8px;transform:rotate(45deg);background:var(--hue)}\n#saltCaption{font-size:12px;letter-spacing:.05em;color:#c9d4cf}\n#saltCaption button{font-size:13px;gap:9px;min-height:36px;letter-spacing:.04em;color:#ffdb99}\n#saltCaption button b{font-weight:550;color:var(--salt)}\n#saltCaption button span{color:#d0dad7}#saltCaption button:hover span{color:#fff}\n#infuse,#pickPost{font-weight:600;min-width:128px;height:41px;white-space:nowrap;border-radius:32px;padding:0 22px}\n#infuse{margin-left:auto}\n#springChoice{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;gap:9px}\n#springChoice button,#guestFilter button,#guestRoll button{min-height:43px;border-radius:12px;color:#ffdfab;background-color:#fbf7e10e;letter-spacing:.05em;border:1px solid #ffd48840}\n#springChoice button:hover,#guestRoll button:is([aria-pressed=true],:hover),#guestFilter button[aria-pressed=true]{background-color:#ffd48624;border-color:#ffdd87ab}\n#spring[data-step=ask] footer{display:none}\n#spring[data-step=guests]{align-items:center;background-color:#09192a68}\n#spring[data-step=guests] .tub{display:flex;flex-direction:column;overflow:hidden}\n#guests{flex:1;min-height:0;flex-direction:column;gap:11px;margin-top:14px}\n#guestFilter{width:100%;align-items:stretch;gap:6px}\n#guestFilter button{font-size:12px;white-space:nowrap;min-height:35px;border-radius:20px;padding:0 15px}\n#guestRoll{width:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;min-height:0;max-height:40dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;padding:3px 4px}\n#guestRoll button{height:52px;min-width:0;gap:8px;padding:6px 8px;color:var(--paper);font-size:13px;justify-content:flex-start}\n#guestRoll .folioFace{border-radius:9px;height:39px;width:39px}\n#keeps.withMail::after{content:\"\";position:absolute;top:1px;right:0;height:8px;width:8px;border-radius:50%;background:#ffc375;box-shadow:0 0 9px #ffc15a}\n#journalList button[data-mail] i{border-radius:12px;color:#ffd790;background:#e7be7a0c}\n#journalList button[data-mail=lake]{color:#ffe2a4}\n#actions #pickPost{position:relative;left:auto;bottom:auto;z-index:2;pointer-events:auto;box-shadow:0 5px 19px #07152d5c;letter-spacing:.04em}\n#actions:has(#pickPost:not([hidden])) #encounter{display:none}\n@media(min-width:901px){#actions:has(#pickPost:not([hidden])){bottom:calc(var(--base) + 58px)}}\n@media(max-width:530px){#actions:has(#pickPost:not([hidden])) :is(#boat svg,#encounter,#lotus i,#lotus svg){display:none}#actions:has(#pickPost:not([hidden])) button{padding-inline:11px;font-size:12px;letter-spacing:.025em}#actions #pickPost{min-width:95px}}\n#letters article{display:flex;flex-direction:column;gap:18px;width:min(860px,100%);height:min(552px,100%)}\n#letters footer{padding:0;border:0}\n#letters footer div{flex:1}\n#paperFold{flex:1;display:flex;gap:15px;min-height:0}\n#envelopes{flex:none;width:30%;display:flex;gap:6px;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y}\n#envelopes button{border:1px solid transparent;background-color:#c3e8fa09;flex-shrink:0;gap:13px;padding:11px;min-height:70px;justify-content:flex-start;text-align:left;border-radius:14px;letter-spacing:.036em}\n#envelopes button[aria-current=true]{border-color:#e6c48780;background:linear-gradient(120deg,#eebe662e,#f2c4770d)}\n#envelopes button b{display:block;font-size:14px;font-weight:550;color:#ffdfaa}\n#envelopes button small{display:block;color:#cedad9;letter-spacing:0;line-height:1.66;margin-top:2px}\n#envelopes .folioFace{width:44px;height:44px}\n#letterSheet{flex:1;min-width:0;position:relative;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;color:#45382e;background:radial-gradient(ellipse at 105% -18%,var(--wax),transparent 55%),linear-gradient(139deg,#fff5d9,#efe1c3);border-radius:5px 22px 5px 22px;padding:30px 36px;isolation:isolate;font-family:var(--title)}\n#letterSheet:before{position:absolute;inset:10px;content:\"\";border:1px solid #ac7c4956;border-radius:2px 15px 2px 15px;pointer-events:none;z-index:-1}\n#letterSheet:after{content:\"\";position:absolute;right:4%;bottom:6%;width:33%;aspect-ratio:1;z-index:-1;background:radial-gradient(transparent 33%,#cc974715 34% 35%,transparent 36% 44%,#cc974720 45% 47%,transparent 48% 55%,#cc974716 56% 57%,transparent 58%)}\n#letterText{position:relative;font-size:18px;letter-spacing:.084em;line-height:2}\n.letterMark{display:flex;gap:14px;font:500 12px/1.4 system-ui,sans-serif;letter-spacing:.09em;color:#816749;margin-top:9px}\n#letterText h3{color:#885735;font-size:16px;margin:24px 0 17px}\n#letterText p{background:repeating-linear-gradient(180deg,transparent 0 calc(2em - 1px),#95613731 calc(2em - 1px) 2em);font-weight:510}\n#letterText b{display:block;text-align:right;color:#713e2a;transform:rotate(-4deg);margin-top:16px;margin-right:2%;font-size:20px}\n#waxSeal{width:72px;height:79px;position:absolute;top:23px;right:28px;transform:rotate(6deg);background:var(--wax);border:4px dotted #fff4d8;padding:3px;box-shadow:0 2px 6px #39271f25}\n#waxSeal .folioFace{border-radius:0;background-color:#ac906f40}\n@media(max-width:690px) and (orientation:portrait){\n #spring{padding-inline:max(10px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(10px,max(env(safe-area-inset-right),var(--outer-right,0px)));padding-bottom:max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n .tub{padding:12px 11px 11px;border-radius:19px}.tub header,.tub footer{gap:8px}\n #springFace{width:38px;height:38px;margin:0}#changeBather{gap:0;flex-direction:column;max-width:27%;padding-right:8px}\n #changeBather b{font-size:12px;margin-top:2px}#changeBather:not(:disabled) b:after{content:\"﹀\";font-size:10px;vertical-align:middle;padding-left:2px}\n #changeBather svg{display:none}#springBack{width:29px;height:29px}\n #springWhisper{font-size:14px;line-height:1.53}#springMark{font-size:11px}\n #brews{gap:4px;margin-top:12px}.grain{min-height:68px;gap:6px;font-size:clamp(10px,2.96vw,12px);letter-spacing:0;line-height:1.25;border-radius:10px}.grain img{width:26px;height:26px}\n #saltCaption{font-size:11px;line-height:1.5}#saltCaption button{font-size:11px;gap:4px;letter-spacing:0}#saltCaption button b{flex-shrink:0}\n #infuse{height:39px;padding-inline:15px;min-width:103px;font-size:13px}.tub footer{margin-top:10px}\n #springChoice{gap:6px;grid-template-columns:1fr}#springChoice button{min-height:40px;font-size:13px}\n #guestRoll{grid-template-columns:repeat(2,1fr);gap:6px}\n #guestFilter button{padding:0 10px}#guestRoll button{height:43px;font-size:12px}\n #guestRoll .folioFace{width:29px;height:29px}\n #letters article{gap:12px;padding:16px 12px}\n #paperFold{flex-direction:column;gap:11px}\n #envelopes{width:100%;flex-direction:row;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}\n #envelopes button{max-width:174px;padding:6px;gap:8px;min-height:54px}\n #envelopes button b{font-size:13px}#envelopes button small{font-size:10px}\n #envelopes .folioFace{width:35px;height:35px}#letterSheet{padding:20px 22px}\n #letterText{font-size:16px}#letterText h3{font-size:14px}.letterMark{font-size:10px;flex-direction:column;gap:3px;margin:3px 0}\n #waxSeal{width:56px;height:61px;top:19px;right:19px}\n #letters footer{gap:6px}#letters footer button{font-size:12px;padding:0 11px;height:37px}\n #pickPost{bottom:calc(var(--base) + 100px);font-size:13px;max-width:94%}\n}\n@media(max-height:500px) and (orientation:landscape){\n #spring{padding-top:max(7px,max(env(safe-area-inset-top),var(--outer-top,0px)));padding-bottom:max(8px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));background:linear-gradient(transparent 54%,#0012225e)}\n .tub{padding:8px 14px 8px;border-radius:16px;width:min(588px,100%)}\n #springFace{width:36px;height:36px;margin-right:1px}#changeBather b{font-size:13px}#changeBather{padding-right:8px;gap:2px}\n .tub header{gap:10px}#springBack{width:29px;height:29px}#springMark{font-size:10px}\n #springWhisper{font-size:13px;margin:0;line-height:1.37}#springChoice{margin-top:8px}\n #brews{margin-top:7px;gap:6px}.grain{min-height:38px;font-size:12px;padding:4px 2px;flex-direction:row;border-radius:9px}\n .grain img{width:23px;height:23px}.grain[aria-pressed=true]:after{height:3px;width:3px;right:4px;top:4px}\n .tub footer{margin-top:5px}#saltCaption button{min-height:31px;font-size:12px}\n #infuse,#pickPost{height:33px;font-size:12px;min-width:113px;padding-inline:16px}\n #guests{margin-top:6px;gap:5px}#guestRoll{max-height:38vh;gap:5px}\n #guestRoll button{height:41px;font-size:12px}#guestRoll .folioFace{width:31px;height:31px}\n #guestFilter button{min-height:29px;font-size:11px}\n #springChoice button{font-size:12px;min-height:35px}\n #pickPost{bottom:calc(var(--base) + 43px)}\n #letters article{gap:8px;padding:10px 15px;max-width:750px}\n #letters header h2{font-size:19px}#letters header .xBtn{width:30px;height:30px}\n #letters footer button{height:32px;padding-inline:15px}\n #paperFold{gap:9px}#envelopes{width:29%}#envelopes button{padding:6px;gap:6px;min-height:48px}\n #envelopes .folioFace{width:34px;height:34px}#envelopes button b{font-size:12px}#envelopes button small{font-size:10px;line-height:1.32}\n #letterSheet{padding:11px 22px}.letterMark{font-size:10px;margin-top:4px}\n #letterText{font-size:14px;line-height:1.75}#letterText p{background:none}#letterText h3{font-size:13px;margin:9px 0 12px}#letterText b{font-size:15px;margin-top:5px}\n #waxSeal{width:42px;height:47px;top:10px;right:16px;border-width:2px}\n}\n\n#spring:is([data-step=bloom],[data-step=table],[data-step=clink]) #saltCaption{min-width:0;flex-wrap:wrap;gap:0 16px;line-height:1.42}\n#spring :is(#cupAfter,#springMoon){color:var(--salt);font-weight:600;position:relative}\n#spring :is(#cupAfter,#springMoon):before{content:'✦';font-size:10px}\n#spring :is(#cupAfter,#springMoon):hover{filter:brightness(1.25)}\n@media(max-width:600px){#spring:is([data-step=bloom],[data-step=table],[data-step=clink]) #saltCaption{gap:0 11px}}\n@media(max-width:355px){.tub footer{gap:4px}#spring:is([data-step=bloom],[data-step=table],[data-step=clink]) #saltCaption{gap:0 7px}#spring :is(#cupAfter,#springMoon):before{display:none}}\n\n#wishLake{position:absolute;inset:0;z-index:6;pointer-events:auto;touch-action:none;display:grid;place-items:center;font-size:14px;user-select:none;-webkit-user-select:none;background:linear-gradient(#02051365,transparent 21%,transparent 79%,#02071666);--skyBlue:#80c8f6}\n#wishLake[data-phase=\"edit\"],#wishLake[data-phase=\"gift\"]{background:radial-gradient(ellipse at 52% 22%,#17396733,#06152c92)}\n#sparkTop{position:absolute;z-index:2;top:var(--top);left:var(--near);right:var(--far);display:flex;align-items:center;gap:9px}\n#skyNames{flex:1;min-width:0;display:flex;align-items:center;gap:10px;color:#fff2d7;text-shadow:0 1px 8px #000,0 2px 16px #091327;font-size:14px;letter-spacing:.07em}\n#skyNames b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#skyFaces{display:flex;flex-shrink:0;padding-left:7px}\n#skyFaces .folioFace{display:block;background-size:1000% 1000%;width:35px;height:35px;overflow:hidden;border-radius:50%;border:1.5px solid #ebc891;background-color:#162c3f;margin-left:-7px}\n#skyFaces canvas{width:100%;height:100%;image-rendering:pixelated}\n#sparkTop button{width:43px;height:43px;border-radius:50%;background:#0a192f8c}\n#draftDesk,#inBottle{border:1px solid #f5dc9d59;border-radius:25px;padding:23px;background:radial-gradient(ellipse at 90% -20%,#2b6260bb,transparent 65%),linear-gradient(135deg,#142740fa,#08182af3);box-shadow:0 18px 70px #02091c66,inset 0 1px #fff2cf18;animation:emerge .55s ease both}\n#draftDesk{display:grid;grid-template:'info draw' 1fr 'info row' auto/215px 1fr;gap:16px 24px;width:min(calc(100% - var(--near) - var(--far)),814px,calc((100dvh - 302px)*1.672 + 282px));margin-top:34px}\n.pencil{grid-area:info;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:17px}\n.sparkHead em,#inBottle p{color:#fad391;font-size:11px;letter-spacing:.21em;font-style:normal}\n.sparkHead h2,#inBottle h2{font:600 30px/1.32 var(--title);letter-spacing:.089em;margin:8px 0;color:#fff0cc}\n#inkHint{color:#d6e6e4;line-height:1.85;font-size:14px;letter-spacing:.047em;min-height:3.7em;text-wrap:pretty}\n#inkBox{grid-area:draw;min-width:0;align-self:center}\n.inkFrame{width:100%;aspect-ratio:102/61;position:relative;border-radius:14px;background:radial-gradient(ellipse at 74% 135%,#175574,#0c223d 45%,#071028 90%);outline:1px solid #e8d6a452;box-shadow:inset 0 3px 14px #030c229c}\n#skyPad{display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;position:absolute;inset:0;overflow:hidden;border-radius:inherit}\n#skyPlaceholder{display:grid;position:absolute;inset:0;place-items:center;color:#b4d2dfb3;letter-spacing:.12em;pointer-events:none}\n#inkPaint,#inkTools,.plate,#sparkBar,#shareSketch,#inkLine{display:flex;align-items:center}\n#inkPaint{gap:0;margin-left:-7px}\n#inkPaint button{height:40px;width:40px;position:relative;border-radius:50%}\n#inkPaint button i{width:21px;height:21px;display:block;border-radius:50%;background:radial-gradient(ellipse at 30% 23%,#fffbdf,var(--tone) 56%,var(--edge));box-shadow:0 1px 16px color-mix(in srgb,var(--tone) 28%,transparent)}\n#inkPaint button[aria-pressed=true]:before{content:'';position:absolute;inset:4px;border:1.4px solid var(--tone);border-radius:50%}\n#inkTools{gap:12px;color:#d2dfeb;font-size:13px}\n#inkTools i{height:13px;width:1px;background:#fce3ac44}#inkTools button{height:36px}\n#draftDesk button:disabled{opacity:.4;cursor:default}\n.plate{grid-area:row;justify-content:space-between;gap:8px}\n.plate button,#sparkBar button,#lightGift{padding:0 17px;min-height:43px;border-radius:40px;white-space:nowrap}\n#nextSketch{color:#d9e7ea;padding-left:0}#liftOff{padding:0 27px;font-weight:600}\n#inBottle{padding:calc(24px + 1.25vw) clamp(18px,5vw,63px);display:flex;flex-direction:column;align-items:center;gap:8px;max-width:94%}\n#inBottle>svg{width:69px;height:60px;margin-bottom:6px;color:#fdd589;filter:drop-shadow(0 0 12px #ffb94a99)}\n#inBottle h2{font-size:clamp(19px,5.3vw,32px)}\n#lightGift{font-weight:600;margin-top:13px;padding-inline:35px}\n#sparkBar,#inkLine,#shareSketch{position:absolute;bottom:var(--base);left:50%;transform:translateX(-50%);padding:7px;border-radius:40px;gap:4px;white-space:nowrap;background:linear-gradient(130deg,#19283cce,#0b2036d8);border-color:#e4cca05a}\n#sparkBar button{height:40px;padding:0 19px}\n#inkLine{padding:12px 23px;gap:10px;color:#fff3d2;max-width:calc(100% - var(--near) - var(--far));line-height:1.6;white-space:normal;border-radius:18px}\n#inkLine b{white-space:nowrap;color:#ffd893;font:600 16px/1.75 var(--title)}\n#shareSketch{z-index:3;flex-wrap:wrap;justify-content:center;gap:10px;width:min(440px,92%);padding:16px;white-space:normal;background:#102437f5;border-radius:22px}\n#shareSketch label{width:100%;text-align:center;color:#e0ece9}#shareSketch button{padding:0 12px;min-height:42px}\n#skyInvite{font:14px system-ui;color:#fcf0d4;background:#08172380;outline:0;border:1px solid var(--line);flex:1;min-width:0;border-radius:11px;padding:10px;user-select:text;-webkit-user-select:text}\n#letters footer:has(#inkDate) {gap:9px}\n#letters #inkDate{color:var(--sun)}\n@media(hover:hover){#wishLake button:not(.special):hover{background-color:#ffe6ad16;color:#fff1a8}#wishLake .special:hover{background:#ffe4a3}}\n@media(max-width:900px),(max-height:640px){\n #draftDesk{--room:min(calc((100dvh - 187px)*1.672),500px);grid-template-columns:178px 1fr;gap:13px 17px;padding:16px;width:min(calc(100% - var(--near) - var(--far)),calc(231px + var(--room)));border-radius:19px}\n .sparkHead h2{font-size:23px}.pencil{gap:11px}#inkPaint button{width:36px;height:36px}\n #inkHint{font-size:13px;line-height:1.63}#sparkTop button{width:37px;height:37px}\n .plate button,#sparkBar button{min-height:37px;font-size:13px}\n #letters footer:has(#inkDate) button{font-size:13px;padding-inline:14px}\n}\n@media(max-height:499px) and (orientation:landscape){\n #sparkTop{gap:7px}#sparkTop button{height:34px;width:34px}\n #skyFaces .folioFace{height:30px;width:30px}#skyNames{font-size:12px}\n #draftDesk{width:min(calc(100% - var(--near) - var(--far)),calc((100dvh - 147px)*1.671 + 232px));margin-top:40px;gap:10px 14px;padding:13px}\n .pencil{gap:6px}.sparkHead h2{margin:3px 0 6px}#inkTools button{height:32px}\n #inkHint{font-size:12px;min-height:0}#inkLine{bottom:max(8px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));font-size:13px;padding:8px 17px}#inkLine b{font-size:14px}\n #sparkBar{padding:4px}#sparkBar button{height:35px;min-height:35px}\n #inBottle{padding:12px 28px;gap:2px;margin-top:25px}#inBottle h2{font-size:22px}\n #inBottle>svg{width:44px;height:39px}#lightGift{margin-top:5px;min-height:35px}\n}\n@media(max-height:339px) and (orientation:landscape){#draftDesk{margin-top:36px;gap:7px 11px;padding:11px}.sparkHead em{display:none}#nextSketch{font-size:12px;padding-right:0}#liftOff{font-size:12px;padding-inline:12px}.plate button{min-height:34px}}\n@media(max-width:610px) and (orientation:portrait){\n #draftDesk{display:flex;flex-direction:column;gap:16px;width:min(92%,450px);padding:19px;margin-top:26px;max-height:calc(100dvh - var(--top) - var(--base) - 52px);overflow-y:auto;touch-action:pan-y}\n .pencil{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;width:100%;gap:8px 2px;align-items:center}\n .sparkHead{grid-area:1/1/2/-1}#inkPaint{grid-area:2/1/3/2}#inkPaint button{width:34px;height:36px}\n #inkTools{grid-area:2/2/3/3;justify-content:flex-end}\n .sparkHead h2{margin:5px 0}#inkHint{min-height:0;font-size:13px}\n #inkBox,.plate{width:100%;flex-shrink:0}#skyNames{font-size:12px;gap:6px}\n #skyFaces .folioFace{height:31px;width:31px}\n #sparkBar{padding:5px;gap:0}#sparkBar button{font-size:13px;letter-spacing:.01em;padding-inline:10px;height:40px}#againInk svg{display:none}\n #inkLine{width:90%;flex-direction:column;align-items:flex-start;padding:11px 18px;gap:2px}\n #letters footer:has(#inkDate){justify-content:space-between;gap:5px}#letters footer:has(#inkDate) div{display:none}\n #letters footer:has(#inkDate) button{font-size:12px;letter-spacing:.01em;padding-inline:10px}\n}\n@media(max-width:360px){\n #draftDesk{padding:14px;gap:12px}.sparkHead em{display:none}#inkPaint button{width:30px;height:30px}#inkPaint button i{height:17px;width:17px}#inkTools{gap:6px;font-size:12px}\n #letters footer:has(#inkDate) button{font-size:12px;letter-spacing:0;padding-inline:7px}\n #sparkBar button{font-size:12px;padding-inline:8px}#skyNames{letter-spacing:0}#skyFaces .folioFace{width:25px;height:25px}\n}\n\n#sparkTop #keepInk{border-radius:30px;padding:0 15px;gap:6px;width:auto;color:#f9ead6;font-size:13px}\n#keepInk b{font-weight:500;white-space:nowrap}\n#keepInk svg{width:17px;height:17px}\n#keepInk[aria-pressed=true] svg{fill:currentColor;color:#ffe39d}\n#sparkNews{position:absolute;bottom:calc(var(--base) + 71px);left:50%;transform:translateX(-50%);width:max-content;max-width:89%;text-align:center;background:#0a1a30dc;padding:8px 18px;line-height:1.58;font-size:13px;pointer-events:none}\n#skyBook article{display:flex;flex-direction:column;width:min(760px,100%);gap:19px}\n#skyBook header>div{flex:auto}\n#fromSkies{border-radius:30px;font-size:13px;padding:0 15px;height:37px;gap:5px}\n#skyShelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:12px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;min-height:0;scrollbar-width:thin}\n#skyShelf button{display:flex;min-width:0;flex-direction:column;align-items:stretch;gap:6px;border-radius:14px;overflow:hidden;background:#b6d2ed0a;border:1px solid #fce3b931;color:#f4e6c8;padding:6px 6px 11px;text-align:left}\n#skyShelf canvas{width:100%;height:auto;aspect-ratio:102/61;image-rendering:auto;border-radius:9px}\n#skyShelf strong,#skyShelf small{display:block;min-width:0;padding:0 6px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n#skyShelf strong{font:600 16px/1.4 var(--title);letter-spacing:.056em}\n#skyShelf small{font-size:11px;letter-spacing:.05em;color:#b8ced5}\n#afterSky{font-size:12px;line-height:1.55;color:#bcd1d4}\n@media(hover:hover){#skyShelf button:hover{background:#e7be761f;border-color:#e7ca91aa}}\n@media(max-width:600px) and (orientation:portrait){\n #skyShelf{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n #skyShelf strong{font-size:14px;letter-spacing:.016em}#skyShelf small{font-size:10px}\n #skyBook article{gap:14px;padding:18px 13px}#skyBook h2{font-size:21px}\n #skyBook header{gap:7px}\n #sparkTop #keepInk{font-size:12px;padding:0 8px;gap:4px}\n}\n@media(max-height:470px) and (orientation:landscape){\n #sparkTop #keepInk{font-size:12px;padding:0 12px}\n #skyBook article{padding:11px 16px;gap:10px}\n #skyBook h2{font-size:19px}#skyBook header small{display:none}\n #skyBook header button{height:32px}#skyBook .xBtn{width:32px}\n #skyShelf{gap:9px;grid-template-columns:repeat(3,minmax(0,1fr))}\n #skyShelf button{padding:5px 5px 8px;gap:4px}#skyShelf strong{font-size:14px}\n #afterSky{font-size:11px}#sparkNews{bottom:calc(var(--base) + 54px);font-size:12px}\n}\n@media(max-height:340px){#afterSky{display:none}}\n#listening article{display:flex;flex-direction:column;gap:16px;max-width:427px}\n#listening header>div{flex:auto}\n#listening header small{letter-spacing:.11em}\n#listening .glass{border-radius:24px;font-size:13px;height:37px;padding:0 15px}\n#listening label{display:flex;align-items:center;gap:16px;font-size:14px;color:#f1e5cd;letter-spacing:.09em}\n#listening input{appearance:none;-webkit-appearance:none;padding:0;margin:0;flex:1 1 64px;min-width:30px;height:36px;border:none;touch-action:none;cursor:pointer;border-radius:3px;background:linear-gradient(90deg,#e1b577,#ffe5a6 var(--howmuch),#d3efee36 var(--howmuch)) center/100% 5px no-repeat}\n#listening input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;border:2px solid #feebbb;background:#ffda93;width:20px;height:20px;border-radius:30px;box-shadow:0 2px 8px #10242b80}\n#listening input::-moz-range-thumb{border:2px solid #ffedbd;background:#efc181;width:16px;height:16px;border-radius:50%}\n#listening output{font-variant-numeric:tabular-nums;min-width:31px;text-align:right}\n#listening footer{gap:9px}\n#listening #roomReset{width:auto;margin-left:auto;padding:0 2px;font-size:13px;color:var(--muted)}\n#listening footer [aria-pressed=true]{background:#f6d28c22;color:var(--sun);border-color:#efd29199}\n@media(max-width:374px){\n #listening article{padding:18px 15px}\n #listening footer{gap:5px}\n #listening :is(.glass,#roomReset){font-size:12px;letter-spacing:.02em;padding:0 10px}\n}\n@media(max-height:400px){\n #listening article{padding:15px 20px;gap:8px;max-height:100%;overflow:auto}\n #listening .glass{height:34px}#listening footer{padding-top:10px}\n}\n\n/* Narrow landscape phones have plenty of width but almost no spare height.\n   Keep the two control groups level with each other, away from the companions. */\n@media(min-width:540px) and (max-width:690px) and (max-height:538px){\n #walknav{left:var(--near);bottom:var(--base);transform:none}\n #optics{right:var(--far);transform:none}\n #here strong{max-width:78px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n #here .caret,#cruise svg{display:none}\n #here{padding-inline:4px}#optics button{min-width:32px}\n #actions{bottom:calc(var(--base) + 47px)}\n #companion{bottom:calc(var(--base) + 48px);min-height:45px;padding-block:4px}\n #list,#waypoints{bottom:calc(var(--base) + 47px);max-height:calc(100dvh - 90px)}\n #stick,:host(.meeting) #stick{bottom:calc(var(--base) + 57px)}\n #whoName{font-size:16px}\n}\n@media(min-width:540px) and (max-width:626px) and (max-height:538px){\n #walknav .compass,#way svg{display:none}\n #here strong{max-width:58px}\n #optics button,#walknav button{min-width:30px}\n #way,#cruise{padding-inline:5px}\n nav hr{margin-inline:2px}\n}\n\n@media(max-height:555px) and (min-width:540px) and (max-width:890px) {\n #skySpeech,#how,#cue,#progress,#nearby{\n  left:calc(50% + 123px + (var(--near) - var(--far)) / 2);\n  top:calc(var(--top) + 47px);bottom:auto;\n  max-width:min(465px,calc(100vw - var(--near) - var(--far) - 250px));\n }\n #skySpeech{letter-spacing:.025em;line-height:1.55}\n #progress,#nearby{min-width:0;font-size:12px}\n #via span{display:none}\n #options button{padding:0 10px;font-size:12px}\n}\n@media(max-height:555px) and (min-width:891px) {\n #skySpeech{max-width:min(470px,calc(100vw - var(--near) - var(--far) - 390px))}\n}\n\n/* One tap reveals the occasional controls without moving the camera buttons. */\n#moreShelf{display:contents}\n#fastMore{display:none}\n#optics hr{order:1}#photo{order:2}#clean{order:3}#manual{order:4}\n@media (orientation:landscape) and (max-height:560px) and (max-width:1200px){\n #optics{isolation:isolate}\n #optics hr{display:none}\n #optics button{min-width:37px;height:36px}\n #fastMore{display:flex;order:5}\n #fastMore[aria-expanded=true]{background:#edbd683a;color:#ffda8a}\n #fastMore[aria-expanded=false]~#moreShelf{display:none}\n #fastMore[aria-expanded=true]~#moreShelf{display:flex;position:absolute;bottom:calc(100% + 7px);right:0;flex-direction:row;align-items:center;border-radius:25px;padding:3px;gap:2px;pointer-events:auto;background:linear-gradient(115deg,#24383bf5,#13212afa);z-index:5}\n #moreShelf button{width:39px;height:38px}\n}\n@media (orientation:landscape) and (max-height:380px) and (max-width:656px){\n #optics button{min-width:32px;height:32px}\n #optics #moreShelf button{width:35px;height:34px}\n}\n@media(max-width:540px) and (orientation:landscape){\n #walknav{left:var(--near);transform:none;bottom:var(--base)}\n #optics{right:var(--far);transform:none}\n #here strong{max-width:54px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n #here .caret,#cruise svg,#walknav .compass,#way svg{display:none}\n #way,#cruise{padding:0 5px}\n #optics button,#walknav button{min-width:29px}\n #actions{bottom:calc(var(--base) + 47px)}\n}\n#dawnTalk{position:absolute;inset:0;z-index:13;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(0deg,#030911ad,transparent 69%);padding:12px max(14px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(19px,calc(12px + max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))) max(14px,max(env(safe-area-inset-right),var(--outer-right,0px)));color:#fff6e6}\n#dawnTalk article{width:min(580px,100%);border:1px solid #ddc59665;background:linear-gradient(125deg,#192d39ed,#101d30f5 86%);box-shadow:inset 0 1px #fff8bc12,0 16px 65px #040e1780;border-radius:18px;display:flex;align-items:center;gap:18px;padding:19px 23px;backdrop-filter:blur(13px);-webkit-backdrop-filter:blur(13px);max-height:100%;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}\n#dawnTalk article>section{flex:1;min-width:0;text-align:left}\n#dawnTalk header{display:flex;align-items:center;gap:11px;color:var(--sun);font:600 16px/1.45 var(--title);letter-spacing:.11em}\n#dawnTalk header i{height:1px;background:linear-gradient(to right,#ffe3b744,transparent);flex:1}\n#dawnTalk header small{color:#ebeddfa1;font-weight:400;font-size:11px;line-height:1.3;font-family:inherit;letter-spacing:.04em}\n#dawnTalk p{font-size:15px;line-height:1.78;white-space:pre-line;letter-spacing:.021em;margin:7px 0 14px}\n#dawnAnswers{display:flex;flex-wrap:wrap;gap:8px}\n#dawnAnswers button{font-size:13px;padding:0 17px;min-height:39px;line-height:1.35;border-radius:40px;letter-spacing:.045em;max-width:100%}\n#dawnFace:empty{display:none}\n#dawnFace .folioFace{width:76px;height:76px;border-radius:50%;border:1px solid #ffdea988;box-shadow:0 0 0 4px #ffffff0b,0 8px 25px #0003}\n#dawnShutter{position:absolute;inset:0;opacity:0;background:#0d1829;z-index:15;pointer-events:none}\n@media(max-height:510px),(max-width:560px){\n #dawnTalk article{padding:12px 15px;gap:13px;border-radius:14px}\n #dawnTalk p{font-size:14px;line-height:1.56;margin:4px 0 9px}\n #dawnAnswers button{min-height:35px;font-size:13px;padding:0 13px}\n #dawnFace .folioFace{width:56px;height:56px}\n}\n@media(max-width:420px){#dawnFace{align-self:flex-start}#dawnFace .folioFace{width:43px;height:43px}#dawnTalk header small{display:none}}\n/* Contact prints, brass pegs and fine linen string. Keep the letter\n   exporter intact; only the active photo presentation gets this layout. */\n#memo.hasPhoto,#photoWall{\n grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)\n}\n#memo.hasPhoto article{\n max-width:min(100%,1140px);width:max-content;gap:12px;overflow:auto;overscroll-behavior:contain;\n padding:18px 20px 16px\n}\n#memo.hasPhoto article>div:first-child{max-width:100%;min-width:0;min-height:0;place-self:center}\n#memo.hasPhoto #film{max-height:calc(100dvh - var(--top) - var(--base) - 226px);box-shadow:0 9px 24px #02080f70;min-width:0}\n#memo.hasPhoto #filmTools{display:flex;gap:11px;flex-direction:column;max-width:100%;flex:none}\n#filmReview,#wallNote,#wallCaption{line-height:1.68;letter-spacing:.062em;text-align:center;font-size:14px;color:#f0d596;min-height:1.68em;max-width:38em;text-wrap:pretty}\n#memo.hasPhoto #filmTools nav{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}\n#memo.hasPhoto #filmTools button,#memo.hasPhoto footer button,#photoWall footer button{\n min-height:38px;white-space:nowrap;height:auto;padding:6px 16px;font-size:13px;letter-spacing:.05em;border-radius:25px\n}\n#memo.hasPhoto #hangPrint{border-color:#ffdf969e;color:#ffe6ba;background:#52352366}\n#memo.hasPhoto #hangPrint:disabled{color:#aac5b8;border-color:#a8d6ba70;background:#15332b99;cursor:default}\n#memo.hasPhoto footer{align-items:center;max-width:100%;gap:7px;flex-wrap:wrap}\n#photoWall article{\n display:grid;grid-template-areas:'h' 'photos' 'voice' 'f';\n grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto auto;\n gap:17px;max-height:100%;width:min(100%,880px);height:min(100%,680px);overflow:hidden\n}\n#photoWall #wallCount{letter-spacing:.125em}\n#photoWall footer{justify-content:center}\n#wallHangers,#wallDetail{\n grid-area:photos;min-height:0;max-height:100%;overflow:auto;overscroll-behavior:contain;margin:0;\n border-radius:16px;border:1px solid #b6956359;box-shadow:inset 0 6px 24px #0e10154b;\n background:radial-gradient(ellipse at 68% -12%,#ffc87d3d,transparent 64%),linear-gradient(125deg,#28262a,#1c252c)\n}\n#wallHangers{\n display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));\n grid-auto-rows:180px;align-content:start;padding:0 20px;scrollbar-width:thin;\n background:repeating-linear-gradient(180deg,transparent 0 20px,#d3ac7229 20px 21px,#cead7299 21px 22px,transparent 23px 180px),\n radial-gradient(ellipse at 72% -17%,#ffc87d42,transparent 70%),linear-gradient(125deg,#28262a,#1c252c)\n}\n#wallHangers button{display:grid;place-items:center;position:relative;padding:23px 8px 10px;min-width:0;min-height:0}\n#wallHangers button::before{\n content:'';position:absolute;z-index:1;top:12px;left:50%;height:20px;width:7px;border-radius:2px;\n background:linear-gradient(90deg,#a57542,#e3b676 28% 74%,#96653e 75%);\n box-shadow:0 1px 2px #160b0bad,1px 1px 3px #16111bb3;transform:translateX(-50%) rotate(-7deg)\n}\n#wallHangers img{\n align-self:start;object-fit:contain;max-height:146px;max-width:100%;border:2px solid #efe6d5;\n background:#f6edda;box-shadow:0 4px 9px #0308158c;transform:rotate(-2deg);transform-origin:top center;transition:transform .2s\n}\n#wallHangers button:nth-child(even) img{transform:rotate(2deg)}\n#wallHangers button:nth-child(3n) img{transform:rotate(-1deg)}\n#wallHangers button:focus-visible img{transform:rotate(0) scale(1.04)}\n@media(hover:hover){#wallHangers button:hover img{transform:rotate(0) scale(1.04)}}\n#wallHangers.emptyWall{display:grid;grid-template-columns:1fr;grid-template-rows:1fr;place-items:center}\n.firstPrint{display:grid;gap:12px;text-align:center;max-width:24em;color:#fff2d1;padding:26px 6px}\n.firstPrint h3{font:600 24px/1.5 var(--title);letter-spacing:.15em}\n.firstPrint p{font-size:13px;letter-spacing:.08em;line-height:1.7;color:#e1cfaa}\n#wallDetail{display:grid;place-items:center;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;gap:14px;padding:18px}\n#wallPrint{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;box-shadow:0 5px 16px #0a060aaa;user-select:auto;-webkit-user-select:auto}\n#wallNote{grid-area:voice;justify-self:center;max-width:100%;color:#ffdf9f}\n#wallCaption{color:#fdf0d0}\n#photoWall #wallRemove{color:#f6bc95}\n#viewfinder{\n position:absolute;inset:0;pointer-events:none;z-index:1;\n background:linear-gradient(to bottom,#0a152253,transparent 15%,transparent 78%,#09172947)\n}\n#viewfinder::before{\n content:'';position:absolute;inset:calc(var(--top) + 5px) calc(var(--far) + 5px) calc(var(--base) + 5px) calc(var(--near) + 5px);\n --wire:linear-gradient(#fff5dad9,#fff5dad9);\n background:var(--wire) left top/22px 1px,var(--wire) left top/1px 22px,var(--wire) right top/22px 1px,var(--wire) right top/1px 22px,\n var(--wire) left bottom/22px 1px,var(--wire) left bottom/1px 22px,var(--wire) right bottom/22px 1px,var(--wire) right bottom/1px 22px;\n background-repeat:no-repeat;filter:drop-shadow(0 1px 1px #111c)\n}\n#viewfinder button{position:absolute;pointer-events:auto;border-radius:50%;filter:drop-shadow(0 3px 5px #1018246b)}\n#finderShot{\n width:66px;height:66px;right:calc(var(--far) + 24px);top:calc(50% - 33px);\n border:2px solid #ffedc5;background:#07142244\n}\n#finderShot i{width:52px;height:52px;background:#fff1d3;border-radius:50%}\n#finderOut{width:42px;height:42px;top:calc(var(--top) + 15px);right:calc(var(--far) + 17px)}\n#finderPrompt{\n position:absolute;top:calc(var(--top) + 7px);left:50%;transform:translateX(-50%);\n border-radius:18px;padding:7px 15px;max-width:min(58vw,430px);width:max-content;\n text-align:center;letter-spacing:.065em;color:#fff1ce;background:#061425b0;\n font-size:13px;line-height:1.6;text-shadow:0 1px 5px #07131d;animation:finderFade 5s both\n}\n@keyframes finderFade{0%,68%{opacity:1}100%{opacity:0}}\n:host(.shooting) .trim>*:not(#stick){visibility:hidden!important;pointer-events:none!important}\n:host(.shooting) .trim #stick{bottom:calc(var(--base) + 25px);left:calc(var(--near) + 23px);opacity:.8}\n@media(max-width:600px){\n #memo.hasPhoto article{padding:15px 10px}\n #memo.hasPhoto #filmTools button,#memo.hasPhoto footer button,#photoWall footer button{padding:6px 11px;font-size:12px}\n #filmReview,#wallNote,#wallCaption{font-size:13px}\n #photoWall article{padding:16px 13px;gap:12px}\n #wallHangers{grid-template-columns:repeat(auto-fit,minmax(min(100%,119px),1fr));padding-inline:9px}\n #wallDetail{padding:12px;gap:9px}\n #finderPrompt{max-width:calc(100vw - 154px);padding:6px 11px;font-size:12px}\n}\n@media(max-width:390px){\n #memo.hasPhoto #filmTools button,#memo.hasPhoto footer button,#photoWall footer button{padding-inline:8px}\n #memo.hasPhoto #filmTools nav{gap:4px}\n}\n@media(orientation:portrait){\n #finderShot{top:auto;bottom:calc(var(--base) + 23px);right:calc(50% - 33px)}\n}\n@media(max-height:490px) and (min-aspect-ratio:5/4){\n #memo.hasPhoto,#photoWall{padding-top:max(8px,max(env(safe-area-inset-top),var(--outer-top,0px)));padding-bottom:max(8px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n #memo.hasPhoto article{display:grid;grid-template-columns:minmax(0,1fr) clamp(194px,28vw,232px);grid-template-rows:minmax(0,1fr) auto;\n  grid-template-areas:\"paper options\" \"paper f\";gap:10px 15px;width:min(100%,950px);height:100%;padding:13px 15px}\n #memo.hasPhoto article>div:first-child{grid-area:paper;display:flex;justify-content:center;align-items:center;height:100%;max-width:100%}\n #memo.hasPhoto #film{max-height:calc(100dvh - var(--top) - var(--base) - 44px);min-width:0}\n #memo.hasPhoto #filmTools{grid-area:options;align-self:end;gap:10px}\n #memo.hasPhoto #filmTools nav,#memo.hasPhoto footer{display:grid;grid-template-columns:1fr 1fr;gap:6px}\n #memo.hasPhoto :is(#filmTools nav,footer) button{height:36px;min-height:32px;padding:3px 4px;font-size:12px;width:100%}\n #memo.hasPhoto #shareFilm:not([hidden]){grid-column:1 / 3}\n #memo.hasPhoto #filmReview{text-align:left;font-size:13px;line-height:1.55}\n #photoWall article{padding:10px 16px;gap:8px}\n #photoWall footer{padding-top:7px}\n #photoWall footer button{height:35px;min-height:32px;font-size:12px}\n #wallDetail{grid-template-columns:minmax(0,1fr) clamp(136px,30%,250px);grid-template-rows:minmax(0,1fr);padding:8px 13px}\n #wallCaption{text-align:left}\n #wallNote,#wallCaption{font-size:12px}\n #wallHangers{grid-template-columns:repeat(auto-fit,minmax(min(100%,124px),1fr));grid-auto-rows:144px;\n  background-size:100% 144px,100% 100%,100% 100%;padding-inline:9px}\n #wallHangers img{max-height:112px}\n .firstPrint{gap:4px;padding:15px 4px}\n .firstPrint h3{font-size:19px}\n}\n@media(max-height:345px){\n #memo.hasPhoto article{gap:6px 10px;padding:9px 12px}\n #memo.hasPhoto #filmTools{gap:6px}\n #memo.hasPhoto #filmReview{font-size:12px}\n #photoWall article{padding:7px 11px;gap:6px}\n #photoWall footer{padding-top:5px}\n}\n@media(prefers-reduced-motion:reduce){#wallHangers img{transition:none}#finderPrompt{animation:none}}\n#filmIdentity{display:none;color:#eed699;letter-spacing:.16em;font:600 18px/1.38 var(--title)}\n#filmIdentity #filmAvatar{height:56px;width:56px;display:grid;place-items:center;border-radius:50%;background:#32454e;box-shadow:0 0 0 3px #142937,0 0 0 4px #cca55c88,0 4px 18px #070d1652}\n#filmAvatar svg{height:25px;width:25px}\n#filmAvatar .folioFace{display:block;width:100%;height:100%;border-radius:inherit;background-size:1000% 1000%;overflow:hidden}\n@media(max-height:490px) and (min-aspect-ratio:5/4){\n #memo.hasPhoto #filmTools{width:100%;align-self:stretch;align-items:stretch;justify-content:flex-end;gap:10px}\n #memo.hasPhoto #filmIdentity{display:flex;justify-content:center;align-items:center;gap:13px;flex-direction:column;flex-grow:1}\n #memo.hasPhoto #filmReview{padding-inline:3px}\n #memo.hasPhoto #filmTools nav{width:100%}\n}\n@media(max-height:378px) and (min-aspect-ratio:5/4){\n #memo.hasPhoto #filmIdentity{flex-direction:row;font-size:16px}\n #memo.hasPhoto #filmAvatar{width:38px;height:38px}\n #memo.hasPhoto #filmTools{gap:8px}\n}\n@media(max-height:308px) and (min-aspect-ratio:5/4){\n #memo.hasPhoto #filmIdentity{display:none}\n #memo.hasPhoto #filmTools{justify-content:center}\n}\n#wallHangers.onePrint{\n grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);padding-inline:14px;\n background:linear-gradient(180deg,transparent 20px,#d3ac7229 20px 21px,#cead7299 21px 22px,transparent 23px),\n radial-gradient(ellipse at 72% -17%,#ffc87d42,transparent 70%),linear-gradient(125deg,#28262a,#1c252c)\n}\n#wallHangers.onePrint button{height:100%;grid-template-rows:minmax(0,1fr);padding-bottom:22px}\n#wallHangers.onePrint img{max-height:min(100%,374px)}\n/* A dark cloth cover beside a page of small appointments. */\n#promises{position:absolute;inset:0;z-index:12;background:#040d18a3;display:grid;place-items:center;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);padding:max(12px,max(env(safe-area-inset-top),var(--outer-top,0px))) max(14px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(12px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(14px,max(env(safe-area-inset-left),var(--outer-left,0px)));touch-action:none}\n.promiseBook{height:min(602px,87vh,100%);max-height:100%;width:min(930px,100%);display:grid;grid-template-columns:1.02fr 1fr;background:#163137;border:1px solid #f7da9b8c;border-radius:24px;overflow:hidden;box-shadow:0 16px 90px #04091299,0 0 0 5px #203537,0 0 0 6px #e6d2a857;isolation:isolate}\n.promiseBook button{font-weight:500}\n#promiseCover{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:flex-end;background:#11373c}\n#promiseCover:after,#promiseView{position:absolute;inset:0;pointer-events:none;content:\"\";z-index:-1}\n#promiseView{background-size:cover;background-position:center;image-rendering:auto;transition:opacity .2s;opacity:.99}\n#promiseCover:after{background:linear-gradient(0deg,#081a2bfc,#0c2337df 28%,#0a1b2d82 54%,#0e1d2b0d 84%,#070c1866),linear-gradient(-90deg,#0004,#0000 7%)}\n.pcHead{position:absolute;inset:8% 0 auto;display:flex;align-items:center;justify-content:center;gap:14px;text-shadow:0 1px 9px #081429;letter-spacing:.25em;font:600 11px var(--title);color:#fff0cd}\n.pcHead i{width:33px;height:1px;background:#ffe1ac9e}\n.pcWords{width:100%;padding:clamp(21px,3vw,49px);color:#fff3d8;text-align:left;display:grid;justify-items:start;align-items:end;grid-template-columns:1fr}\n#promises .folioFace,#dawnFace .folioFace{display:block;background-size:1000% 1000%;background-color:#355063}\n#promiseCast{display:flex;margin-bottom:17px}\n#promiseCast .folioFace{width:65px;height:65px;border-radius:50%;box-shadow:0 0 0 1px #31241e,0 6px 15px #02081466;outline:1px solid #ffdfa6;border:3px solid #243644;margin-right:-7px}\n#promiseCast .folioFace:nth-child(2){transform:translateY(8%) scale(.85)}\n.pcWhen{font-size:12px;letter-spacing:.16em;color:#ffe1a8;font-weight:500;line-height:1.52}\n#promiseTitle{font:600 clamp(26px,3vw,36px)/1.27 var(--title);letter-spacing:.08em;margin:8px 0 10px;text-shadow:0 2px 12px #020b1c}\n#promiseLetter{color:#f8efdfdd;font-size:15px;font-weight:400;line-height:1.8;letter-spacing:.034em;max-width:26em;min-height:3.6em;margin:0 0 19px;white-space:pre-line}\n#promiseGo{height:46px;border-radius:35px;padding:0 24px;gap:18px;letter-spacing:.09em;font-size:15px;box-shadow:0 6px 22px #0a0e1878}\n#promiseGo svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7}\n.pcPage{display:grid;min-height:0;min-width:0;grid-template-rows:auto minmax(0,1fr) auto;color:#442e23;background:radial-gradient(ellipse at top right,#fffae7aa,transparent 65%),linear-gradient(90deg,#61441f33,transparent 5%),#f2e6cf}\n.pcPage header,.pcPage footer,.pcTabs,.pcLine{display:flex;align-items:center}\n.pcPage header{padding:17px 22px 12px 28px;justify-content:space-between;border-bottom:1px solid #7a593b36}\n.pcPage button{color:#50372b;box-shadow:none}\n.pcPage .xBtn{color:#6e533e;border:1px solid #a7896254;background:#e1c8a53b}\n.pcTabs{gap:20px}\n.pcTabs button{position:relative;font:600 17px/36px var(--title);letter-spacing:.1em;color:#856849;padding:0}\n.pcTabs button[aria-pressed=true]{color:#164d4e}\n.pcTabs button[aria-pressed=true]:after{content:\"\";position:absolute;inset:auto .2em -4px .1em;height:2px;border-radius:2px;background:#30605b}\n#promiseList{padding:9px 15px 12px 19px;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#98744e60 transparent;touch-action:pan-y;scroll-padding:12px}\n#promiseList .pcLine{width:100%;gap:14px;padding:13px 14px;text-align:left;justify-content:flex-start;min-height:75px;border-bottom:1px solid #73573826;transition:background .2s;position:relative;touch-action:pan-y}\n#promiseList .pcLine[aria-current=true]{border-color:transparent;background:#1e524f14;box-shadow:inset 0 0 0 1px #3e695a6b;border-radius:12px;color:#174744}\n#promiseList .pcLine:hover{background:#73522d11}\n.pcLine .folioFace,.pcMark{width:48px;height:48px;border-radius:50%;flex:none;box-shadow:0 0 0 1px #6853384a;overflow:hidden}\n.pcMark{display:grid;place-items:center;background:#32645d;color:#ffe9b2;font:600 21px var(--title);border:3px double #cfa369}\n.pcLine>div{flex:1;min-width:0;display:grid;gap:5px}\n.pcLine strong{font:600 17px/1.4 var(--title);letter-spacing:.055em;white-space:normal}\n.pcLine small{font-size:12px;line-height:1.45;color:#77593f;letter-spacing:.04em;white-space:normal}\n.pcLine em{border:1px solid #9c442f99;font:500 11px/1.5 var(--title);letter-spacing:.09em;padding:3px 4px 3px 6px;color:#953d2e;transform:rotate(-5deg);white-space:nowrap;border-radius:4px}\n.pcLine em.blank{font:400 23px/1 var(--title);border:0;transform:none;color:#9e7d57}\n.pcPage footer{justify-content:center;gap:clamp(8px,1.25vw,17px);border-top:1px solid #8561393a;padding:7px 9px}\n.pcPage footer button{height:38px;font-size:13px;color:#584331;letter-spacing:.045em;white-space:nowrap}\n.pcPage footer i{height:12px;width:1px;background:#6f4b2845}\n#firstDates{color:#ffe3ad;border-color:#d4b67d88!important;background:linear-gradient(140deg,#225658aa,#173044d8)!important}\n#datesFromLetter{display:flex;color:#6d3d2b;background:#c5833318;border:1px solid #98573166;font-size:13px;letter-spacing:.05em;border-radius:22px;margin-top:14px;padding:8px 16px;min-height:36px}\n#dawnCue{position:absolute;pointer-events:none;left:50%;top:calc(var(--top,14px) + 22px);transform:translateX(-50%);z-index:3;display:flex;align-items:center;gap:9px;color:#fff6d9;padding:8px 19px;border-radius:60px;background:#0b1d2abf;box-shadow:0 2px 28px #06152738,inset 0 0 0 1px #ffedbd35;font-size:14px;letter-spacing:.09em;backdrop-filter:blur(6px);max-width:54vw;text-align:center;line-height:1.4}\n#dawnCue i{flex:none;width:6px;height:6px;transform:rotate(45deg);box-shadow:0 0 8px #f6cf87;border:1px solid #ffe09e;background:#fff3b4}\n#dawnHush,#dawnSky{position:absolute;pointer-events:none;inset:0;opacity:0;width:100%;height:100%}\n#dawnHush{background:radial-gradient(ellipse,#1f394900 28%,#111d3cbe 89%);transition:opacity .42s}\n:host(.bare) :is(#dawnCue,#dawnSky),:host(.companions) #dawnCue{visibility:hidden}\n@media(orientation:landscape) and (max-height:600px){\n .promiseBook{height:100%;width:min(785px,100%);border-radius:17px}\n .pcWords{padding:16px 23px}.pcHead{display:none}#promiseCast{margin-bottom:9px}#promiseCast .folioFace{width:43px;height:43px}\n #promiseTitle{font-size:25px;margin:4px 0 6px}#promiseLetter{font-size:13px;line-height:1.57;margin:0 0 11px}\n #promiseGo{height:38px;font-size:13px}.pcWhen{font-size:11px}\n .pcPage header{padding:7px 12px 7px 20px}.pcTabs{gap:15px}.pcTabs button{font-size:15px;line-height:32px}.pcTabs button[aria-pressed=true]:after{bottom:0}\n #promiseList{padding:6px 12px}.pcLine .folioFace,.pcMark{width:40px;height:40px}\n #promiseList .pcLine{padding:8px;gap:11px;min-height:62px}.pcLine strong{font-size:15px}.pcLine small{font-size:11px;letter-spacing:.01em}.pcLine>div{gap:2px}\n .pcPage footer{padding:3px}.pcPage footer button{height:34px;font-size:12px}\n #dawnCue{top:calc(var(--top,12px) + 5px);font-size:12px;padding:7px 12px;max-width:min(42vw,calc(100vw - 338px))}\n}\n@media(max-width:680px) and (orientation:landscape){\n .pcWords{padding:12px 15px}#promiseTitle{font-size:21px}.pcLine small{font-size:10px}.pcLine em{font-size:10px;letter-spacing:0}\n .pcPage footer{gap:5px}.pcPage footer button{font-size:11px}\n #promiseList .pcLine{padding:7px 6px;gap:7px}#promiseList{padding:5px 7px}\n #promiseGo{font-size:12px}\n}\n@media(orientation:portrait),(max-width:520px){\n .promiseBook{height:100%;width:min(500px,100%);grid-template-columns:1fr;grid-template-rows:minmax(206px,41%) minmax(0,1fr);border-radius:19px}\n .pcWords{padding:17px 20px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px}\n .pcHead{display:none}\n #promiseCast{grid-row:1/3;grid-column:2;margin:0;align-self:center;justify-self:end}\n #promiseCast .folioFace{width:49px;height:49px}\n #promiseTitle{font-size:24px;margin:4px 0 8px}\n #promiseLetter{grid-column:1/-1;font-size:14px;line-height:1.56;margin:0 0 10px;max-width:100%;min-height:0}\n #promiseGo{height:37px;font-size:13px}.pcWhen{font-size:11px}\n .pcPage header{padding:7px 15px 7px 21px}.pcTabs button{font-size:16px}\n #promiseList{padding:7px 12px}#promiseList .pcLine{min-height:68px;gap:11px;padding:8px}\n .pcLine strong{font-size:16px}.pcLine .folioFace,.pcMark{width:44px;height:44px}.pcLine small{font-size:11px}\n .pcPage footer{padding:3px}.pcPage footer button{font-size:12px}\n #dawnCue{top:calc(var(--top,12px) + 95px);max-width:85vw;font-size:12px;width:max-content}\n}\n@media(max-width:380px) and (orientation:portrait),(max-height:635px) and (orientation:portrait){\n #promises{padding:9px}#promiseTitle{font-size:21px}.pcWords{padding:10px 14px}#promiseLetter{font-size:12.5px}#promiseCast .folioFace{width:39px;height:39px}\n #shortWays{gap:4px}#shortWays button{padding-inline:9px;font-size:12px}#shortWays button svg{display:none}\n}\n\n\n#dawnCue.whileSpeaking{visibility:hidden}\n#frostTable{position:absolute;inset:0;z-index:14;display:flex;align-items:center;justify-content:center;gap:clamp(15px,4vw,48px);padding:calc(var(--top) + 4px) calc(var(--far) + 12px) calc(var(--base,12px) + 6px) calc(var(--near) + 12px);background:radial-gradient(ellipse at 38% 49%,#07324882,#091426ee);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#f0fbff}\n#frostGlass{position:relative;width:min(54vw,calc(100svh - 72px),502px);aspect-ratio:1;box-shadow:0 12px 50px #0006,0 0 0 1px #fff1bf99,inset 0 0 36px #9cecff88;background:linear-gradient(141deg,#448ba86b,#4294b526);border-radius:20px;overflow:hidden}\n#frostGlass i{pointer-events:none;position:absolute;inset:6px;border:1px solid #ecfbff45;border-radius:14px}\n#frostPaper{display:block;touch-action:none;cursor:crosshair;width:100%;height:100%}\n#frostTable article{width:200px;text-align:left}\n#frostTable h2{font:600 24px/1.45 var(--title);letter-spacing:.04em;margin:8px 0}\n#frostTable p{font-size:14px;line-height:1.8;color:#d2e3ee;margin:8px 0 20px}\n#frostTable small{color:var(--sun);letter-spacing:.19em}\n#frostTable article div{display:flex;gap:8px;margin-bottom:10px}\n#frostTable button{border-radius:28px;font-size:14px;min-height:40px;width:100%;background-color:#1727349e;border:1px solid #fff3ce45}\n#frostTable button.special{background:linear-gradient(105deg,#f7efcb,#ffcc88);color:#342622;font-weight:600}\n#frostTable button:disabled{opacity:.5}\n@media(orientation:portrait),(max-width:500px) and (min-height:462px){\n #frostTable{flex-direction:column;gap:16px}\n #frostGlass{width:min(81vw,calc(100svh - 282px),484px)}\n #frostTable article{width:min(78vw,324px);text-align:center}\n #frostTable h2{font-size:20px;margin:4px 0}\n #frostTable p{font-size:13px;margin:4px 0 12px}\n #frostGuide br{display:none}\n}\n@media(max-height:345px){#frostTable article{width:172px}#frostTable h2{font-size:19px}#frostTable p{font-size:12px;margin:6px 0 11px}#frostTable button{min-height:36px;font-size:13px}}\n\n#frostTable article div button{min-width:0;width:auto;flex:1 1 0;padding:0 4px}\n</style><canvas id=\"pan\" tabindex=\"0\" aria-label=\"平视漫步，拖动环视，点地面或用 WASD 走动\"></canvas>\n<div id=\"shutter\"></div>\n<div class=\"trim\">\n  <header><h2 id=\"title\"></h2><p><i></i><span id=\"hour\"></span><b></b><span id=\"place\"></span></p></header>\n  <button id=\"stick\" aria-label=\"按住摇杆行走\"><i></i><b></b></button>\n  <nav class=\"glass\" id=\"walknav\" aria-label=\"沿途景点\">\n    <button id=\"backward\" title=\"上一处\" aria-label=\"上一处\"><svg viewBox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"/></svg></button>\n    <button id=\"here\" title=\"选择落脚点\" aria-haspopup=\"true\" aria-expanded=\"false\">\n      <svg viewBox=\"0 0 24 24\" class=\"compass\"><circle cx=\"12\" cy=\"12\" r=\"9.7\"/><g id=\"bearing\"><path d=\"m12 5 3 7h-6z\" fill=\"currentColor\"/><path d=\"m9 12 3 7 3-7\"/></g></svg>\n      <strong></strong><svg viewBox=\"0 0 24 24\" class=\"caret\"><path d=\"m5 15 7-7 7 7\"/></svg>\n    </button>\n    <button id=\"forward\" title=\"下一处\" aria-label=\"下一处\"><svg viewBox=\"0 0 24 24\"><path d=\"m9 5 7 7-7 7\"/></svg></button>\n    <hr>\n    <button id=\"cruise\" aria-label=\"自动漫游\" title=\"沿路慢慢走\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 19h14a3 3 0 0 0 0-6h-5M5 19a2 2 0 1 0 0 .1zm6-10a4 4 0 1 0-8 0c0 2 4 6 4 6s4-4 4-6ZM7 9h.1M16 4l5 3-5 3z\"/></svg><span>慢游</span></button>\n    <button id=\"way\" title=\"问路 · N\" aria-expanded=\"false\" aria-controls=\"waypoints\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v18M4 5h14l3 3-3 3H4zM20 14H6l-3 3 3 3h14z\"/></svg><span>问路</span></button>\n  </nav>\n  <div id=\"waypoints\" class=\"glass\" aria-label=\"步行带路\" hidden></div>\n  <div id=\"progress\" class=\"glass\" hidden><i></i><span id=\"walkTo\"></span><small id=\"remains\"></small><button id=\"stopWay\" aria-label=\"停止带路\">停下</button></div>\n  <div id=\"nearby\" class=\"glass\" hidden aria-live=\"polite\">\n    <div id=\"via\"></div><div id=\"options\"></div>\n    <button id=\"roadDismiss\" aria-label=\"留在这里\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  </div>\n  <div id=\"companion\" class=\"glass\" hidden>\n    <div><strong id=\"whoName\"></strong><small id=\"whoJob\"></small></div>\n    <button class=\"special\" id=\"meet\"><span id=\"meetLabel\">个人页</span><svg viewBox=\"0 0 24 24\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n    <button id=\"unfocus\" aria-label=\"结束近景\" title=\"继续漫步 · Esc\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  </div>\n  <div id=\"list\" class=\"glass\" hidden></div>\n  <nav id=\"actions\" aria-label=\"身边的事\">\n    <button id=\"encounter\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 4 .5-4H6a2 2 0 0 1-2-2zM8 8h8m-8 4h5\"/></svg><span></span></button>\n    <button id=\"stairs\" class=\"glass\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M3 20h6v-5h5v-5h6V4M4 11l6-6M4 5h6v6\"/></svg><span>下楼</span></button>\n    <button id=\"lotus\" class=\"special\" hidden title=\"放一盏莲灯 · L\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 18C8 14 7 9 12 3q7 9 0 15Zm-.5 0Q2 17 2 8q4 .2 7 4m3.5 6Q22 17 22 8q-4 .2-7 4M4 20q4 1 8 0t8 0\"/></svg><span>放莲灯</span><i></i></button>\n    <button id=\"boat\" class=\"glass\" hidden title=\"泛舟湖上 · B\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 14q2 4 5 4h10q3 0 5-4H2Zm10 0V2l-8 9h8m3-6 5 6h-5zM4 21h16\"/></svg><span>乘船</span></button>\n  </nav>\n  <nav id=\"optics\" class=\"glass\" aria-label=\"环境与留影\">\n    <button id=\"clock\"></button><button id=\"wet\"></button><button id=\"listen\"></button><hr>\n    <button id=\"photo\" title=\"保存无界面照片 · O\" aria-label=\"留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"12.5\" r=\"3.6\"/></svg></button>\n    <button id=\"fastMore\" type=\"button\" title=\"更多\" aria-label=\"声音设置、隐藏界面与帮助\" aria-haspopup=\"true\" aria-expanded=\"false\" aria-controls=\"moreShelf\"><svg viewBox=\"0 0 24 24\"><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"5\" cy=\"12\" r=\"1.84\"/><circle cx=\"12\" cy=\"12\" r=\"1.84\"/><circle cx=\"19\" cy=\"12\" r=\"1.84\"/></g></svg></button>\n    <div id=\"moreShelf\" class=\"glass\" role=\"group\" aria-label=\"更多工具\">\n    <button id=\"levels\" title=\"音乐和环境声\"></button>\n    <button id=\"clean\" title=\"隐藏界面 · H\" aria-label=\"隐藏界面\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 12c6-10 14-10 20 0-6 10-14 10-20 0Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg></button>\n    <button id=\"manual\" aria-label=\"操作说明\" title=\"操作说明 · ?\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M9.2 9a3 3 0 1 1 4.8 2.4Q12 12.6 12 14m0 3h.1\"/></svg></button>\n    </div>\n  </nav>\n  <p id=\"how\" class=\"glass\"></p>\n  <p id=\"cue\" role=\"status\" hidden></p>\n  <div id=\"whose\" hidden></div>\n</div>\n<section id=\"learn\" class=\"glass\" aria-label=\"漫步说明\" hidden>\n <button id=\"ok\" aria-label=\"收起说明\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n <h3>一起走走</h3><p id=\"idea\"></p>\n <div><span>朝四周看</span>拖动，滚轮或双指变焦</div>\n <div><span>往前走</span>点地面、WASD 或摇杆</div>\n <div><span>选旅伴</span>点头像或按 C，最多两人</div>\n <div><span>同行手记</span>J 看回信、画烟花、分享邀请</div>\n <div><span>沿途活动</span>走进新场景，点金色按钮或按 E</div>\n <div><span>去出口</span>点问路或按 N 带路</div>\n <div><span>到达路口</span>步行可直穿，马车按 E 选</div>\n <div><span>走快一点</span>按住 Shift 行走</div>\n <div><span>换个地方</span>点景点名或左右箭头</div>\n <div><span>停下慢游</span>拖动画面或再点一次</div>\n <div><span>旅伴</span>P 个人页，C 选人，J 手记</div>\n <div><span>留影</span>K 合影，O 风景，H 隐藏界面</div>\n <div><span>回到俯瞰</span>右上角或 Esc</div>\n <small>R 下雨　 M 声音　 G 地图　 F 全屏</small>\n</section>\n<section id=\"reel\" hidden aria-label=\"星灯夜游\">\n  <div id=\"slug\"><div><i></i><span>星灯夜游</span><b></b><span id=\"part\"></span><i></i></div><h3 id=\"lyric\"></h3></div>\n  <div id=\"reelnav\" class=\"glass\">\n    <button id=\"reelhold\" title=\"暂停夜游\" aria-label=\"暂停夜游\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\"/></svg></button>\n    <button id=\"reelskip\" title=\"下一幕\" aria-label=\"下一幕\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5v14l11-7zM19 5v14\"/></svg></button>\n    <button id=\"reelsound\" aria-label=\"音乐\"></button>\n    <button id=\"reelshot\" title=\"留影 · P\" aria-label=\"留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z\"/></svg></button>\n    <button id=\"free\">自由漫步</button>\n  </div>\n  <div id=\"running\"><i></i></div>\n  <p id=\"pitchmark\" hidden></p>\n</section>\n<section id=\"overture\" aria-label=\"星灯夜游\" hidden>\n <div id=\"frontnav\">\n   <button id=\"frontsound\" class=\"glass\" type=\"button\" aria-label=\"原声\"></button>\n   <button id=\"frontmap\" class=\"glass\" type=\"button\" aria-label=\"马车地图\" title=\"马车地图 · G\">\n    <svg viewBox=\"0 0 24 24\"><path d=\"m2.8 5.9 6.2-3 6 2.5 6.2-2.6v15.4l-6.2 3-6-2.6-6.2 2.6zM9 3v15.6m6-13.3v15.8\"/></svg>地图\n   </button>\n </div>\n <div id=\"verse\">\n  <div id=\"lampmark\" aria-hidden=\"true\">\n   <i></i>\n   <svg viewBox=\"0 0 122 78\" stroke-width=\"1.24\">\n    <path d=\"M42 50a26 26 0 1 1 38 0\" opacity=\".74\" stroke-dasharray=\"1.35 3.4\"/>\n    <path d=\"M48.6 48.7A22 22 0 1 1 73.5 49M61 5V1M37 16l3 2M85 16l-3 2\" />\n    <path d=\"M65 14c-12 2-14 21 2 23 3 .4 6-.6 8-2.5-6.6 14-30.7 8.4-28-7.5 1.2-8.9 10-14.1 18-13Z\" fill=\"currentColor\" stroke=\"none\"/>\n    <path d=\"m69 18 1.55 5.22L76 25l-5.45 1.68L69 32l-1.65-5.32L62 25l5.35-1.78Z\" fill=\"currentColor\" stroke=\"none\"/>\n    <path d=\"M61 64C54 58 53 50 61 42c8 8 7 16 0 22ZM60 64C49 63 43 55 42 45q10 2 14 8M62 64q15-2 18-19-9 2-14 8M54 64q-19 1-23-11 8 0 14 4m23 7q19 1 23-11-8 0-14 4M18 64h20m46 0h20M40 69h42M54 74h14\"/>\n    <g fill=\"currentColor\" stroke=\"none\"><path d=\"m15 43 1.4 5.4L22 50l-5.6 1.4L15 57l-1.4-5.6L8 50l5.6-1.6Zm92 0 1.4 5.4L114 50l-5.6 1.4L107 57l-1.4-5.6L100 50l5.6-1.6Z\"/><circle cx=\"26\" cy=\"33\" r=\"1.46\"/><circle cx=\"96\" cy=\"33\" r=\"1.46\"/></g>\n   </svg><i></i>\n  </div>\n  <h1>星灯夜游</h1>\n  <p id=\"nights\">边境的村落<i></i>林间酒馆<i></i>木莲湖畔</p>\n  <div id=\"frontactions\">\n    <button id=\"embark\" title=\"开始夜游 · 回车\" aria-label=\"开始夜游，约九十秒\">\n     <svg viewBox=\"0 0 24 24\"><path d=\"M6 4v16l13.7-8z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n     <b>启程</b><span>约 90 秒</span>\n    </button>\n    <button id=\"ramble\" title=\"自由漫步 · Esc\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.7\"/><path d=\"m16.3 6.9-2.38 6.9L7 16.9l2.72-7.1zM12 12l4.3-5.1M13.92 13.8 9.72 9.8\"/></svg>自由漫步</button>\n  </div>\n </div>\n</section>\n<div id=\"friendsDock\" hidden>\n  <button class=\"glass\" id=\"pair\" aria-label=\"选择同行伙伴\" title=\"选择同行伙伴 · C\">\n    <span id=\"heads\"></span><span id=\"pairName\">邀同行</span>\n    <svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg>\n  </button>\n  <button class=\"glass\" id=\"albumBtn\" title=\"个人页 · P\">个人页</button>\n  <button class=\"glass\" id=\"keeps\" title=\"同行手记 · J\" aria-label=\"同行手记\">\n   <svg viewBox=\"0 0 24 24\"><path d=\"M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1ZM12 6v14M7 9l2 .4m-2 3 2 .4m6-3.4 2-.4m-2 3.8 2-.4\"/></svg>\n   <b id=\"sealCount\"></b>\n  </button>\n</div>\n<div id=\"skySpeech\" hidden><b></b><span></span></div>\n<div id=\"arrival\" hidden><i></i><span></span><i></i></div>\n<button id=\"together\" class=\"glass\" title=\"邀请对方同行\">邀同行</button>\n<button id=\"doScene\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M11 2c-1 6-3 8-9 9 6 1 8 3 9 9 1-6 3-8 9-9-6-1-8-3-9-9ZM19 2v5m-2.5-2.5h5M19 16v6m-3-3h6\"/></svg><span></span></button>\n<section id=\"buddies\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"选择旅伴\">\n <article>\n  <header><div><small id=\"partyHeading\">今夜同游</small><h2>选个旅伴</h2></div>\n    <div id=\"slots\"></div>\n    <button class=\"xBtn\" id=\"leaveParty\" aria-label=\"关闭旅伴册\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n  </header>\n  <div class=\"leftBook\">\n    <div class=\"findFriend\"><svg viewBox=\"0 0 24 24\"><circle cx=\"10\" cy=\"10\" r=\"6.5\"/><path d=\"m15 15 6 6\"/></svg><input type=\"search\" placeholder=\"搜名字或职业\" autocomplete=\"off\" id=\"findFriend\" aria-label=\"搜名字或职业\"><small id=\"friendTotal\"></small></div>\n    <div id=\"gallery\"></div>\n  </div>\n  <div class=\"rightBook\">\n    <button id=\"stand\" aria-label=\"让小人转身\"><span class=\"floor\"></span><canvas height=\"62\" width=\"74\" id=\"standee\"></canvas></button>\n    <div class=\"friendBio\"><div class=\"friendName\"><h3 id=\"friendName\"></h3><small id=\"friendJob\"></small></div>\n     <div id=\"wardrobe\"></div>\n     <p id=\"friendWords\"></p>\n    </div>\n    <div id=\"personActions\">\n     <button id=\"murmur\" class=\"glass\">聊聊</button>\n     <button id=\"albumLink\" class=\"glass\" hidden>个人页</button>\n     <button id=\"befriend\" class=\"special\"></button>\n    </div>\n  </div>\n  <footer><button id=\"unpair\">独自走走</button><button id=\"portraitTogether\" title=\"一起留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v13H3z\"/><circle cx=\"12\" cy=\"13\" r=\"4.2\"/></svg>合影</button><button id=\"letsGo\" class=\"special\">一起走</button></footer>\n </article>\n</section>\n<section id=\"journal\" class=\"velvet\" hidden role=\"dialog\" aria-label=\"同行手记\" aria-modal=\"true\"><article>\n <header><div><small>星 灯 同 行</small><h2>同行手记</h2></div><button class=\"xBtn\" id=\"journalClose\" aria-label=\"合上手记\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <div id=\"journalList\"></div>\n <p id=\"journalLine\"></p>\n <input id=\"inviteLink\" type=\"text\" readonly aria-label=\"同行邀请链接\" hidden><div class=\"journalActions\"><button class=\"glass\" id=\"copyInvite\">复制邀请</button><button id=\"goPhoto\" class=\"special\">一起合影</button><button id=\"againWhale\" class=\"glass\">去看星鲸</button></div>\n</article></section>\n<section id=\"activity\" class=\"glass\" hidden role=\"dialog\" aria-label=\"沿途活动\"><header><span id=\"actMark\"></span><button id=\"stopGame\" class=\"xBtn\" aria-label=\"结束活动\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <h3 id=\"actName\"></h3><p id=\"actText\"></p><div id=\"choices\"></div><div id=\"actSteps\"></div></section>\n<div id=\"fireflies\" hidden></div>\n<section id=\"memo\" class=\"velvet\" hidden role=\"dialog\" aria-label=\"旅行明信片\" aria-modal=\"true\">\n  <article><div><canvas id=\"film\"></canvas></div><footer><button id=\"outFilm\" class=\"glass\">收起</button><button id=\"downloadFilm\" class=\"special\">存下合影</button><button id=\"shareFilm\" class=\"glass\" hidden>分享</button></footer></article>\n</section>\n<section id=\"beginStory\" hidden>\n <div id=\"introTop\"><span><i></i>朝圣者之道</span><div id=\"shortWays\">\n  <button class=\"glass\" id=\"resumeStop\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M3 5v6h6M4 10a8.5 8.5 0 1 1 .6 6M12 7v5l4 2\"/></svg><b>继续</b></button>\n  <button id=\"firstDates\" class=\"glass\" aria-label=\"明天见，翻开角色约定\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 6h18v13H3zM3 7l9 7 9-7\"/></svg><b>赴约</b></button>\n  <button class=\"glass\" id=\"springStart\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 15q-2.6-2.7 0-5t0-5M12 13q-2.7-2.7 0-5t0-6M16 15q-2.7-2.7 0-5t0-5M5 12c-6 2-3 8 7 8s13-6 7-8\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"M2 5h20v14H2zM2 6l10 7L22 6\"/></svg><b>去浴场</b></button>\n  </div><button id=\"earlySound\" class=\"glass\" aria-label=\"开启声音\"></button></div>\n <div id=\"introType\">\n  <svg class=\"skySigil\" viewBox=\"0 0 200 48\"><path d=\"M5 33h57l10-6 12 6h8m16 0h8l12-6 10 6h57M66 33l6 5 6-5M122 33l6 5 6-5M100 3q-1 18-14 21 13 2 14 20 2-18 14-20-13-3-14-21Z\"/><path d=\"M88 11 126 38M111 11 74 38\" opacity=\".48\"/><circle cx=\"100\" cy=\"24\" r=\"16\" opacity=\".8\"/></svg>\n  <h1>星灯同行</h1><p>风铃响过三次，星鲸就会游回来。</p>\n  <div id=\"welcomePals\"></div>\n  <div class=\"startButtons\"><button id=\"setOut\" class=\"special\">一起出发 <svg viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></svg></button><button id=\"selectFirst\" class=\"glass\">挑选旅伴</button><button id=\"albumStart\" class=\"glass\">个人页</button></div>\n </div>\n <div id=\"introFoot\"><span>拖动环视</span><i></i><span id=\"introHow\">WASD 行走</span><i></i><span>点角色聊天</span></div>\n</section>\n<section id=\"album\" class=\"velvet\" role=\"dialog\" aria-label=\"个人页\" aria-modal=\"true\" hidden>\n <article>\n  <header>\n   <div class=\"albumHead\"><small>星 灯 同 行</small><h2>个人页</h2></div>\n   <div class=\"folioSwitch\" aria-label=\"选择册页\"><button id=\"allPages\" aria-pressed=\"true\">角色 <b>18</b></button><button id=\"alsoPages\" aria-pressed=\"false\">旧作 <b>3</b></button></div>\n   <button class=\"xBtn\" id=\"bookBack\" aria-label=\"合上个人页\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14M5 19 19 5\"/></svg></button>\n  </header>\n  <div id=\"folioGrid\"></div>\n  <footer><button id=\"lastPage\" hidden></button><span id=\"albumInfo\">选择肖像进入个人页</span><button id=\"allPals\" class=\"glass\">挑选旅伴</button></footer>\n </article>\n</section>\n<section id=\"spring\" role=\"dialog\" aria-modal=\"true\" aria-label=\"学院浴场\" hidden>\n <article class=\"tub\">\n  <header><button id=\"changeBather\" title=\"换一位旅伴\"><i id=\"springFace\"></i><b id=\"springName\"></b><svg viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n   <div class=\"mistTitle\"><small id=\"springMark\"></small><p aria-live=\"polite\" id=\"springWhisper\"></p></div>\n   <button id=\"springBack\" class=\"xBtn\" aria-label=\"离开池畔\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n  </header>\n  <div id=\"brews\" aria-label=\"浴盐\"></div>\n  <div id=\"springChoice\"></div>\n  <div id=\"guests\" hidden><div id=\"guestFilter\"></div><div id=\"guestRoll\"></div></div>\n  <footer><div id=\"saltCaption\"></div><button class=\"special\" id=\"infuse\"></button></footer>\n </article>\n</section>\n<button id=\"pickPost\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M2 5.5h20v13H2zM2 6l10 7L22 6\"/></svg><span></span></button>\n<section id=\"letters\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"漂流纸舟\"><article>\n <header><div><small>木 莲 湖</small><h2>漂流纸舟</h2></div><button id=\"letterClose\" class=\"xBtn\" aria-label=\"合上书信\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <div id=\"paperFold\"><div id=\"envelopes\"></div><section id=\"letterSheet\"><div id=\"waxSeal\"></div><div id=\"letterText\"></div></section></div>\n <footer><button class=\"glass\" id=\"writeAgain\">再寄一封</button><button id=\"inkDate\" class=\"glass\">看烟花</button><div></div><button class=\"glass\" id=\"respondent\">个人页</button><button class=\"special\" id=\"saveLetter\">保存信笺</button></footer>\n</article></section>\n<section id=\"wishLake\" hidden role=\"dialog\" aria-label=\"湖上烟花\" aria-modal=\"true\">\n  <header id=\"sparkTop\">\n   <div id=\"skyNames\"><span id=\"skyFaces\"></span><b></b></div>\n   <button class=\"glass\" id=\"keepInk\" hidden aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 3 3 6 6 .8-4.5 4.7 1.1 6.4-5.6-3.1-5.6 3.1 1.1-6.4L3 9.8 9 9Z\"/></svg><b>收藏</b></button>\n   <button class=\"glass\" id=\"inkAudio\" aria-label=\"原声\"></button>\n   <button class=\"glass\" id=\"inkOut\" aria-label=\"回到木莲湖\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n  </header>\n  <section id=\"draftDesk\" class=\"glass\">\n    <div class=\"pencil\">\n      <div class=\"sparkHead\"><em>木 莲 湖　 /　夜 航</em><h2>画一场烟花</h2><p id=\"inkHint\"></p></div>\n      <div id=\"inkPaint\" aria-label=\"烟花颜色\"></div>\n      <div id=\"inkTools\"><button id=\"inkUndo\">撤一笔</button><i></i><button id=\"inkClear\">清空</button></div>\n    </div>\n    <div id=\"inkBox\">\n     <div class=\"inkFrame\"><canvas id=\"skyPad\" width=\"1020\" height=\"610\" aria-label=\"在星空中画出想放的烟花\"></canvas>\n      <div id=\"skyPlaceholder\" hidden>在这里画一笔</div>\n     </div>\n    </div>\n    <div class=\"plate\">\n     <button id=\"nextSketch\"><svg viewBox=\"0 0 24 24\"><path d=\"M4.5 10a8.5 8.5 0 0 1 15.4-3M20 3v5h-5M19.5 14a8.5 8.5 0 0 1-15.4 3M4 21v-5h5\"/></svg>换个图案</button>\n     <button id=\"liftOff\" class=\"special\">放到天上<svg viewBox=\"0 0 24 24\"><path d=\"m4 12 16-8-6 16-3-6zM11 14l9-10\"/></svg></button>\n    </div>\n  </section>\n  <div id=\"inBottle\" class=\"glass\" hidden>\n    <svg viewBox=\"0 0 72 66\"><path d=\"m36 5 3 17 15 5-15 4-3 18-3-18-15-4 15-5ZM15 34l1 7 7 2-7 1-1 9-2-9-6-1 6-2ZM55 4l1 6 6 2-6 1-1 7-2-7-5-1 5-2ZM46 49l1 5 5 1-5 2-1 6-2-6-4-2 4-1Z\"/></svg>\n    <p>星 灯 同 行　·　木 莲 湖</p><h2>有人给你留了一场烟花</h2>\n    <button class=\"special\" id=\"lightGift\">一起看</button>\n  </div>\n  <div id=\"inkLine\" class=\"glass\" hidden aria-live=\"polite\"><b></b><span></span></div>\n  <div id=\"sparkBar\" class=\"glass\" hidden>\n    <button id=\"againInk\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 5v6h5M4 10a8.5 8.5 0 1 1 .6 6M11 9l5 3-5 3Z\"/></svg>再放一次</button>\n    <button id=\"editInk\">我来画</button>\n    <button id=\"stillInk\" title=\"存下烟花明信片\">留影</button>\n    <button id=\"sendInk\" class=\"special\">分享烟花</button>\n  </div>\n  <div id=\"sparkNews\" class=\"glass\" role=\"status\" hidden></div>\n  <div id=\"shareSketch\" class=\"glass\" hidden><label id=\"shareHint\" for=\"skyInvite\">复制链接，让朋友打开看</label><input id=\"skyInvite\" type=\"text\" readonly aria-label=\"烟花链接\"><button id=\"closeSketch\" aria-label=\"收起链接\">好</button></div>\n</section>\n<section id=\"skyBook\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"烟花收藏\">\n <article>\n  <header><div><small>同 行 手 记</small><h2>烟花收藏</h2></div>\n  <button id=\"fromSkies\" class=\"glass\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 12H5m6-6-6 6 6 6\"/></svg>手记</button>\n  <button id=\"shelfOut\" class=\"xBtn\" aria-label=\"收起\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5 19 19M19 5 5 19\"/></svg></button></header>\n  <div id=\"skyShelf\"></div>\n  <div id=\"afterSky\">轻点一张，和那晚的旅伴再看一回。收藏保存在这台设备上。</div>\n </article>\n</section>\n<section id=\"listening\" class=\"velvet\" role=\"dialog\" aria-modal=\"true\" aria-label=\"声音\" hidden>\n <article>\n  <header>\n   <div><small id=\"acousticPlace\"></small><h2>声音</h2></div>\n   <button class=\"glass\" id=\"roomMute\"></button>\n   <button class=\"xBtn\" aria-label=\"收起声音设置\" id=\"soundBack\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6 18 18 M18 6 6 18\"/></svg></button>\n  </header>\n  <label>音乐<input type=\"range\" id=\"songLevel\" min=\"0\" max=\"100\" aria-label=\"音乐\"><output for=\"songLevel\"></output></label>\n  <label>环境<input type=\"range\" id=\"airLevel\" min=\"0\" max=\"100\" aria-label=\"环境\"><output for=\"airLevel\"></output></label>\n  <footer>\n   <button class=\"glass\" id=\"oneSound\" hidden></button>\n   <button class=\"glass\" id=\"rainSound\">只听雨声</button>\n   <button id=\"roomReset\">恢复默认</button>\n  </footer>\n </article>\n</section>\n<section id=\"dawnTalk\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"dawnWho\" aria-describedby=\"dawnLine\">\n <article>\n  <div id=\"dawnFace\"></div>\n  <section>\n   <header><span id=\"dawnWho\"></span><i></i><small id=\"dawnPlace\"></small></header>\n   <p id=\"dawnLine\" aria-live=\"polite\"></p>\n   <div id=\"dawnAnswers\"></div>\n  </section>\n </article>\n</section>\n<div id=\"dawnShutter\" aria-hidden=\"true\"></div>\n<section id=\"photoWall\" class=\"velvet\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"wallTitle\" hidden>\n <article>\n  <header>\n   <div><small id=\"wallCount\"></small><h2 id=\"wallTitle\">自室照片墙</h2></div>\n   <button id=\"wallOut\" class=\"xBtn\" aria-label=\"关上照片墙\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  </header>\n  <div id=\"wallHangers\"></div>\n  <figure id=\"wallDetail\" hidden><img id=\"wallPrint\" alt=\"\"><figcaption id=\"wallCaption\"></figcaption></figure>\n  <p id=\"wallNote\" role=\"status\"></p>\n  <footer id=\"wallActions\">\n   <button id=\"wallTogether\" class=\"glass\">一起合影</button>\n   <button id=\"wallCapture\" class=\"special\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"12.5\" r=\"3.6\"/></svg>去抓拍</button>\n  </footer>\n  <footer id=\"printActions\" hidden>\n   <button id=\"wallBack\" class=\"glass\">返回</button><button id=\"wallRemove\" class=\"glass\">摘下</button><button id=\"wallSave\" class=\"special\">保存小照</button>\n  </footer>\n </article>\n</section>\n<div id=\"filmTools\" hidden>\n <div id=\"filmIdentity\" aria-hidden=\"true\"><span id=\"filmAvatar\"></span><span id=\"filmTitle\"></span></div>\n <p id=\"filmReview\" role=\"status\"></p>\n <nav aria-label=\"合影和抓拍\"><button class=\"glass\" id=\"changePose\">换姿势</button><button class=\"glass\" id=\"filmLive\">抓拍</button><button class=\"glass\" id=\"filmWall\">照片墙</button><button class=\"glass\" id=\"hangPrint\">挂回自室</button></nav>\n</div>\n<section id=\"viewfinder\" aria-label=\"抓拍取景器\" hidden>\n <span id=\"finderPrompt\"></span>\n <button id=\"finderShot\" aria-label=\"按下快门\" title=\"按下快门 · 空格\"><i></i></button>\n <button id=\"finderOut\" aria-label=\"退出抓拍\" title=\"退出抓拍 · Esc\" class=\"glass\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n</section>\n<section id=\"promises\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"promiseTitle\" hidden>\n <div class=\"promiseBook\">\n  <div id=\"promiseCover\">\n   <div id=\"promiseView\" aria-hidden=\"true\"></div>\n   <div class=\"pcHead\"><i></i><b>星 灯 同 行</b><i></i></div>\n   <div class=\"pcWords\">\n    <div id=\"promiseCast\"></div>\n    <div class=\"pcWhen\"></div>\n    <h2 id=\"promiseTitle\"></h2>\n    <p id=\"promiseLetter\"></p>\n    <button class=\"special\" id=\"promiseGo\"></button>\n   </div>\n  </div>\n  <div class=\"pcPage\">\n   <header>\n    <div class=\"pcTabs\">\n     <button data-tab=\"dates\">约定</button>\n     <button data-tab=\"keeps\">纪念</button>\n     <button data-tab=\"notes\">手记</button>\n    </div>\n    <button id=\"promiseClose\" class=\"xBtn\" aria-label=\"合起约定\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n   </header>\n   <div id=\"promiseList\"></div>\n   <footer><button id=\"promiseHome\">回自室</button><i></i><button id=\"promisePhotos\">照片墙</button><i></i><button id=\"promisePack\">备份与恢复</button></footer>\n  </div>\n </div>\n</section>\n<div id=\"dawnCue\" role=\"status\" aria-live=\"polite\" hidden><i></i><span></span></div>\n<div id=\"dawnHush\" aria-hidden=\"true\"></div>\n<canvas id=\"dawnSky\" aria-hidden=\"true\"></canvas>\n<input type=\"file\" id=\"dawnImport\" hidden accept=\".json,application/json\">\n\n<section id=\"frostTable\" role=\"dialog\" aria-label=\"在窗上画一笔\" hidden>\n <div id=\"frostGlass\">\n  <canvas id=\"frostPaper\" width=\"640\" height=\"640\" aria-label=\"用手指或鼠标在这里画\"></canvas>\n  <i aria-hidden=\"true\"></i>\n </div>\n <article>\n  <small>自室　·　清晨</small>\n  <h2>在窗上画一笔</h2>\n  <p id=\"frostGuide\">把手指贴在玻璃上。<br>明早还会见到它。</p>\n  <div><button id=\"frostUndo\">撤一笔</button><button id=\"frostExit\">算了</button></div>\n  <button class=\"special\" id=\"frostDone\" disabled>留给他看</button>\n </article>\n</section>\n","program":{"vert":"#version 300 es\nprecision highp float;\nlayout(location=0) in vec3 P;\nlayout(location=1) in vec2 ST;\nlayout(location=2) in vec4 tint;\nlayout(location=3) in vec3 offset;\nout vec4 m;\nout vec3 world;\nout vec2 uv;\nflat out int k;\nflat out float centerD;\nflat out vec2 anchor;\nuniform vec4 rot,eye,lens,light;\nuniform int pass;\nuniform vec3 origin;\nvoid main(){\n k=int(offset.z+.12);\n centerD=k==2?distance(P.xz,eye.xz):1000.;\n vec3 q=P;anchor=P.xz;\n if(k==8){\n  float f=offset.x;\n  q.z+=offset.y*f*(1.1+sin(5.*f+light.x*2.44+P.x*.043)+.52*sin(7.*f+light.x*3.5+P.z*.2));\n  q.y+=f*f*.58*sin(P.x*.174+light.x*2.55);\n }\n bool bill=k==1||k==2||k==6||k==4;\n if(bill){\n   float dx=offset.x+(k==1?.009*offset.y*sin(light.x*.49+P.x+P.z*.7):0.);\n   vec2 rt=rot.yx*vec2(1.,-1.);\n   if(k!=4){\n    vec2 v=eye.xz-q.xz;\n    if(dot(v,v)>.0001)rt=normalize(vec2(v.y,-v.x));\n   }\n   if(pass==2)rt=vec2(.54,.842);\n   q.xz+=dx*rt;\n   q.y+=offset.y;\n   if(k==4){\n    q.y-=offset.y*(1.-rot.w);\n    q.xz+=rot.xy*rot.z*offset.y;\n    q.xz+=rot.xy*1.75;\n   }\n }\n world=q;uv=ST;m=tint;\n if(pass==2){\n   vec2 p=(q.xz-origin.xz+q.y*vec2(.661,-.394))/origin.y;\n   gl_Position=vec4(p,-q.y/680.,1.);\n   return;\n }\n if(pass==1)q.y=eye.w*2.-q.y;\n vec3 d=q-eye.xyz;\n float depth=-dot(d.xz,rot.xy);\n float z=depth*rot.w+d.y*rot.z;\n float x=dot(d.xz,vec2(rot.y,-rot.x));\n float y=d.y*rot.w-depth*rot.z;\n gl_Position=vec4(x*lens.x,y*lens.y,z*lens.z-lens.w,z);\n}\n","frag":"#version 300 es\nprecision highp float;precision highp int;\nprecision highp sampler2DShadow;\nuniform highp sampler2D book,reflection;\nuniform highp sampler2DShadow shade;\nuniform vec4 light,eye,screen,moon,cabin;\nuniform vec3 origin,weather;\nuniform highp sampler3D irradiance;\nuniform vec4 fire[16];\nuniform vec3 glow[16];\nuniform int pass,which,album;\nuniform vec4 roadGate,roadState;\nuniform float doorTop;\nuniform vec2 dawnTone;\n\nin vec4 m;\nin vec3 world;\nin vec2 uv;\nflat in int k;\nflat in float centerD;\nflat in vec2 anchor;\nout vec4 result;\nfloat hash(vec2 p){\n vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+31.32);return fract((v.x+v.y)*v.z);\n}\nfloat noise(vec2 p){\n vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);\n return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);\n}\nfloat lit(){\n vec2 st=.5+.5*(world.xz-origin.xz+world.y*vec2(.661,-.394))/origin.y;\n float z=.5-world.y/1360.;\n float bias=min(.0045,.00054+1.68*max(abs(dFdx(z)),abs(dFdy(z))));\n float d=1.05/screen.w;\n vec3 p=vec3(st,z-bias);\n float s=texture(shade,p)*.34;\n s+=texture(shade,p+vec3(d,d*.34,0.))*.22;\n s+=texture(shade,p+vec3(-d*.37,-d,0.))*.22;\n s+=texture(shade,p+vec3(-d*.87,d*.77,0.))*.22;\n return mix(s,1.,smoothstep(.444,.50,max(abs(st.x-.5),abs(st.y-.5))));\n}\nvec3 lamp(vec3 p){\n vec3 sum=album==1?vec3(0.):texture(irradiance,(p+vec3(135.,63.,135.))/vec3(2088.,270.,2088.)).rgb;\n if(album==0&&(which!=4||world.y>45.0))return sum;\n for(int i=0;i<16;i++){\n  vec3 d=p-fire[i].xyz;\n  float a=max(0.,1.-dot(d,d)*fire[i].w);\n  sum+=a*a*glow[i];\n }\n return sum;\n}\nvec2 ripples(vec2 p,float t){\n vec2 b=p*.07;\n float a=sin(b.x*.68+b.y*1.7+t*.87+sin(b.y*.31-t*.68))+.53*cos(b.x*1.13-b.y*2.04+t*1.37);\n vec2 h=vec2(noise(b+vec2(t*.44,-t*.41)),noise(b.yx*vec2(2.1,.49)-t*.31))-.5;\n h+=.46*(noise(b*vec2(2.24,4.3)+t*.74)-.5);\n return h*vec2(.59,1.04)+a*vec2(.06,.16);\n}\nfloat ring(vec2 p,float t){\n vec2 grid=floor(p);float id=hash(grid),v=fract(id+t*1.71);\n vec2 c=.5+.55*(vec2(hash(grid.yx+5.),id)-.5);\n float r=length(fract(p)-c);\n return (1.-smoothstep(.01,.045,abs(r-v*.263)))*(1.-v)*(1.-v);\n}\n// 三层火舌沿炉膛前后分布。向上的热流拖长纹理，每一层分别在铁栏与木柴后测试深度。\nvec3 fireColor(vec3 point,float t,float fuel){\n float layer=clamp((584.4-point.x)/2.72,0.,2.);\n float heat=1.+.27*fuel;\n float h=(point.y-76.2)/((23.6-4.7*layer)*heat);\n float x=point.z-210.;\n vec2 flow=vec2(x*.32+.17*layer,point.y*.193-3.24*t+6.98*layer);\n float wind=sin(2.8*t-x*.83+h*6.2)*.38+.45*sin(x*.78-h*9.28+t*3.73);\n flow.x+=wind*(.13+.89*h)+.266*sin(t*1.66);\n float plume=noise(flow+40.)*.54+noise(flow*1.89-10.)*.28+noise(flow*4.31)*.133+noise(flow*9.46)*.047;\n float body=.54+.76*(plume-.5)-.147*abs(x)*.067;\n float bright=body-h+sin(x*1.312+t*.64)*.092+.077*cos(x*1.76-t*1.87)+.123*sin(4.27*t+x*.28);\n bright-=smoothstep(12.7,17.1,abs(x))*.79;\n if(bright<-.039||h>1.09)discard;\n vec3 flicker=mix(vec3(.824,.132,.018),vec3(1.,.494,.034),smoothstep(-.046,.196,bright));\n flicker=mix(flicker,vec3(1.,.86,.203),smoothstep(.066,.393,bright+.055*layer));\n flicker=mix(flicker,vec3(1.,.946,.665),smoothstep(.29,.68,bright+.033*layer));\n return flicker;\n}\n// The original grey-blue water stays visible below the five lightly tinted infusions.\nvec3 bathHue(){\n float a=cabin.y;\n if(a<.5)return vec3(.27,.47,.58);\n if(a<1.5)return vec3(.74,.47,.52);\n if(a<2.5)return vec3(.29,.59,.49);\n if(a<3.5)return vec3(.73,.62,.35);\n if(a<4.5)return vec3(.51,.43,.65);\n return vec3(.71,.66,.47);\n}\nvec3 mineral(vec2 st,float t,float edge,vec2 rip,vec3 mirror,float dist){\n vec2 p=st-vec2(roadGate.x+627.,roadGate.y-260.);\n float wave=sin(dot(p,vec2(.22,.11))+t*.74)+cos(dot(p,vec2(.084,-.155))+t*.51);\n float strength=smoothstep(0.,1.,cabin.y)*smoothstep(-25.,29.,cabin.z*68.-length(p));\n vec3 base=mix(vec3(.218,.401,.488),bathHue(),strength*.44);\n base*=.855+.115*edge+.018*wave;\n float shine=smoothstep(.57,.89,rip.y+rip.x*.22);\n float gloss=pow(clamp(1.-edge,0.,1.),2.);\n return mix(base,mirror*.91,.21+.32*gloss)+vec3(.036,.053,.055)*shine;\n}\n\n// All three streams use the same scene reflection, then pick up the colour\n// of their own bed. Coastline distance is measured along the gate, so foam\n// stays attached to wet sand through swells and camera turns.\nvec3 wildWater(vec3 col,vec2 xz,float t,float edge,vec2 rip,vec3 mirror,float dist){\n vec2 local=xz-roadGate.xy;\n float s=dot(local,roadGate.zw);\n float u=dot(local,vec2(-roadGate.w,roadGate.z));\n float dusk=light.z,night=light.w;\n float sun=max(0.,1.-dusk-night);\n float close=1.-smoothstep(166.,670.,dist);\n if(roadState.y==8.){\n   // The sand used by the mesh is the same smooth terrace as the footprint field.\n   float bed=6.-12.*smoothstep(212.,628.,s)+.41*sin(u*.036)+.15*sin(s*.061+u*.053);\n   float depth=world.y-roadState.w-bed;\n   float channel=s+12.*sin(u*.036)+4.*sin(s*.04+u*.053);\n   float slope=smoothstep(-.06,4.6,depth);\n   vec3 shallows=sun*vec3(.135,.755,.71)+dusk*vec3(.19,.45,.54)+night*vec3(.026,.374,.405);\n   vec3 deep=sun*vec3(.033,.36,.46)+dusk*vec3(.093,.23,.34)+night*vec3(.013,.071,.221);\n   vec3 base=mix(shallows,deep,slope);\n   float gloss=clamp(.24+.67*pow(1.-edge,2.4)+.12*slope,.0,.95);\n   vec3 wine=sun*vec3(.89,.716,.449)+dusk*vec3(.903,.58,.351)+night*vec3(.131,.192,.271);\n   base=mix(wine,base,smoothstep(.02,1.65,depth));\n   col=mix(base,col,gloss);\n   float lengthwise=noise(vec2(u*.083,channel*.121-t*.62));\n   float fine=noise(vec2(u*.239+t*.29,s*.314+t*.51));\n   float line=depth-.12-lengthwise*.31-.078*rip.y;\n   float lace=(1.-smoothstep(.008,.089,abs(line)))*(.61+fine*.4)\n             +(1.-smoothstep(.11,.77,depth))*smoothstep(.41,.66,fine+.39*rip.y);\n   float groove=sin(channel*.168+t*2.1+lengthwise*1.85+.69*rip.y);\n   float wave=smoothstep(.84,.994,groove)*smoothstep(.49,.78,fine+.26*rip.x)\n             *smoothstep(.33,.67,depth)*(1.-smoothstep(2.6,6.,depth));\n   vec3 foam=sun*vec3(.92,1.,.96)+dusk*vec3(1.,.85,.63)+night*vec3(.26,.94,1.);\n   col=mix(col,foam,min(.94,lace+.64*wave)*(.53+.47*close));\n   col+=foam*night*.23*exp(-.8*depth)*(.38+fine);\n   col+=smoothstep(.64,.89,rip.y+.38*fine)*smoothstep(.36,1.24,depth)*foam*(.12+.29*close);\n }else if(roadState.y==9.){\n   vec3 jade=vec3(.072,.564,.514)*sun+vec3(.116,.423,.392)*dusk+vec3(.036,.196,.251)*night;\n   vec2 eddy=vec2(u*.033,s*.061+t*.65);\n   float p=noise(eddy+rip*.39)+.33*noise(eddy*3.1+t*.51);\n   col=mix(col,jade*(.71+.38*p),.22+.24*edge);\n   col+=vec3(.34,.76,.69)*smoothstep(.993,1.26,p)*(.22+.4*edge);\n }else{\n   float wisp=noise(local*.026+vec2(.026,-.045)*t);\n   vec3 tint=vec3(.041,.316,.277)*sun+vec3(.091,.19,.23)*dusk+vec3(.023,.132,.166)*night;\n   col=mix(col,tint,.21+edge*.31);\n   col+=vec3(.287,.864,.731)*(.063+.26*night)*smoothstep(.57,1.02,wisp+.27*rip.x);\n }\n return col;\n}\n\nvoid main(){\n if(pass==1&&(world.y<=eye.w+.021||k==7))discard;\n bool portal=roadState.y==3.||roadState.y==6.||roadState.y==10.||roadState.y==12.||roadState.y==13.;\n bool school=album==1&&(portal||roadState.y==11.||(roadState.y>=14.&&roadState.y<=16.));\n if(roadState.x>.1){\n  vec2 dd=(k==1?anchor:world.xz)-roadGate.xy;\n  float dp=dot(dd,roadGate.zw),u=abs(dot(dd,vec2(-roadGate.w,roadGate.z)));\n  if(portal){\n    float w=roadState.x, floorY=roadState.w;\n    if(album==0){\n      if(dp>=-.03){\n         if(roadState.z>-.01)discard;\n         // Remove only exterior pixels seen through the actual doorway, including distant\n         // roof and tree fragments. A side view of the neighbouring wall stays intact.\n         vec3 p=mix(eye.xyz,world,clamp(-roadState.z/max(.01,eye.z-world.z),0.,1.));\n         if(abs(p.x-roadGate.x)<w&&p.y>=floorY-.055&&p.y<doorTop+.035)discard;\n      }\n    }else if(roadState.z<-.01){\n      if(dp<-.3)discard;\n      vec3 p=mix(eye.xyz,world,-roadState.z/max(.01,eye.z-world.z));\n      if(abs(p.x-roadGate.x)>w+.1||p.y<floorY-.09||p.y>doorTop+.09)discard;\n    }\n  }else if(!school&&roadState.y!=5.&&roadState.y!=17.){\n   if(album==0){\n    float w=roadState.x+7.+max(dp,0.)*.74;\n    if(dp>=-.03&&(u<w||dp>22.&&roadState.z>23.))discard;\n    if(roadState.z>99.&&dp>-22.&&u<roadState.z*3.)discard;\n   }else if(roadState.y<7.&&dp<-.3&&k!=2&&k!=4&&k!=5&&k!=10&&k!=15&&roadState.z<57.)discard;\n  }\n }\n if(k==17&&album==0){result=vec4(fireColor(world,light.x,cabin.z),0.);return;}\n if(album==1&&k==17){\n   float t=light.x;\n   vec2 p=vec2((world.x+world.z+world.y*.31)*.24,world.y*.037+t*1.72);\n   float a=noise(p),b=noise(p*vec2(2.1,2.7));\n   vec3 water=mix(vec3(.023,.31,.43),vec3(.72,.984,1.),smoothstep(.21,.95,a*.66+b*.5));\n   result=vec4(water*vec3(.88-light.w*.46,.93-light.w*.21,1.),1.);return;\n }\n if(album==1&&k==18){\n   vec2 z=world.xz*.0037+vec2(.032,.015)*light.x;\n   float cloud=noise(z)+noise(2.67*z)*.5+.25*noise(z*5.3);\n   float range=smoothstep(303.,1900.,distance(eye.xz,world.xz));\n   vec3 low=mix(vec3(.404,.63,.76),vec3(.048,.115,.242),light.w)+light.z*vec3(.42,-.126,-.13);\n   vec3 fog=mix(low,weather,range)+smoothstep(.53,1.42,cloud)*vec3(.3,.26,.31)*(1.-.66*light.w);\n   result=vec4(fog,1.);return;\n }\n if(album==1&&k==16){result=vec4(m.rgb,1.);return;}\n vec2 dims=vec2(textureSize(book,0));\n vec2 px=uv*dims;\n vec2 fw=max(fwidth(px),vec2(.05)),b=floor(px+.5);\n float lod=clamp(log2(max(fw.x,fw.y))-.58,0.,1.65);\n vec2 texel=b+clamp((px-b)/min(vec2(1.),max(fw,vec2(.15))),vec2(-.50),vec2(.50));\n vec4 s=textureLod(book,texel/dims,lod);\n if(k==4){\n   float a=s.a*m.a*smoothstep(1.6,30.,length(world-eye.xyz));\n   a*=mix(.94,.69,float(which==2&&album==0));\n   result=vec4(m.rgb,a);return;\n }\n if(k==5||k==10){result=vec4(.041,.029,.067,s.a*m.a);return;}\n if(k==12){result=vec4(s.rgb*m.rgb,s.a*m.a);return;}\n if(s.a<.39)discard;\n if(k==2&&(album==1?centerD<14.:which==0&&centerD<21.))discard;\n float t=light.x,r=light.y,e=light.z,n=light.w,h=1.-e-n;\n vec3 ray=world-eye.xyz;\n float dist=length(ray);\n ray/=max(.01,dist);\n vec3 a=s.rgb*m.rgb;\n float vis=album==1?.955:lit();\n bool person=(k==2&&(which!=2||album==1))||(k==6&&which==2);\n if(k==1)vis=.44+.56*vis;\n if(person)vis=.76+.24*vis;\n vec3 direct=h*vec3(1.025,1.0,.919)+e*vec3(1.051,.78,.595)+n*vec3(.338,.505,.749);\n if(which==2&&album==0)direct=k==3?vec3(.784,.878,.969):k==1?vec3(.88,.98,1.07):vec3(.827,.81,.793);\n vec3 shadeCol=vec3(.584,.715,.89)+n*vec3(.047,.00,-.016);\n vec3 col=a*mix(direct,direct*shadeCol,(1.-vis)*(.82-.51*r));\n col=mix(col,col*vec3(.72,.842,.95)+vec3(.004,.02,.043),r*.88);\n vec3 illum=lamp(world)*(.955+.029*sin(t*3.37+world.z*.006)+.023*sin(t*5.03));\n if(school){\n   // Diffuse masonry and unglazed timber. Keep the native colours in daylight.\n   bool coolRoom=roadState.y==6.;\n   vec3 noon=coolRoom?vec3(.94,.958,.982):vec3(1.014,.998,.975);\n   vec3 dusk=coolRoom?vec3(.91,.874,.882):vec3(1.02,.906,.79);\n   vec3 dark=coolRoom?vec3(.645,.724,.803):vec3(.772,.723,.694);\n   float localY=world.y-roadState.w;\n   float low=.93+.07*smoothstep(0.,14.,localY);\n   col=a*(h*noon+e*dusk+n*dark)*(person?1.026:low);\n   illum*=.52+.14*e+.37*n;\n   // Soft light cast by real windows, in local stone-floor coordinates.\n   if(!person&&localY<36.&&k==0){\n      vec2 uv=vec2(world.x-roadGate.x,roadGate.y-world.z);\n      float spill=0.;\n      if(roadState.y==11.){\n         float deep=216.-uv.y;\n         float side=uv.x-deep*(.24+.15*e);\n         float pane=1.-smoothstep(21.,31.,abs(side));\n         spill=pane*smoothstep(9.,35.,deep)*(1.-smoothstep(84.,109.,deep));\n         spill*=.57+.43*smoothstep(.3,3.4,abs(deep-73.));\n      }else if(roadState.y==10.){\n         float deep=420.-uv.y;\n         spill=(1.-smoothstep(12.,33.,abs(abs(uv.x+.21*deep)-78.)))*(1.-smoothstep(22.,96.,deep));\n      }else if(roadState.y==12.){\n         float deep=275.-uv.y;\n         spill=(1.-smoothstep(5.,23.,abs(abs(uv.x+240.-deep*.17)-30.)))*(1.-smoothstep(31.,122.,deep));\n      }\n      col+=a*spill*(h+.52*e)*vec3(.22,.174,.102)*(1.-smoothstep(13.,36.,localY));\n   }\n }else illum*=.056+.479*e+.98*n+.066*r;\n if(album==1&&roadState.y==2.&&k==1)col+=a*vec3(.21,.03,.19);\n if(album==1&&person){\n    col+=a*vec3(.24,.18,.11)*n*(school?.29:1.);\n    illum*=.55;\n }\n col+=min(illum,vec3(.924,.723,.623))*(a*.69+vec3(.19,.147,.089));\n if(k==14)col=mix(col,a*vec3(.613,.68,.801)+illum*.21,.338*n);\n if(k==15)col=mix(col,a*vec3(.924,.898,1.),.52*n+.14);\n if((k==11||k==13)&&!school){\n   col=mix(col,a*(1.04+.34*n),clamp(.36+.61*n+.42*e,0.,.99));\n }\n if(person)col=mix(col,a*vec3(1.02,.993,.961),.135+.31*n);\n if(k==6&&which!=2)col=mix(col,a*vec3(1.1,1.04,.99),.79);\n if(which==2&&album==0&&k==0&&a.r>.68&&a.g>.4)col=max(col,a*vec3(1.09,1.036,.99));\n bool inside=cabin.x>.5&&world.z>134.&&world.y>62.;\n if(inside){\n  vec3 firePoint=world-vec3(577.,85.,210.);\n  vec3 tint=vec3(1.,.443,.137);\n  float pulse=.949+.077*sin(t*8.7)+.041*sin(t*12.3+world.z*.16);\n  float wood=pulse*(1.+cabin.z*.6)/(1.+.0028*dot(firePoint,firePoint));\n  vec3 wax1=world-vec3(503.,97.,159.);\n  vec3 wax2=world-vec3(557.,96.,162.);\n  float taper=cabin.w*(1./(1.+.0115*dot(wax1,wax1))+1./(1.+.014*dot(wax2,wax2)));\n  float cold=exp(-abs(world.z-143.)*.047)*smoothstep(61.,103.,world.y);\n  vec3 warm=wood*tint*1.786+taper*vec3(1.,.682,.323)*pulse*1.35;\n  float shine=1.0;\n  float indoors=.88+.075*smoothstep(66.,93.,world.y);\n  if(world.y<86.05&&world.z>148.&&world.z<172.&&world.x>491.&&world.x<569.)shine=.65+.35*smoothstep(81.,86.,world.y);\n  col=a*vec3(.637,.569,.518)*indoors+warm*(a*.746+vec3(.117,.079,.017))+cold*a*vec3(.073,.195,.282);\n  col+=illum*.37*(a+vec3(.154,.094,.025));\n  // 桌面短距离的接触阴影。杯底、托盘和书页会压暗各自遮住的木纹。\n  if(world.y>85.93&&world.y<86.25&&world.z>145.&&world.z<173.){\n    vec2 p=world.xz;\n    float a=length((p-vec2(526.,164.4))*vec2(.91,.99));\n    float b=length((p-vec2(515.31,157.68))*vec2(.961,.85));\n    vec2 edge=max(abs(p-vec2(540.8,164.76))-vec2(7.42,4.82),vec2(0.));\n    float shadow=.45*exp(-a*a*.045)+.61*exp(-b*b*.064)+.57*exp(-dot(edge,edge)*.57);\n    shadow+=.32*exp(-pow(length(p-vec2(550.2,154.1)),2.)*.032);\n    shine*=1.-clamp(shadow,.0,.84);\n  }\n  if(abs(world.y-86.51)<.04)shine*=.89-.46*exp2(-.146*pow(length(world.xz-vec2(526.,164.4)),2.));\n  if(abs(world.y-90.58)<.012&&length(world.xz-vec2(526.,164.4))<2.26){\n    vec2 uvTea=world.xz-vec2(526.1,164.4);\n    col*=.833+.081*cos(uvTea.y*.81+light.x*.63);\n    col+=vec3(.95,.726,.322)*smoothstep(.64,.91,cos(uvTea.x+light.x*.14))*exp(-pow(abs(length(uvTea)-1.81),2.)*87.)*.741;\n  }\n  col*=shine;\n  if(world.x>577.&&world.x<586.&&world.y>77.&&world.y<104.&&a.r>.751&&a.g>.28)\n    col=max(col,a*vec3(1.39,1.18,.89));\n  if(world.y>88.&&a.r>.87&&a.g>.626&&a.b<.55)col=max(col,a*1.14);\n }\n if(!inside&&(k==3||k==7)){\n  vec2 xz=world.xz;\n  float edge=clamp(-ray.y,0.,1.);\n  bool water=k==7;\n  if(cabin.x<.5&&pass==0&&(water||r>.002)&&abs(eye.w-world.y)<2.7){\n   vec2 st=gl_FragCoord.xy/screen.xy;\n   vec2 rip=ripples(xz,t);\n   float d=clamp(135./max(10.,dist),.19,1.27);\n   float peak=0.;\n   if(r>.018){\n    peak=ring(xz*.055,t)+ring((xz+vec2(7.75,11.))*.059,t+.47);\n    rip+=r*peak*.98;\n   }\n   vec2 delta=rip*vec2(.016,.049)*d;\n   vec3 mirror=textureLod(reflection,clamp(st+delta*(water?1.:.53),.001,.999),water?.45:1.25).rgb;\n   if(water){\n    float gloss=pow(1.-edge,2.43);\n    vec3 ink=h*vec3(.087,.405,.494)+e*vec3(.149,.23,.335)+n*vec3(.019,.113,.172);\n    vec3 bed=mix(ink,ink*vec3(.41,.65,.67),smoothstep(.13,.69,edge));\n    float shine=smoothstep(.46,.85,rip.y+.1*rip.x);\n    col=mix(bed+a*vec3(.104,.18,.22),mirror*vec3(.95,.99,1.05),.37+.49*gloss);\n    col+=vec3(.083,.18,.22)*shine*(1.-edge)*(.9-.48*n);\n    vec3 lampHit=max(vec3(0.),mirror-.51);\n    col+=lampHit*vec3(.79,.58,.44)*(.64+shine);\n    vec3 v=normalize(vec3(ray.x+rip.x*.23,-ray.y+rip.y*.29,ray.z+rip.x*.15));\n    float highlight=pow(max(0.,dot(v,moon.xyz)),625.);\n    // 月亮在波峰上跳成细长的亮片，波谷保持暗蓝。\n    float deviation=abs(dot(ray.xz,vec2(moon.z,-moon.x)))+.026*rip.x;\n    float path=exp2(-deviation*deviation*182.-pow(abs(edge-abs(moon.y)),2.)*12.)*smoothstep(.04,.72,dot(ray.xz,moon.xz));\n    float glimmer=path*smoothstep(.33,.79,rip.y+.38*rip.x)*(.48+.37*n);\n    col+=mix(vec3(1.,.658,.33),vec3(.64,.855,1.),n)*(highlight*(.419+.48*shine)+glimmer)*(1.-r);\n    if(album==1&&roadState.y==6.)col=mineral(xz,t,edge,rip,mirror,dist);\n    if(album==1&&roadState.y>=7.&&roadState.y<=9.)col=wildWater(col,xz,t,edge,rip,mirror,dist);\n   }else{\n    float puddle=noise(xz*.025)+.36*noise(xz*.088);\n    float damp=(.096+.52*smoothstep(.52,.98,puddle))*(1.-edge*.84);\n    col=mix(col*.93,mirror*r*.91+col*(1.-r),damp*r);\n    col+=max(vec3(0.),mirror-.38)*r*vec3(.189,.138,.096);\n   }\n   col+=vec3(.59,.77,.93)*peak*.53*r*min(1.,d*1.7);\n  }\n  if(k==3)col*=1.+.013*sin(xz.x*.06+xz.y*.079+t*.15)+.023*(hash(floor(xz*.6))-.5);\n }\n float faraway=smoothstep(77.,1250.,dist);\n float haze=1.-exp2(-max(0.,dist-88.)*(.00098+r*.00083)*(which==4&&album==0?.85:1.));\n float bank=.075*exp2(-.026*abs(world.y-10.))*(.7+.3*sin(world.x*.028+world.z*.009+t*.197))*smoothstep(100.,410.,dist);\n if(school){\n   if(roadState.y==6.&&k==7)col=mix(col,a*vec3(.8,.86,.91),.14);\n   if(k==11)col=mix(col,a,.43);\n   col=mix(col,roadState.y==6.?vec3(.52,.58,.62):vec3(.51,.46,.37),haze*.23);\n }\n else col=mix(col,weather,min(.97,haze*.80+bank+faraway*.075));\n if(roadState.x>.1){\n   if(album==0)col=mix(col,weather,smoothstep(143.,332.,roadState.z));\n   else{\n    if(roadState.y==1.&&k==3){\n      float depth=dot(world.xz-roadGate.xy,roadGate.zw);\n      float rough=2.*noise(world.xz*.111)-1.;\n      float blend=smoothstep(1.,106.,depth+rough*12.);\n      col*=mix(vec3(.56,.48,.53)+vec3(.16)*h+.122*rough,vec3(1.),blend);\n    }\n    \n    if(k==11)col=max(col,a*(1.-smoothstep(125.,850.,dist)*.37));\n   }\n }\n if(dawnTone.x>.0&&!school){\n   float veil=smoothstep(29.,432.,dist)*.44+smoothstep(210.,870.,dist)*.17;\n   float cool=exp2(-.024*abs(world.y-11.));\n   float shafts=.5+.5*sin((world.x+.32*world.z)*.028+t*.17);\n   col=mix(col*vec3(1.078,.982,.97)+vec3(.012,.014,.029),mix(vec3(.63,.78,.88),vec3(1.,.804,.631),.15+.48*shafts),veil*(.7+cool*.32));\n }\n vec3 hl=max(col-.72,vec3(0.));\n col=min(col,vec3(.72))+.32*(1.-exp(-hl*3.13));\n result=vec4(col,inside?0.:1.);\n}\n","sky":"#version 300 es\nprecision highp float;\nin vec2 v;\nout vec4 result;\nuniform highp sampler2D sky;\nuniform vec4 rot,light,lens,moon;\nuniform vec3 weather;\nuniform vec2 dawnTone;\nuniform int pass;\nuniform float festival,skyShift;\nuniform int greeting;\nfloat hash(vec2 p){\n vec3 u=fract(p.xyx*vec3(.1031,.103,.0973));u+=dot(u,u.yzx+31.32);return fract((u.x+u.y)*u.z);\n}\nfloat noise(vec2 p){\n vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 a=floor(p);\n return mix(mix(hash(a),hash(a+vec2(1.,0)),f.x),mix(hash(a+vec2(0.,1)),hash(a+1.),f.x),f.y);\n}\nvec3 sheet(vec2 p,float u,float n){\n p.x=1.-abs(mod(p.x,2.)-1.);\n return texture(sky,(vec2(u,n)+clamp(p,.002,.998))*vec2(.5,.25)).rgb;\n}\nfloat stars(vec2 p,float t){\n vec2 id=floor(p);\n float s=hash(id);\n if(s>.176)return 0.;\n vec2 q=fract(p)-(.11+.78*vec2(hash(id+34.),hash(id+73.)));\n float size=.011+.033*hash(id+7.);\n float g=exp2(-dot(q,q)/(size*size));\n if(s<.0017)g+=.51*exp(-36.*min(abs(q.x),abs(q.y))-11.*length(q));\n return g*(.66+.34*cos(s*400.+t*(1.+4.*s)));\n}\nfloat shooting(vec2 p,float t){\n float id=floor(t/14.);\n float event=mod(t,14.)-1.8;\n if(event>1.21||event<0.)return 0.;\n vec2 pos=vec2((hash(vec2(id,9.))-.5)*1.26,.39+.29*hash(vec2(id,8.)));\n vec2 d=normalize(vec2(-1.,-.48));\n vec2 q=p-pos-.52*event*d;\n float x=dot(q,d),y=dot(q,vec2(-d.y,d.x));\n float f=exp(-abs(y)*720.)*smoothstep(-.232,0.,x)*(1.-smoothstep(.0,.004,x))*.75+exp2(-dot(q,q)*28400.)*.83;\n return f*smoothstep(0.,.27,event)*(1.-smoothstep(.58,1.21,event));\n}\n// 风从湖面拂过，两层薄光沿同一片天幕流动。倒影也沿用同一个方向。\nvec3 curtains(float az,float height,float t){\n float alpha=smoothstep(.085,.245,height)*(1.-smoothstep(.64,.94,height));\n if(alpha<=.002)return vec3(0.);\n vec3 aurora=vec3(0.);\n for(int j=0;j<2;j++){\n  float d=float(j),x=az+d*1.91+t*(.015+.011*d);\n  float ripple=sin(x*4.+.17*t+d*.7);\n  float lane=x+.13*ripple+.062*sin(x*8.-t*.258);\n  float fold=sin(12.*lane+.23*t);\n  float heel=.292+d*.125+.099*sin(x*3.-.73)+.045*fold+.013*sin(lane*19.-t*.37);\n  float y=height-heel;\n  float strand=lane*123.+5.5*height+2.1*sin(lane*15.-t*.29);\n  float ray=noise(vec2(strand,t*.22+d))+noise(vec2(strand*2.93,t*.37))*.52;\n  float fade=.45+.55*pow(.5+.5*sin(x*5.-.3*t),2.);\n  float cloth=smoothstep(-.036,.019,y)*exp(-max(0.,y)*(8.2-3.37*ray))*(.29+.39*ray);\n  float hem=exp2(-abs(y)*61.)*.32;\n  vec3 hue=mix(vec3(.076,.924,.673),vec3(.359,.229,.879),clamp(4.9*y+.34*d,0.,1.));\n  aurora+=hue*(cloth+hem)*fade*(.61-.19*d);\n }\n return aurora*alpha;\n}\nfloat shootingStar(vec2 p,float phase,float seed){\n if(phase<0.||phase>1.45)return 0.;\n float k=hash(vec2(seed,39.));\n float x=mod(p.x+1.04719755,2.0943951)-1.04719755;\n vec2 dirt=normalize(vec2(1.,.37+.48*k));\n vec2 center=vec2((hash(vec2(seed,14.))-.5)*.99,.405+.267*hash(vec2(seed,11.)));\n if(seed==0.)center=vec2(-.135,.444);\n vec2 at=vec2(x,p.y)-center+dirt*(phase-.54)*(.47+.09*k);\n float h=dot(at,dirt),v=abs(dot(at,vec2(dirt.y,-dirt.x)));\n float tail=exp(-v*909.)*smoothstep(.0,.319,.319-h)*(1.-smoothstep(.0,.006,-h));\n float spark=exp2(-dot(at,at)*38600.)+exp2(-dot(at,at)*2119.)*.188;\n return (.967*tail+spark)*smoothstep(.0,.212,phase)*(1.-smoothstep(.739,1.44,phase));\n}\nvoid main(){\n vec2 st=(v*2.-1.)/lens.xy;\n float z=rot.w-st.y*rot.z;\n vec3 ray=normalize(vec3(-rot.x*z+rot.y*st.x,rot.z+st.y*rot.w,-rot.y*z-rot.x*st.x));\n if(pass==1)ray.y*=-1.;\n float t=light.x,r=light.y,e=light.z,n=light.w,h=1.-e-n;\n float angle=atan(-ray.x,-ray.z)-skyShift;angle=atan(sin(angle),cos(angle));\n vec2 p=vec2(angle*.63661977+.45,ray.y);\n vec2 drift=vec2(p.x+t*.005,.79-.85*ray.y);\n vec2 ridge=vec2(p.x,.581-1.43*ray.y);\n vec3 clouds=sheet(drift,1.,0.)*h+sheet(drift,1.,1.)*e;\n vec3 vapor=sheet(drift,1.,3.);\n vec3 cosmos=sheet(vec2(p.x-.09+.0006*t,.82-.953*ray.y),1.,2.);\n float line=smoothstep(-.08,.51,ray.y);\n vec3 night=mix(vec3(.079,.181,.318),vec3(.022,.032,.113),line)+cosmos*vec3(.69,.78,.86);\n vec2 sh=vec2(p.x,ray.y*.638);\n float w=sh.y-.088*sin(3.7*p.x-.98)-.273;\n float star=stars(sh*47.,t)+.46*stars(sh*96.,t*.7);\n night+=vec3(.734,.891,1.)*star*smoothstep(.02,.24,ray.y);\n float band=noise(sh*10.)*.6+noise(sh*24.)*.26+noise(sh*64.)*.14;\n night+=vec3(.135,.109,.197)*exp2(-w*w*87.)*smoothstep(.24,.82,band);\n night+=shooting(vec2(angle+moon.w,ray.y),t)*vec3(.80,.891,1.);\n if((greeting>0||(festival>0.&&festival<31.))&&ray.y>.063){\n  float rise=greeting>0?.856:smoothstep(.2,4.13,festival)*(1.-smoothstep(14.81,30.94,festival));\n  night+=curtains(angle+moon.w,ray.y,festival)*rise;\n  float elapse=(greeting>0?mod(festival,22.):festival)/.697;\n  for(int i=0;i<3;i++){\n   float j=floor(elapse)-float(i);\n   if(j<0.||j>18.)continue;\n   float phase=(elapse-j)*.697;\n   vec3 hue=mod(j,3.)<1.?vec3(.98,.84,.632):vec3(.716,.903,1.);\n   night+=hue*shootingStar(vec2(angle+moon.w,ray.y),phase,j);\n  }\n }\n vec3 color=clouds+night*n;\n vec3 ridgeColor=sheet(ridge,0.,0.)*h+sheet(ridge,0.,1.)*e+sheet(ridge,0.,2.)*n*vec3(.83,1.24,1.82);\n float hill=1.-smoothstep(.075,.157,ray.y);\n color=mix(color,ridgeColor,hill);\n vec3 storm=mix(vapor,sheet(ridge,0.,3.)*.94,hill);\n // 雨中放灯时云层露出一角，水面与雨声照旧。\n float opening=festival<31.?smoothstep(.0,2.3,festival)*(1.-smoothstep(14.,31.,festival)):0.;\n float cloudCover=r*(1.-.924*opening*smoothstep(.086,.227,ray.y));\n color=mix(color,storm*(h*vec3(.91,.98,1.06)+e*vec3(.924,.75,.71)+n*vec3(.14,.239,.41)),cloudCover*.912);\n // 光源方向固定在世界坐标，月面和倒影沿用同一条射线。\n vec3 delta=ray-moon.xyz;\n float d=length(delta);\n vec3 origin=vec3(-rot.x*rot.w,rot.z,-rot.y*rot.w);if(pass==1)origin.y*=-1.;\n float q=dot(delta,origin)/max(.44,dot(moon.xyz,origin));\n if(d<.44)d=sqrt(d*d+q*q);\n vec3 hot=mix(vec3(1.,.637,.239),vec3(.39,.669,.99),n);\n float brighten=(1.-.958*cloudCover)*smoothstep(.024,.161,ray.y);\n color+=hot*(.157*exp(-d*4.2)+.41*exp(-d*13.)+.73*exp(-abs(d-.048)*75.))*brighten;\n float disc=1.-smoothstep(.046,.0486,d);\n // 月海和环形山。用局部月面坐标，环视时保持纹理跟随月亮。\n if(disc>.0){\n   vec3 axis=normalize(vec3(moon.z,0.,-moon.x));\n   vec2 disk=vec2(dot(ray,axis),dot(ray,cross(moon.xyz,axis)))/.0486;\n   float z=sqrt(max(.0,1.-dot(disk,disk)));\n   vec2 coord=disk*(1.2-.21*z);\n   float earth=noise(coord*3.1+51.)+.52*noise(coord*7.7)+.27*noise(coord*24.6+15.);\n   float maria=smoothstep(.823,1.286,earth+coord.x*.22);\n   float detail=.033*noise(coord*26.)+.014*noise(coord*52.);\n   vec2 c=coord*4.1;vec2 cell=floor(c);\n   float r=length(fract(c)-.5),rim=(.07+.21*hash(cell));\n   float craters=(smoothstep(-.06,.02,r-rim)-smoothstep(.027,.105,r-rim))*.065-.028*(1.-smoothstep(.0,rim,r));\n   vec3 pearl=mix(vec3(1.,.963,.75),vec3(.774,.866,.893)+vec3(craters-detail)-maria*vec3(.168,.12,.077)+.074*(1.-z),n);\n   color=mix(color,pearl,disc*brighten);\n }\n color=mix(weather,color,smoothstep(-.076,.06,ray.y));\n if(dawnTone.x>.0){\n    float rim=1.-smoothstep(.02,.53,abs(ray.y));\n    color=mix(color*vec3(1.03,.95,1.),vec3(1.,.748,.55),.48*rim);\n    color+=vec3(.27,.14,.065)*pow(max(dot(ray,moon.xyz),.0),12.);\n }\n result=vec4(color,1.);\n}\n","post":"#version 300 es\nprecision highp float;\nuniform highp sampler2D viewMap;\nuniform vec2 dawnTone;\nuniform vec4 light,screen,cabin,lens,eye,rot,roadState;\nin vec2 v;\nout vec4 result;\nfloat hash(vec2 p){\n vec3 h=fract(p.xyx*vec3(.1031,.1371,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);\n}\nfloat rainLayer(float f,float t){\n vec2 p=(v-.5)*vec2(screen.x/screen.y,1.);\n p.x-=p.y*(.13+.022*cos(t*.42));\n p.y+=t*(1.48+f*.57);\n vec2 w=p*vec2(142.,12.)/f;\n vec2 id=floor(w);float speed=hash(vec2(id.x,8.32));\n w.y+=t*(.4+10.*speed);id=floor(w);\n float n=hash(id);\n vec2 d=abs(fract(w)-vec2(.18+.64*n,.5));\n float a=smoothstep(.807,.972,n);\n return a*(1.-smoothstep(.0,.102,d.x))*(1.-smoothstep(.011,.19+.17*speed,d.y));\n}\n// 水珠锚在实际的玻璃上。推动木窗时连同折射的光点一起滑走。\nvec3 droplets(vec2 plane,float time,float density){\n vec2 z=plane*vec2(.472,.251)*density,cell=floor(z);\n float lane=hash(vec2(cell.x,38.13));\n z.y+=time*(.41+1.34*lane)*density;\n cell=floor(z);float seed=hash(cell);\n vec2 u=fract(z)-vec2(.51+.29*sin(seed*661.+cell.y),.43+.18*lane);\n u.x+=.028*sin(13.1*u.y+lane*100.);\n u.y*=1.71;\n float radius=.013+.064*pow(hash(cell-184.38),2.);\n u/=radius;\n float d=length(u),bead=(1.-smoothstep(.68,1.02,d))*smoothstep(.278,.7,seed);\n float stem=(1.-smoothstep(.036,.277,abs(u.x)))*smoothstep(.14,.78,u.y)*(1.-smoothstep(.85,7.,u.y))*step(.87,seed);\n return vec3(u*vec2(.63,.97)*bead,bead*.65+stem*.46);\n}\nvec3 wetWindow(vec3 col,float rain,float t){\n vec2 st=(v*2.-1.)/lens.xy;\n float z=rot.w-st.y*rot.z;\n vec3 ray=vec3(-rot.x*z+rot.y*st.x,rot.z+st.y*rot.w,-rot.y*z-rot.x*st.x);\n if(ray.z>=-.0001||textureLod(viewMap,v,0.).a<.98)return col;\n vec3 meet=eye.xyz+ray*((145.35-eye.z)/ray.z);\n if(meet.y<84.||meet.y>131.||abs(meet.x-530.)>54.)return col;\n float x=meet.x-530.;\n float movement=24.*cabin.y*float(meet.y<117.7);\n bool glass=abs(x)>movement;\n float drop=rainLayer(.73,t)*.61+rainLayer(.41,t+77.)*.46;\n col+=drop*rain*vec3(.55,.77,.93);\n if(!glass)return col;\n vec2 pane=vec2(x-sign(x)*movement,meet.y);\n vec3 lightSpot=vec3(1.,.627,.266)*cabin.w*(.023+.004*sin(t*3.6));\n col+=vec3(.028,.049,.077)+lightSpot*exp(-.16*abs(meet.y-96.));\n if(rain<.01)return col;\n vec3 smear=droplets(pane,t*.56,1.)+droplets(pane+7.,t*.144,1.518)*.83;\n vec2 tiny=pane*vec2(1.33,1.04);vec2 id=floor(tiny);\n vec2 q=fract(tiny)-vec2(.25+.5*hash(id),.25+.5*hash(id+19.8));\n float sparkle=(1.-smoothstep(.015,.067,length(q)))*smoothstep(.58,.97,hash(id-111.));\n vec2 uv=clamp(v+smear.xy*vec2(.028,.057),.001,.999);\n vec3 ref=textureLod(viewMap,uv,1.28).rgb;\n vec3 water=ref*.78+vec3(.163,.216,.282)*(.51+max(.0,-smear.y)*2.17);\n float condensation=.085+.052*cos(pane.x*1.62+pane.y*.06);\n vec3 mist=mix(col,textureLod(viewMap,v,2.17).rgb+vec3(.02,.04,.058),condensation*rain);\n return mix(mist,water,clamp(smear.z*1.46*rain,0.,1.))+sparkle*rain*vec3(.159,.23,.31);\n}\nvoid main(){\n float t=light.x,r=light.y,n=light.w;\n vec3 c=textureLod(viewMap,v,0.).rgb;\n bool school=roadState.y==3.||roadState.y==6.||(roadState.y>=10.&&roadState.y<=16.);\n float inside=school?smoothstep(-.01,24.,roadState.z):0.;\n vec3 s=textureLod(viewMap,v,2.11).rgb;\n vec3 g=textureLod(viewMap,v,3.83).rgb;\n vec3 w=textureLod(viewMap,v,5.26).rgb;\n vec3 bloom=.18*s+.46*g+.36*w;\n float hot=max(max(bloom.r,bloom.b*.82),bloom.g);\n c+=(1.-inside*.87)*bloom*smoothstep(.34-.16*n,.98,hot)*(.036+.071*light.z+.127*n);\n c+=max(vec3(0.),s-.67)*(.073-.051*inside);\n float gray=dot(c,vec3(.21,.69,.10));\n c=mix(vec3(gray),c,1.066-.099*inside);\n c=(c-.36)*(1.054+n*.012)+.368+vec3(.004,.009,.02)*n;\n vec2 q=(v-.5);\n c*=1.-.387*pow(max(.0,1.84*dot(q,q)),1.46);\n if(cabin.x>.5)c=wetWindow(c,r,t);\n else if(r>.001){\n   float rain=rainLayer(1.04,t)+.57*rainLayer(.581,t+59.)+.617*rainLayer(1.68,t-17.);\n   c=mix(c,vec3(.85,.922,.984),min(1.,rain*r*.365));\n }\n c+=vec3((hash(gl_FragCoord.xy)-.5)*.0045);\n c=mix(c,vec3(.76,.849,.991),dawnTone.y*(.21+.25*v.y));\n result=vec4(c,1.);\n}\n"},"sky":"assets/cf187dd9b2c53570976.webp","step":"assets/61d3d7e2db950c5daff.mp3","gateLift":"assets/b07e4cbda8cc4a59b64.mp3"}}
;
function makeTrip(place){return localPassage(place,{"HALL":{"name":"训练场","label":"训练学院 · 广场","file":"hall.html?v=academy-414","picture":"assets/b0740e13c5cc3c680a4.webp"},"FARM":{"name":"欧卡涅的庄园","label":"石阶下的南牧场","file":"farm.html?v=academy-414","picture":"assets/33c7b573cc5389fd176.webp"},"INN":{"name":"林间酒馆","label":"森林深处的灯火","file":"inn.html?v=academy-414","picture":"assets/dfd1d98398b4faa940b.webp"},"EDGE":{"name":"边境的村落","label":"石墙内的山脚小镇","file":"edge.html?v=academy-414","picture":"assets/2a407c70c0efc1f38eb.webp"},"LAKE":{"name":"木莲湖畔","label":"水中有一轮月亮","file":"lake.html?v=academy-414","picture":"assets/9cef274746b243592ef.webp"}},"<style>:host{all:initial;--fg:#fff4d9;--gold:#f0cc8a;--body:\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft Yahei\",system-ui,sans-serif;--head:\"Songti SC\",STSong,\"Noto Serif CJK SC\",serif;position:fixed;inset:0;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:19;font:14px/1.5 var(--body);color:var(--fg);-webkit-tap-highlight-color:transparent;--inset:max(22px,max(env(safe-area-inset-right),var(--outer-right,0px)))}\n:host([hidden]),[hidden]{display:none!important}*{box-sizing:border-box}\nbutton{border:0;background:transparent;font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;letter-spacing:.055em;transition:opacity .2s,background-color .2s;touch-action:manipulation}\nbutton:focus-visible{outline:2px solid #ffd692;outline-offset:4px}\nbutton>svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none;pointer-events:none}\n#map,#hover{border:1px solid #fff1be45;background:linear-gradient(145deg,#25312df2,#111d1cdb);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);text-shadow:0 1px 4px #080d07;box-shadow:0 3px 18px #16140733,inset 0 1px 0 #ffffef08;pointer-events:auto}\n#map{position:absolute;right:var(--inset);top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));height:42px;gap:8px;padding:0 16px;border-radius:30px;font-size:13px}\n#map svg{width:17px;color:#ffe4a8}\n#hover{position:absolute;border-radius:10px;padding:6px 11px;font-size:12px;letter-spacing:.08em;pointer-events:none}\n#map:active{transform:scale(.96)}\n:host(.quiet) #map{opacity:.64}\n#road,#pass{position:absolute;inset:0;display:grid;place-items:center;pointer-events:auto}\n#road{padding:18px;background:radial-gradient(ellipse at 50% 48%,#29281635,#051718b5),#0817157a;backdrop-filter:blur(11px);-webkit-backdrop-filter:blur(11px);animation:show .26s both}\n@keyframes show{0%{opacity:0}100%{opacity:1}}\n@keyframes unfold{from{transform:translateY(9px) scale(.974);opacity:0}to{transform:none;opacity:1}}\n#pass{background:#101c19;opacity:0;transition:opacity .44s ease-in-out;z-index:3}\n#pass:not(.go){pointer-events:none}#pass.go{opacity:1}#pass span{color:#ffde9f;font:500 18px var(--head);letter-spacing:.23em}\n#pass span:before,#pass span:after{content:\"\";display:inline-block;position:relative;top:-.16em;transform:rotate(45deg);width:5px;height:5px;margin:0 14px;background:#dbb778}\n@media(hover:hover){#leave:hover,#map:hover,:host(.quiet) #map:hover{background-color:#7b5c39;opacity:1;color:#ffdf9e}.station:not(:disabled):hover .picture{transform:translateY(-5px);box-shadow:0 14px 21px #020b0954,0 0 0 1px #fbe6aa}.station:not(:disabled):hover img,.station:focus-visible img{transform:scale(1.066)}.station:not(:disabled):hover em,.station:focus-visible em{background:#ffdfa2;color:#47301b}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n#trail{position:absolute;top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:calc(var(--inset) + 95px);padding:0 16px;height:42px;gap:8px;font-size:13px;border-radius:30px;background:linear-gradient(135deg,#263a32ee,#122124ea);box-shadow:0 3px 18px #16140733,inset 0 1px 0 #ffffef08;pointer-events:auto;border:1px solid #fce4a552;color:#ffebbf;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}\n#trail svg{color:#ffda8c;width:17px}\n#trail:active{transform:scale(.96)}\n#map,#trail{transition:opacity .51s,background .2s}\n:host(.quiet) #trail{opacity:.7}\n:host(.faint) #map,:host(.faint) #trail{opacity:.45}\n:host(.bare) #map,:host(.bare) #trail{opacity:0;pointer-events:none}\n@media(hover:hover){:host(:not(.bare)) #trail:hover,:host(:not(.bare)) #map:hover{opacity:1;color:#ffdb96;background:#4c4633}}\n@media(max-width:700px){\n #map{top:max(17px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:max(16px,max(env(safe-area-inset-right),var(--outer-right,0px)));padding:0 13px;height:37px;font-size:12px}\n #trail{top:max(17px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:calc(max(16px,max(env(safe-area-inset-right),var(--outer-right,0px))) + 84px);height:37px;font-size:12px;padding:0 13px}\n}\n@media(max-width:360px) and (orientation:portrait){#map,#trail{gap:5px;padding-inline:10px}#trail{right:85px}#scroll{padding-inline:15px}}\n@media(max-height:550px){#map,#trail{height:36px;top:max(12px,max(env(safe-area-inset-top),var(--outer-top,0px)));font-size:12px}#map{right:max(12px,max(env(safe-area-inset-right),var(--outer-right,0px)))}#trail{right:calc(max(12px,max(env(safe-area-inset-right),var(--outer-right,0px))) + 92px)}}\n:host(.companions) :is(#trail,#map,#hover),:host(.starStart) :is(#trail,#map,#hover),:host(.inGame) :is(#trail,#map,#hover){display:none!important}\n/* Travel board. Each room belongs to the courtyard; walks are grouped by their two end points. */\n#road{padding:max(14px,max(env(safe-area-inset-top),var(--outer-top,0px))) max(14px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(14px,max(env(safe-area-inset-left),var(--outer-left,0px)));background:#04142392;overscroll-behavior:contain}\n#scroll{--g:clamp(9px,1.1vw,15px);--row:clamp(92px,18vh,186px);--last:clamp(83px,14.5vh,160px);--round:16px;width:min(1050px,100%);max-height:100%;overflow-y:auto;scrollbar-width:thin;overscroll-behavior:contain;touch-action:pan-y;border-radius:28px;position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:stretch;background:radial-gradient(ellipse at 18% -15%,#37536388,transparent 61%),linear-gradient(135deg,#152f39f5,#102332fc 68%,#152d37fa);box-shadow:0 27px 100px #0008,inset 0 0 70px #3c635819;padding:24px 32px 28px;border:1px solid #ebc88268;animation:unfold .31s ease-out both}\n#mapHead{display:flex;align-items:center;gap:16px;flex:none;order:-1;width:100%;margin:0 0 17px}\n#mapHead .crest{width:43px;flex:none;color:var(--gold);order:-3}\n#mapHead .crest svg{display:block}\n#rtitle{font:600 28px/1.4 var(--head);margin:0;letter-spacing:.144em;white-space:nowrap;order:-2}\n#rsubtitle{margin:0 auto 0 0;font-size:12px;letter-spacing:.07em;line-height:1.6;color:#e4ddc8d1;padding-left:17px;border-left:1px solid #f6d49758;order:-1}\n#evening{white-space:nowrap;gap:10px;letter-spacing:.045em;padding:0 16px;height:38px;border:1px solid #dfb86468;background:linear-gradient(128deg,#fdc16f12,#8055240a);color:#f4d7ab;flex-shrink:0;font-size:12px;border-radius:40px}\n#evening .nighticon{width:20px;height:20px;color:#ffda82}\n#evening b{font:600 15px/1.4 var(--head);letter-spacing:.11em;color:#ffdda1}\n#evening span{padding-left:10px;border-left:1px solid #ffe3b946;line-height:1.3}\n#evening small{opacity:.84;font-size:11px}\n#evening .play{width:14px;height:14px;fill:#ffcd7d;stroke:#ffcd7d}\n#evening:hover{border-color:#ffc470cd;background-color:#e4b85816}\n#leave{order:3;border:1px solid #efddb54d;background:#051f1538;border-radius:50%;width:36px;height:36px;color:#f2deba;flex:none}\n#leave:hover{background:#f0be7133}\n#routeList{display:grid;grid-template-columns:1fr 1.23fr;gap:19px clamp(18px,2.3vw,30px);width:100%;flex:none;margin:0;padding:0;min-width:0}\n#routeList section{min-width:0}\n#routeList h3{display:flex;align-items:center;gap:10px;letter-spacing:.154em;font:600 15px/1.34 var(--head);color:#f1d59b;margin:0 0 11px 1px;white-space:nowrap}\n#routeList h3 i{background:#d8b16b;width:6px;height:6px;transform:rotate(45deg);border-radius:1px;box-shadow:0 0 6px #ffc86d47;margin-left:1px}\n#routeList h3:after{height:1px;background:linear-gradient(to right,#fee2ac47,#fee2ac10);content:'';flex:1;margin-left:5px}\n#academyPlaces,#insidePlaces,#alltrails,#furtherPlaces{display:grid;grid-auto-rows:var(--row);gap:var(--g);grid-template-columns:repeat(2,minmax(0,1fr))}\n#academyPlaces{grid-template-columns:1fr;grid-auto-rows:calc(var(--row) * 1.08)}\n#insidePlaces{margin-top:var(--g);grid-auto-rows:calc(var(--row) * .92)}\n#connecting{grid-column:1/-1}#alltrails{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:var(--last)}\n.wayTile{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;overflow:hidden;min-height:0;min-width:0;border-radius:var(--round);letter-spacing:.06em;--radius:var(--round);color:#fff9df;background:#112335}\n.wayTile:before,.wayTile:after{content:\"\";position:absolute;inset:0;pointer-events:none;border-radius:inherit}\n.wayTile:before{background:linear-gradient(180deg,transparent 4%,#050d201a 24%,#070b1a47 52%,#020b18ee),linear-gradient(50deg,#11243283,transparent 59%);z-index:-1}\n.wayTile:after{box-shadow:inset 0 0 0 1px #ffe7b647;transition:box-shadow .22s}\n.wayTile .vista,.wayTile .vista img{display:block;position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none;z-index:-2}\n.wayTile .vista img{object-fit:cover;object-position:50% 51%;transition:transform .4s ease}\n.wayTile[data-stop=HALL] .vista img{object-position:50% 49%}\n.wayTile .placeLabel{display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin:0 15px 12px;line-height:1.28;text-shadow:0 2px 8px #08131b}\n.wayTile .placeLabel strong{font:600 clamp(16px,1.75vw,20px)/1.39 var(--head);letter-spacing:.116em;white-space:nowrap}\n.wayTile .placeLabel small{color:#f1dfbf;font-size:11.5px;font-weight:430;letter-spacing:.072em;line-height:1.52;white-space:nowrap}\n.wayTile em{display:flex;align-items:center;gap:5px;position:absolute;right:10px;top:9px;font:550 11px/1 var(--body);padding:6px 9px;border-radius:16px;color:#ffe8b2;background:#122130b3;box-shadow:inset 0 0 0 1px #edcb7e61;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}\n.wayTile em:empty{display:none}\n.wayTile.current:after{box-shadow:inset 0 0 0 2px #f7d893,inset 0 0 18px #f6be4c29}\n.wayTile.current em{background:#f7d893;color:#3e2e20}\n.wayTile.current em:before{content:'';width:4px;height:4px;background:currentColor;transform:rotate(45deg)}\n.wayTile:active{transform:scale(.986)}\n@media(hover:hover){.wayTile:hover .vista img{transform:scale(1.07)}.wayTile:hover:after{box-shadow:inset 0 0 0 2px #ffe6ba}}\n@media(max-width:834px){#rsubtitle{font-size:11px}#evening span{display:none}#scroll{padding:19px 21px 22px}.wayTile .placeLabel{margin:0 12px 10px}}\n@media(min-width:701px) and (max-height:670px){\n #scroll{--row:17vh;--last:15vh;--round:13px;padding:16px 25px 18px}#rtitle{font-size:23px}#mapHead{margin-bottom:12px}\n #routeList{row-gap:15px}#routeList h3{margin-bottom:8px;font-size:14px}#evening{height:34px}\n .wayTile .placeLabel{margin:0 12px 8px}.wayTile .placeLabel strong{font-size:17px}\n}\n@media(max-width:700px) and (orientation:portrait){\n #road{padding-inline:max(8px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(8px,max(env(safe-area-inset-right),var(--outer-right,0px)))}\n #scroll{max-width:492px;padding:15px 14px 18px;--g:8px;--row:clamp(78px,10.9dvh,120px);--last:clamp(74px,9.9dvh,112px);--round:12px;border-radius:21px}\n #mapHead{gap:9px;margin-bottom:14px}#mapHead .crest{display:none}#rtitle{font-size:22px;margin-right:auto}\n #rsubtitle{display:none}#evening{gap:6px;padding-inline:10px;height:33px}#evening b{font-size:13px}\n #evening .nighticon{width:16px}#evening .play{width:11px}#evening small{display:none}#leave{width:32px;height:32px}\n #routeList{grid-template-columns:1fr;gap:14px}\n #routeList h3{font-size:14px;letter-spacing:.116em;gap:8px;margin:0 0 7px 2px}\n #academy{display:grid;grid-template-columns:.92fr 1fr;gap:0 var(--g);align-items:stretch}\n #academy h3{grid-column:1/-1}\n #insidePlaces{grid-template-columns:1fr;grid-auto-rows:calc(var(--row) * .806);margin:0}\n #academyPlaces{grid-auto-rows:1fr}\n #alltrails{grid-template-columns:repeat(2,minmax(0,1fr))}\n .wayTile .placeLabel{margin:0 10px 7px;gap:1px}\n .wayTile .placeLabel strong{font-size:16px;letter-spacing:.07em}\n .wayTile .placeLabel small{font-size:11px;letter-spacing:.02em}\n .wayTile em{right:6px;top:6px;font-size:10px;padding:4px 7px}\n .wayTile:before{background:linear-gradient(177deg,#07162908 12%,#0915244f 48%,#030b18e3)}\n .annex .placeLabel{flex-direction:row;align-items:baseline;gap:7px;white-space:nowrap}\n .annex .placeLabel small{font-size:10px}\n}\n@media(max-width:700px) and (max-height:710px) and (orientation:portrait){\n #scroll{--row:clamp(64px,10.8dvh,76px);--last:clamp(62px,10.2dvh,73px);--g:6px;padding-block:10px}\n #routeList{gap:10px}#mapHead{margin-bottom:8px}#routeList h3{margin-bottom:5px;line-height:1.12;font-size:13px}\n .wayTile .placeLabel{gap:0;margin-bottom:5px}.wayTile .placeLabel small{font-size:10px}.wayTile em{top:4px;right:4px}\n}\n@media(max-width:372px) and (orientation:portrait){\n #scroll{padding-inline:11px;--g:7px}\n .wayTile .placeLabel{margin-inline:9px}\n .wayTile .placeLabel strong{font-size:14px}\n #mapHead{gap:7px}#rtitle{font-size:19px}\n}\n@media(orientation:landscape) and (max-height:500px){\n #road{padding:max(6px,max(env(safe-area-inset-top),var(--outer-top,0px))) max(10px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(6px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(10px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n #scroll{padding:10px 17px 14px;--row:clamp(54px,20.6dvh,97px);--last:clamp(51px,18.9dvh,89px);--round:10px;--g:7px;max-width:913px;border-radius:17px}\n #mapHead{gap:12px;margin-bottom:7px}#mapHead .crest{width:31px}#rtitle{font-size:18px}\n #rsubtitle{font-size:11px;padding-left:11px;letter-spacing:.02em}\n #evening{height:29px;gap:6px;padding-inline:12px}#evening b{font-size:13px}\n #evening .nighticon{width:15px;height:15px}#evening .play{width:12px}#evening span{display:none}\n #leave{height:30px;width:30px}\n #routeList{gap:10px 16px;grid-template-columns:1fr 1.15fr}#routeList h3{font-size:12px;gap:7px;line-height:1.3;margin:0 0 6px 1px;letter-spacing:.1em}\n .wayTile .placeLabel{margin:0 10px 6px;gap:0}\n .wayTile .placeLabel strong{font-size:14px;letter-spacing:.04em}\n .wayTile .placeLabel small{font-size:10px;line-height:1.3;letter-spacing:.01em}\n .wayTile em{right:5px;top:5px;font-size:10px;padding:4px 6px}\n .wayTile:before{background:linear-gradient(178deg,#07162904 6%,#09152457 42%,#030b18ec)}\n}\n@media(orientation:landscape) and (max-height:369px){\n #scroll{padding:7px 12px 9px;--row:19.5dvh;--last:18dvh;--g:6px}\n #mapHead{margin-bottom:5px}#routeList{row-gap:8px}#routeList h3{margin-bottom:5px}\n #rsubtitle{letter-spacing:0}#evening small{display:none}\n .wayTile .placeLabel{margin:0 7px 5px}\n .wayTile .placeLabel strong{font-size:13px}\n #mapHead .crest{display:none}\n}\n@media(orientation:landscape) and (max-width:658px){#rsubtitle{display:none}#rtitle{margin-right:auto}}\n\n\n/* Academy foyer, then the four courtyard rooms and the four side doors. */\n#routeList{grid-template-columns:1fr;grid-template-areas:\"academy\" \"country\" \"beyond\" \"roads\";align-content:start}\n#academy{grid-area:academy;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--g);grid-auto-rows:auto;align-items:stretch}\n#country{grid-area:country}#connecting{grid-area:roads}#beyond{grid-area:beyond}\n#routeList #academy h3{grid-column:1/-1;margin-bottom:0}\n#academyPlaces .wayTile{grid-column:span 2}\n#academyPlaces,#insidePlaces{display:contents}\n#academy .wayTile{height:var(--school)}\n#furtherPlaces{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:var(--school)}\n#getaways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:var(--last);gap:var(--g)}\n#scroll{--school:clamp(83px,11.5vh,128px);--last:var(--school)}\n#scroll .wayTile .placeLabel{margin:0 12px clamp(8px,1.28vh,15px);min-width:0}\n#academy .wayTile strong{font-size:clamp(16px,2vh,20px)}\n#scroll .wayTile .placeLabel small{letter-spacing:.035em}\n#scroll .wayTile .vista{background:linear-gradient(130deg,#2b5956,#152736)}\n@media(max-width:700px) and (orientation:portrait){\n #scroll{--school:clamp(73px,10.5vh,102px);--last:var(--school)}\n #routeList{grid-template-columns:1fr;grid-template-areas:\"academy\" \"country\" \"beyond\" \"roads\";row-gap:17px}\n #academy,#furtherPlaces,#alltrails{grid-template-columns:repeat(2,minmax(0,1fr))}\n #furtherPlaces,#alltrails{grid-auto-rows:var(--school)}\n #getaways{grid-template-columns:repeat(2,minmax(0,1fr))}\n #getaways button:first-child{grid-column:1/-1}\n #scroll .wayTile strong{font-size:16px}\n #scroll .wayTile .placeLabel small{font-size:11px}\n}\n@media(orientation:landscape) and (max-height:551px){\n #scroll{--school:clamp(59px,18.4vh,82px);--last:clamp(68px,21vh,96px)}\n #scroll .wayTile .placeLabel{margin:0 10px 7px}\n #scroll .wayTile strong{font-size:15.5px}\n #scroll .wayTile .placeLabel small{font-size:10.5px}\n}\n@media(orientation:landscape) and (max-width:670px){\n #scroll .wayTile .placeLabel{margin:0 7px 6px}\n #scroll .wayTile strong{font-size:14px;letter-spacing:.05em}\n #scroll .wayTile .placeLabel small{letter-spacing:0;font-size:10px}\n}\n\n\n/* The map title, page turner and close control remain fixed while browsing. */\n#scroll{overflow:hidden;min-height:0}\n#routeList{position:relative;flex:0 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;touch-action:pan-y;padding:1px 2px 4px;scrollbar-color:#efce854f transparent}\n#routeList button{touch-action:pan-y;scroll-margin-block:5px}\n#turnAtlas{flex:none;order:0;color:#ffe1a5;gap:5px;letter-spacing:.056em;font-size:13px;min-height:31px;padding-inline:5px;border-radius:7px}\n#turnAtlas svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;transition:transform .24s}\n#turnAtlas.turned svg{transform:rotate(180deg)}\n#turnAtlas:hover{background:#ffffff14}\n@media(orientation:landscape) and (max-height:555px){#turnAtlas{font-size:12px}#rsubtitle{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}\n@media(orientation:portrait),(max-width:560px){#turnAtlas{font-size:12px;padding:0;gap:3px}#mapHead{gap:8px}#evening .play,#evening small{display:none}#scroll #rtitle{font-size:19px}}\n@media(max-width:385px){#mapHead{gap:6px}#turnAtlas span{letter-spacing:0}#evening .nighticon{display:none}#evening{padding-inline:8px}#evening b{font-size:12px;letter-spacing:.04em}#scroll #rtitle{font-size:16px;letter-spacing:.04em}}\n@media(orientation:portrait){\n #scroll .annex .placeLabel{flex-direction:column;gap:1px;align-items:flex-start}\n #scroll .wayTile .placeLabel{min-width:0;margin-inline:10px}\n #scroll .wayTile .placeLabel strong{font-size:15px;letter-spacing:.07em}\n #scroll .wayTile .placeLabel small{font-size:10.5px;letter-spacing:.014em}\n #scroll .wayTile em:not(:empty){top:5px;right:6px;line-height:1.12;padding-block:4px}\n}\n@media(max-width:350px){\n #scroll .wayTile .placeLabel{margin:0 7px 6px}\n #scroll .wayTile .placeLabel strong{letter-spacing:.024em}\n #scroll .wayTile .placeLabel small{font-size:10px}\n}\n</style><button id=\"trail\" title=\"平视漫步 · V\" aria-label=\"平视漫步\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M5 20h14\"/></svg><span>漫步</span></button>\n<button id=\"map\" title=\"马车地图 · G\" aria-label=\"马车地图\" aria-haspopup=\"dialog\" hidden>\n <svg viewBox=\"0 0 24 24\"><path d=\"m2.8 5.9 6.2-3 6 2.5 6.2-2.6v15.4l-6.2 3-6-2.6-6.2 2.6zM9 3v15.6m6-13.3v15.8\"/></svg>\n <span>地图</span>\n</button>\n<div id=\"hover\" hidden>马车地图</div>\n<div id=\"road\" hidden>\n <section id=\"scroll\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"rtitle\">\n  <div id=\"mapHead\">\n  <button id=\"leave\" aria-label=\"收起地图\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n  <div class=\"crest\"><i></i><svg viewBox=\"0 0 60 33\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\">\n  <circle cx=\"11\" cy=\"25\" r=\"5.5\"/><circle cx=\"28\" cy=\"25\" r=\"4\"/><path d=\"M16 25h8M5 20h30l9-5M7 19V9q1-6 10-6t11 6v10m-20-7h19m-10-8v14M38 18q-4-7 5-7h5l4-8h2l4 6-3 2-2-2-1 8-4 2-2 7m-8-10-3 9m8-8-2 9m10-10 3 8M40 11q-7-3-8 4\"/></g></svg><i></i></div>\n  <h2 id=\"rtitle\">旅行地图</h2>\n  <p class=\"sub\" id=\"rsubtitle\"></p>\n  <button id=\"turnAtlas\" hidden type=\"button\" aria-controls=\"routeList\"><span>去校外</span><svg viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n  </div>\n  <div id=\"routeList\">\n   <section id=\"academy\" aria-label=\"训练场及场内设施\">\n    <h3><i></i>训练场</h3>\n    <div id=\"academyPlaces\"></div>\n    <div id=\"insidePlaces\" aria-label=\"训练场内\"></div>\n   </section>\n   <section id=\"country\"><h3><i></i>城镇与湖畔</h3><div id=\"furtherPlaces\"></div></section>\n   <section id=\"beyond\"><h3><i></i>林间与海岸</h3><div id=\"getaways\"></div></section>\n   <section id=\"connecting\"><h3><i></i>沿途风景</h3><div id=\"alltrails\"></div></section>\n  </div>\n  <button type=\"button\" id=\"evening\" aria-label=\"星灯夜游\" title=\"从村里的黄昏，走到酒馆的雨夜与木莲湖的星光\">\n   <svg viewBox=\"0 0 32 32\" class=\"nighticon\"><path d=\"M18.8 4A12.2 12.2 0 1 0 28 19.4 11.2 11.2 0 0 1 18.8 4Z\"/><path d=\"m23.9 5 1.2 4.1 4 1.1-4 1.1-1.2 4-1-4-4-1.1 4-1.1Z\"/></svg>\n   <b>星灯夜游</b><span>村落 · 酒馆 · 湖畔</span><small>约 90 秒</small><svg viewBox=\"0 0 24 24\" class=\"play\"><path d=\"M6 4v16l13-8z\"/></svg>\n  </button>\n </section>\n</div>\n<div id=\"pass\" hidden aria-live=\"polite\"><span></span></div>\n","assets/672009ce111a7b13ab5.mp3")}