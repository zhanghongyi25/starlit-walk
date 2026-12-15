const STAR_TRACKS={"HALL":["assets/6c167a75e34ed9b4fc9.mp3",166.55,1.137],"FARM":["assets/363a9e63773112d23aa.mp3",169.1,1.167],"INN":["assets/5c25794097391f6ea6b.mp3",163.05,1.049],"LAKE":["assets/ea5d953f170cb114be1.mp3",132.15,1.189],"EDGE":["assets/5b375a11c681f4e0fb6.mp3",46.2651,0.986],"BATH":["assets/52c5d5ee9c12996de88.mp3",342.9878,1.43],"SUPPER":["assets/359421fb47974f312d4.mp3",123.35,0.984],"PINES":["assets/1100af39c81f7075902.mp3",97.7977,1.044],"HARVEST":["assets/b947da97caa141655f1.mp3",100.5453,1.266],"STAR":["assets/bf7e69cd2ef6249b46a.mp3",139.5,1.43],"Rain":["assets/0592a0d4604c317063f.mp3",83.0,1.0],"River":["assets/d31d45d1dec35ec98ac.mp3",71.0,1.0],"Fire":["assets/139a96f439e3bddbc5c.mp3",59.0,1.0]};
;
const STAR_EDITION={"build":"web","native":{"111":"天凌-互动立绘.html","112":"白小泽-互动立绘.html","115":"凯洛尔-互动立绘.html","120":"死神-互动立绘.html","122":"萨提尔-互动立绘.html","125":"幸央-互动立绘.html","201":"农夫-互动立绘.html","202":"欧卡涅-互动立绘.html","42":"摩摩奇-互动立绘.html","44":"诺本-互动立绘.html","50":"火焰领主-互动立绘.html","63":"龙崎-互动立绘.html","68":"岚崖-互动立绘.html","85":"虎彻-互动立绘.html","88":"柯鲁-互动立绘.html","92":"莱恩索尔-互动立绘.html","97":"戮路库-猎阳-互动立绘_副本.html","98":"寒冰领主-互动立绘.html","model":"戮路库-猎阳.html","pair":"摸头互动-柯鲁与戮路库.html","sun":"戮路库-猎阳-互动立绘.html"},"heads":{"f1":0,"f2":1,"f3":2,"f4":3,"f5":4,"f6":5,"f7":6,"f8":7,"f9":8,"f10":9,"f11":10,"f12":11,"f13":12,"f14":13,"f15":14,"f16":15,"f17":16,"f18":17,"f19":18,"f20":19,"f21":20,"f22":21,"f23":22,"f24":23,"f25":24,"f26":25,"f27":26,"f28":27,"f29":28,"f30":29,"f31":30,"f32":31,"f33":32,"f34":33,"f35":34,"f36":35,"f37":36,"f38":37,"f39":38,"f40":39,"f41":40,"f42":41,"f43":42,"f44":43,"f45":44,"f46":45,"f47":46,"f48":47,"f49":48,"f50":49,"f51":50,"f52":51,"f53":52,"f54":53,"f55":54,"f56":55,"f57":56,"f58":57,"f59":58,"f60":59,"f61":60,"f62":61,"f63":62,"f64":63,"f65":64,"f66":65,"f67":66,"f68":67,"f69":68,"f70":69,"f71":70,"f72":71,"f73":72,"f74":73,"f75":74,"f76":75,"f77":76,"f78":77,"f79":78,"f80":79,"f81":80,"f82":81,"f83":82,"f84":83,"f85":84,"f86":85,"f87":86,"f88":87,"f89":88,"f90":89,"f91":90,"f94":91,"f95":92},"salts":[{"n":35,"label":"荒域桃香","for":"边境之民","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABTklEQVRIie2VPU7DQBCFfRlKTuCSE7jkFjkFTTgB4gQpaZI6VGmc0iUcIKJ3NWhW+0Uvk3FioVAgUTx5La/fN39eN2bW/Kaaf4DdokRd21qmm/Sga1vrFxs7vH0U+Xr98Fo0Bzor8n6xseHpvQiQa9x9ncj3RchFY4/SX4qKMMzJahKgxp8v+6OGaujKYLFsKQBjIvIrANZAfK2ZKPwiwDdRT8zHCqPBrLVEQP0as0gnhYjVHEPNLmYKZBKgGzEYE0NtrgaUZTEJ0DHsa3YKjPeUif6cARhJmgXkILXPMoqA2OwjYHX/bNvHVZHChvoCBlmTdari93AyRcu7rsg3OIhZB6ijqiXV78P3usckwDd4Nr6OGSlAA6CxBJgCtFRs9jUiK4XyDFPuz8Y0Oy7IZl2N1FChKEZ+9TSNx/BSgFmGPzqu5/x0rv18/v5P/xsEXX/SvBMGbgAAAABJRU5ErkJggg==","ids":[31,91,78,67,95,16]},{"n":36,"label":"浪者迷迭香","for":"流浪者","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABF0lEQVRIieWVMQrCQBBFcyuLvYOSG9il08bCSsEDWAmprARByAWEdKksLcRGMKCNjZ2VwspfMmGyJDqJm8rik2GT+W8zmcl6WmuvTXn/A/CV0lxOAb5SerXd6ePtboRYChEDhtOlMYYQOwf0OgNjDCF2Dpj0FwU5B0TzWCfrvbk6A1DHhONNDoAACLozUUfVMo6yGOtUqm+gUnMkkWlimZ/iq4kB4SKQCEAGvO5kfkkf+Ro99+nDVwIoKcxAMOYCjJepFoBemRIJBOPz61kw5s/VBmCgSGSajg6Fe40B3DxgO0W5KLY3IAYgmXdHUAHgEDGAz0EZiAPsWWg8yQED8Q6TTLP4X+RnIJL04BEBtAVyfqL9otYBb7HFRCqY2eolAAAAAElFTkSuQmCC","ids":[115,49,85,103,89,27,44,28,35,36,113,106,74,55,77]},{"n":37,"label":"皇柠香浴盐","for":"战争俘虏","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABBElEQVRIie2UvQ2DMBCF2ctTMAIbpEvHDNQpmIABUrlFacgANEyQPtVFD+lFF4PPJglFpCA9YX7ufXfnn0JEij1V/AHyMy0qnROtrwJK5+RYVdJ7PwvjXEh25r33wgvj3EqyMu/a9gmYxnEeN3WdVYlpTmOYwlC3CN8gvLcgyZ7zIgSiOWVVEs0cgun9cnuBsAr+MxzOZiWrALYFgaH5dLouIBxnA5h9mDXNcdfzYy1dc9UQQpDOGM98h5jYqloAuFqYWaeqCdsFQ5pTmwAawom0lKwgnAMNSYE2TTIDciHWXohuNAb2Qbu03tpo4SHXKJA21j3ffFSsgcqIUvFJwKfaHfAAbPWOm+PYkj4AAAAASUVORK5CYII=","ids":[92,108,73,26,104,19,12,82,23]},{"n":38,"label":"幻梦香薰","for":"异教徒","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABTElEQVRIic2VMW6DMBiFuUaVM3ACxp4gY3MK5hwgU4ccIFJVZWPs0q5tpyytlIUxWybULUMmR8/KQw8XbBNACtKTLNu87/9//4bEGJNMqeQuAPMsM6pRAfMsM5+L1OxfciuM+0CizE+/rzUA4z4Qr3n1dqijPx23VswCazEQL6BcfVujr6fCmkIYYw5rNwF4kEX6bM3eHzfmvPurRSDWodDBt5YF0alJcYVxbj1bWXHel82/kmhUy4dlA0JjCGtutm2QBsDdxDkX0LUvCEC9NQOmz/JQnNMM8K4XoBCa8zx+8o+GMAdxb5d5K4D1hDm7xoWwfQlh1tFtCgCfs7SnSksX3aaaBUzw0IyGiFjPwxd9503WW1xJKSgFhG5zJ4DdUnkAoeiD3yKYuQCa+zonCqClKlsAgz/XmkXpAGKjDwIUohrtj6aQyf7JQ3UBIthU6NE4DhUAAAAASUVORK5CYII=","ids":[69,93,30,51,52,99,54,39,37,62,96]},{"n":39,"label":"山野甘菊","for":"半兽人","icon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABcElEQVRIibWVMU4DMRBF9zTbIHEAUtEgWkSL0lDT5QwuIlHkAjSpuAHQUGxNS0mZMkpD7ehb/tFfr3fGRKIY2WuP/5sZ2+suxtj9p3XW5N1iEf8qiDW6znRcrS9Hzi3i71+3ybjOdH55uz4LoOvM6OHcmgXXQPzhqW8DwFkhFogZlwGZEW1er04QCzQXfRXASS7aZEgN5EU/AWByeL44OTHaEqRinJ/bq4n47247gsQ8F5Z9GodREIaSsG0GHD4eR1mEZZ/G4s99MnxD0BOvAiCgWYQsjjGYAihOMzMgZP+5SkJoNSsaYADoHhDWBIAgxGHoszQEcA9qp62WxQTAzQQAfbSsPcfKA8ATZgIYPSL+3t6kvsKYEQFanvLouoASEjKIrZaNN9jNQCEQh1FcMyk3nOVB626y3t7ycgWBIHqI49sqj/mzK0/VUCmX1t+9aB5kyBdPjeWx3gwXECvvrB5P70FqAsxBW167swGEeD5HNtz2M171ZtoAAAAASUVORK5CYII=","ids":[68,118,88,120,111,97,58,75,84,42,24,18,72]}],"faces":"heads.webp?v=moon-317a","wrap":"<style>\n*{box-sizing:border-box} [hidden]{display:none!important} button,a{all:unset;display:inline-flex;box-sizing:border-box;justify-content:center;align-items:center;gap:6px;min-height:36px;min-width:36px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border-radius:23px;color:#fff1d5;white-space:nowrap}button:focus-visible,a:focus-visible{outline:2px solid #f3c983}button:hover,a:hover{background:#f8d99518}svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}\narticle{position:absolute;inset:0;display:flex;flex-direction:column;isolation:isolate;overflow:hidden}\nheader{font:500 13px/1.2 system-ui;letter-spacing:.04em;display:flex;align-items:center;flex:none;gap:15px;background:linear-gradient(115deg,#1a3340,#101e2b 69%);padding:calc(5px + max(env(safe-area-inset-top),var(--outer-top,0px))) max(13px,max(env(safe-area-inset-right),var(--outer-right,0px))) 5px max(13px,max(env(safe-area-inset-left),var(--outer-left,0px)));border-bottom:1px solid #ecd18d3c;box-shadow:0 2px 13px #020b1428;z-index:2}\n#title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 17px/1.5 'Songti SC',serif;color:#fff3d8;letter-spacing:.09em}header>i{opacity:.33;height:14px;border-left:1px solid}\n#from{padding:0 11px 0 6px}\n#take{padding:0 15px;min-height:31px;border:1px solid #f9da9657;color:#ffdfa1;background:#dfb7680a}\n#take[aria-pressed=true]{color:#a1efda;border-color:#8ddfca40}\n#newTab{opacity:.83}\n#folioRoute{color:#f6dda7;padding-inline:6px}\n#routeNote{position:absolute;top:12px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:#122633f5;border:1px solid #ecc68573;border-radius:15px;box-shadow:0 4px 22px #0a172751;padding:8px 14px;max-width:calc(100% - 24px);z-index:5;font:13px/1.5 system-ui;color:#f9e7bf;white-space:nowrap}\n#routeValue{min-width:0;width:355px;max-width:55vw;appearance:none;user-select:text;-webkit-user-select:text;font:16px/1.4 system-ui;color:#d6efed;border:0;border-radius:7px;background:#081b25;padding:5px 8px}\n@media(max-width:718px){#folioRoute span{display:none}}\n@media(max-width:365px){header>i{display:none}header>span{flex:0!important}#title{flex:1}header{gap:3px!important}}\n#viewport{margin:0 max(env(safe-area-inset-right),var(--outer-right,0px)) max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) max(env(safe-area-inset-left),var(--outer-left,0px));position:relative;flex:auto;min-height:0;background:#0c1b27} iframe{position:absolute;inset:0;height:100%;width:100%;border:none;display:block;outline:0}\n#waiting{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;flex-direction:column;text-align:center;background:radial-gradient(ellipse 45% 85% at 50% 38%,#344f54,#0c1e2c),#142b3a;font:14px/1.75 system-ui;color:#e6e0d2;z-index:2}\n#crest{box-shadow:0 9px 30px #071a286c,0 0 0 5px #f2d49b12;border:1px solid #e9c17cca;border-radius:50%;background:#304c58;overflow:hidden;margin-bottom:16px}\n.folioFace{position:relative;display:block;width:96px;height:96px;background-size:1000% 1000%}\n#waitingName{font:600 25px/1.5 \"Songti SC\",serif;letter-spacing:.1em;margin-bottom:6px;color:#fbdfab}\n#hint{opacity:.85;font-size:13px}#retry{margin-top:11px;padding:0 16px;border:1px solid #efdbad6b}\n#sweep{margin-top:21px;width:120px;height:2px;overflow:hidden;border-radius:4px;background:#d8e2d11f}\n#sweep:after{display:block;width:72px;height:100%;content:\"\";background:linear-gradient(90deg,transparent,#f5d692,transparent);animation:travelling 1.5s ease-in-out infinite alternate}\n@keyframes travelling{0%{transform:translateX(-40%)}100%{transform:translateX(117%)}}\n@media(prefers-reduced-motion:reduce){#sweep:after{animation:none;margin:auto}}\n@media(max-height:480px){header{min-height:36px;padding-block:max(env(safe-area-inset-top),var(--outer-top,0px)) 0}#take{min-height:27px;font-size:12px}#title{font-size:15px}}\n@media(max-width:540px){header{gap:6px;padding-inline:max(6px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(6px,max(env(safe-area-inset-right),var(--outer-right,0px)))}#title{font-size:15px}#take{font-size:12px;padding-inline:10px}#from{padding-inline:6px}}\n</style>\n<article><header><button id=\"from\" aria-label=\"返回上一页\"><svg viewBox=\"0 0 24 24\"><path d=\"M11 5l-7 7 7 7M4 12h16\"/></svg>返回</button><i></i><strong id=\"title\"></strong><span style=\"flex:auto\"></span><button id=\"take\">邀同行</button><button id=\"folioRoute\" aria-label=\"复制这页的公开链接\" title=\"复制这页的公开链接\"><svg viewBox=\"0 0 24 24\"><path d=\"m9.5 14.5 5-5M8 11l-2 2a4.2 4.2 0 0 0 6 6l2-2m2-4 2-2a4.2 4.2 0 0 0-6-6l-2 2\"/></svg><span>复制链接</span></button><a target=\"_blank\" id=\"newTab\" title=\"单独打开原页\" aria-label=\"单独打开原页\" rel=\"noreferrer noopener\"><svg viewBox=\"0 0 24 24\"><path d=\"M13 4h7v7M20 4 10 14M9 5H4v15h15v-5\"/></svg></a></header>\n<div id=\"viewport\"><div id=\"routeNote\" role=\"status\" hidden><span></span><input id=\"routeValue\" readonly aria-label=\"本页公开网址\" hidden><button aria-label=\"关闭网址\" id=\"routeDone\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></div><div id=\"waiting\"><div id=\"crest\"></div><b id=\"waitingName\"></b><span id=\"hint\"></span><span id=\"sweep\"></span><button id=\"retry\">重试</button></div></div></article>\n"};
;
const STAR_BOOK={"width":2048,"height":2336,"tex":{"f43":[3,3,192,384],"f1":[201,3,96,384],"f2":[303,3,96,384],"f3":[405,3,96,384],"f4":[507,3,96,384],"f5":[609,3,96,384],"f6":[711,3,96,384],"f7":[813,3,96,384],"f8":[915,3,96,384],"f9":[1017,3,96,384],"f10":[1119,3,96,384],"f11":[1221,3,96,384],"f12":[1323,3,96,384],"f13":[1425,3,96,384],"f14":[1527,3,96,384],"f15":[1629,3,96,384],"f16":[1731,3,96,384],"f17":[1833,3,96,384],"f18":[1935,3,96,384],"f19":[3,393,96,384],"f20":[105,393,96,384],"f21":[207,393,96,384],"f22":[309,393,96,384],"f23":[411,393,96,384],"f24":[513,393,96,384],"f25":[615,393,96,384],"f26":[717,393,96,384],"f27":[819,393,96,384],"f28":[921,393,96,384],"f29":[1023,393,96,384],"f30":[1125,393,96,384],"f31":[1227,393,96,384],"f32":[1329,393,96,384],"f33":[1431,393,96,384],"f34":[1533,393,96,384],"f35":[1635,393,96,384],"f36":[1737,393,96,384],"f37":[1839,393,96,384],"f38":[1941,393,96,384],"f39":[3,783,96,384],"f40":[105,783,96,384],"f41":[207,783,96,384],"f42":[309,783,96,384],"f44":[411,783,96,384],"f45":[513,783,96,384],"f46":[615,783,96,384],"f47":[717,783,96,384],"f48":[819,783,96,384],"f49":[921,783,96,384],"f50":[1023,783,96,384],"f51":[1125,783,96,384],"f52":[1227,783,96,384],"f53":[1329,783,96,384],"f54":[1431,783,96,384],"f55":[1533,783,96,384],"f56":[1635,783,96,384],"f57":[1737,783,96,384],"f58":[1839,783,96,384],"f59":[1941,783,96,384],"f60":[3,1173,96,384],"f61":[105,1173,96,384],"f62":[207,1173,96,384],"f63":[309,1173,96,384],"f64":[411,1173,96,384],"f65":[513,1173,96,384],"f66":[615,1173,96,384],"f67":[717,1173,96,384],"f68":[819,1173,96,384],"f69":[921,1173,96,384],"f70":[1023,1173,96,384],"f71":[1125,1173,96,384],"f72":[1227,1173,96,384],"f73":[1329,1173,96,384],"f74":[1431,1173,96,384],"f75":[1533,1173,96,384],"f76":[1635,1173,96,384],"f77":[1737,1173,96,384],"f78":[1839,1173,96,384],"f79":[1941,1173,96,384],"f80":[3,1563,96,384],"f81":[105,1563,96,384],"f82":[207,1563,96,384],"f83":[309,1563,96,384],"f84":[411,1563,96,384],"f85":[513,1563,96,384],"f86":[615,1563,96,384],"f87":[717,1563,96,384],"f88":[819,1563,96,384],"f89":[921,1563,96,384],"f90":[1023,1563,96,384],"f91":[1125,1563,96,384],"f92":[1227,1563,96,384],"f93":[1329,1563,96,384],"f94":[1431,1563,96,384],"f95":[1533,1563,96,384],"meadow":[1635,1563,192,192],"large":[1833,1563,160,192],"pine":[3,1953,96,192],"oak":[105,1953,160,160],"slim":[271,1953,96,160],"round":[373,1953,96,128],"poplar":[475,1953,32,128],"short":[513,1953,96,96],"orb":[615,1953,96,96],"aos":[717,1953,96,96],"haze":[819,1953,96,96],"elm":[921,1953,64,64],"window2":[991,1953,64,64],"shelf":[1061,1953,32,64],"rock":[1099,1953,32,32],"stone":[1137,1953,32,32],"flowers":[1175,1953,32,32],"blue":[1213,1953,32,32],"shrub":[1251,1953,32,32],"fern0":[1289,1953,32,32],"fern1":[1327,1953,32,32],"leaf":[1365,1953,32,32],"cherry":[1403,1953,32,32],"blossom":[1441,1953,32,32],"lichen":[1479,1953,32,32],"pebble":[1517,1953,32,32],"weed":[1555,1953,32,32],"dirt":[1593,1953,32,32],"boards":[1631,1953,32,32],"logs":[1669,1953,32,32],"cliff":[1707,1953,32,32],"bank":[1745,1953,32,32],"grass":[1783,1953,32,32],"whitebell":[1821,1953,32,32],"peach":[1859,1953,32,32],"stem":[1897,1953,32,32],"scrub":[1935,1953,32,32],"slab":[1973,1953,32,32],"rocky":[2011,1953,32,32],"firepit":[3,2151,32,32],"stack":[41,2151,32,32],"cut":[79,2151,32,32],"lotus":[117,2151,32,32],"stump":[155,2151,32,32],"wall":[193,2151,32,32],"cap":[231,2151,32,32],"tile":[269,2151,32,32],"eave":[307,2151,32,32],"timber":[345,2151,32,32],"clay":[383,2151,32,32],"straw":[421,2151,32,32],"hatch":[459,2151,32,32],"drape":[497,2151,32,32],"sill":[535,2151,32,32],"jar":[573,2151,32,32],"bucket":[611,2151,32,32],"ring":[649,2151,32,32],"flags":[687,2151,32,32],"pail":[725,2151,32,32],"openbin":[763,2151,32,32],"boxfull":[801,2151,32,32],"keg":[839,2151,32,32],"barrel":[877,2151,32,32],"daffodil":[915,2151,32,32],"fungus":[953,2151,32,32],"bud":[991,2151,32,32],"vase":[1029,2151,32,32],"box":[1067,2151,32,32],"basket":[1105,2151,32,32],"wood":[1143,2151,32,32],"plank":[1181,2151,32,32],"case":[1219,2151,32,32],"sack":[1257,2151,32,32],"pumpkin":[1295,2151,32,32],"berry":[1333,2151,32,32],"boulder":[1371,2151,32,32],"trail":[1409,2151,32,32],"small":[1447,2151,32,32],"corn":[1485,2151,32,32],"baby":[1523,2151,32,32],"redbud":[1561,2151,32,32],"paper":[1599,2151,24,32],"chair":[1629,2151,17,17],"daisy":[1652,2151,16,16],"heart":[1674,2151,13,12],"tea":[1693,2151,12,12],"white":[1711,2151,8,8],"onyx":[8,2200,128,128],"chalk":[152,2200,128,128],"seaMarble":[296,2200,128,128],"tessera":[440,2200,128,128],"rosette":[584,2200,128,128],"ribbon":[728,2200,128,128],"poolTile":[872,2200,128,128],"nightInlay":[1016,2200,128,128],"woven":[1160,2200,128,128]},"roster":[{"id":68,"name":"岚崖","job":"游侠","default":"grove","looks":{"plain":{"key":"f1","name":"岚崖","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"grove":{"key":"f2","name":"岚崖-森栖","feet":[1,3,1,1,3,1,3,1,3,4,2,4,4,2,4,4,2,4,3,1,3,1,3,1]}}},{"id":118,"name":"亚雷","job":"圣骑士","default":"main","looks":{"main":{"key":"f3","name":"亚雷-祈愿","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":114,"name":"尼德霍格","job":"咏唱者","default":"main","looks":{"main":{"key":"f4","name":"尼德霍格","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":115,"name":"凯洛尔","job":"剑帝","default":"emperor","looks":{"plain":{"key":"f5","name":"凯洛尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"emperor":{"key":"f6","name":"凯洛尔-幻帝","feet":[1,2,1,1,2,1,2,1,1,2,1,2,2,1,2,2,1,2,1,1,1,1,2,1]}}},{"id":88,"name":"柯鲁","job":"盗贼","default":"plain","looks":{"plain":{"key":"f7","name":"柯鲁","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"river":{"key":"f8","name":"柯鲁-逐流","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":120,"name":"死神","job":"杀手","default":"plain","looks":{"plain":{"key":"f9","name":"死神","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":123,"name":"鬼雀","job":"盗贼","default":"main","looks":{"main":{"key":"f10","name":"鬼雀","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":31,"name":"雪鹰","job":"长枪斗士","default":"main","looks":{"main":{"key":"f11","name":"雪鹰-沐夏","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":111,"name":"天凌","job":"杀手","default":"swim","looks":{"plain":{"key":"f12","name":"天凌","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"swim":{"key":"f13","name":"天凌-畅游","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"snow":{"key":"f14","name":"天凌-踏雪","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":97,"name":"戮路库","job":"拳斗士","default":"sun","looks":{"sun":{"key":"f15","name":"戮路库-猎阳","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"plain":{"key":"f16","name":"戮路库","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":98,"name":"寒冰领主","job":"破坏者","default":"frost","looks":{"plain":{"key":"f17","name":"寒冰领主","feet":[0,1,0,0,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"ark":{"key":"f18","name":"寒冰领主-方舟","feet":[0,1,0,0,1,0,2,1,2,1,1,1,1,1,1,1,1,1,2,1,2,0,1,0]},"cycle":{"key":"f19","name":"寒冰领主-更迭","feet":[1,2,1,1,2,1,2,1,2,1,1,1,1,1,1,1,1,1,2,1,2,1,2,1]},"frost":{"key":"f20","name":"寒冰领主-遗霜","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":50,"name":"火焰领主","job":"黑炎魔龙","default":"prism","looks":{"plain":{"key":"f21","name":"火焰领主","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,0,2,0,1,0]},"dawn":{"key":"f22","name":"火焰领主-破晓","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0]},"prism":{"key":"f23","name":"火焰领主-逝彩","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":126,"name":"鹰翼","job":"双剑士","default":"main","looks":{"main":{"key":"f24","name":"鹰翼","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":25,"name":"优利","job":"守护者","default":"main","looks":{"main":{"key":"f25","name":"优利-游羽","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":92,"name":"莱恩索尔","job":"巨剑士","default":"grace","looks":{"plain":{"key":"f26","name":"莱恩索尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"grace":{"key":"f27","name":"莱恩索尔-倾姿","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":58,"name":"雷多","job":"巨剑士","default":"main","looks":{"main":{"key":"f28","name":"雷多-纨绔","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":75,"name":"驱契","job":"游侠","default":"main","looks":{"main":{"key":"f29","name":"驱契","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":49,"name":"武轩","job":"武道家","default":"main","looks":{"main":{"key":"f30","name":"武轩-芽吹","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":108,"name":"托卡","job":"守护者","default":"main","looks":{"main":{"key":"f31","name":"托卡","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":63,"name":"龙崎","job":"双剑士","default":"royal","looks":{"plain":{"key":"f32","name":"龙崎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"royal":{"key":"f33","name":"龙崎-御行","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":84,"name":"自恧","job":"杀手","default":"main","looks":{"main":{"key":"f34","name":"自恧-浊夜","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":85,"name":"虎彻","job":"剑斗士","default":"grand","looks":{"plain":{"key":"f35","name":"虎彻","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"grand":{"key":"f36","name":"虎彻-华章","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":80,"name":"斐迪南","job":"剑斗士","default":"main","looks":{"main":{"key":"f37","name":"斐迪南","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":91,"name":"狄拉克","job":"守护者","default":"main","looks":{"main":{"key":"f38","name":"狄拉克","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":73,"name":"拉结尔","job":"圣骑士","default":"main","looks":{"main":{"key":"f39","name":"拉结尔-沧霁","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":121,"name":"爱臣","job":"圣骑士","default":"main","looks":{"main":{"key":"f40","name":"爱臣","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":105,"name":"浮生","job":"武士","default":"main","looks":{"main":{"key":"f41","name":"浮生-浪际","feet":[0,1,0,0,1,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,0,1,0]}}},{"id":69,"name":"巴迪亚","job":"杀手","default":"main","looks":{"main":{"key":"f42","name":"巴迪亚","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":122,"name":"萨提尔","job":"弯刀手","default":"plain","looks":{"plain":{"key":"f43","name":"萨提尔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":93,"name":"蜡炬","job":"破坏者","default":"main","looks":{"main":{"key":"f44","name":"蜡炬","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":103,"name":"阿海","job":"弯刀手","default":"main","looks":{"main":{"key":"f45","name":"阿海-欢渡","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":89,"name":"飞流","job":"盗贼","default":"main","looks":{"main":{"key":"f46","name":"飞流","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":125,"name":"幸央","job":"狂战士","default":"plain","looks":{"plain":{"key":"f47","name":"幸央","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":27,"name":"隐鳞王","job":"游侠","default":"main","looks":{"main":{"key":"f48","name":"隐鳞王-溯汐","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":112,"name":"白小泽","job":"长枪斗士","default":"plain","looks":{"plain":{"key":"f49","name":"白小泽","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]},"spirit":{"key":"f50","name":"白小泽-灵依","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":26,"name":"泰赫","job":"剑斗士","default":"main","looks":{"main":{"key":"f51","name":"泰赫-从戎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":30,"name":"巴依布","job":"盗贼","default":"main","looks":{"main":{"key":"f52","name":"巴依布","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":42,"name":"摩摩奇","job":"武道家","default":"seal","looks":{"plain":{"key":"f53","name":"摩摩奇","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]},"seal":{"key":"f54","name":"摩摩奇-迦印","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":51,"name":"沙银","job":"杀手","default":"main","looks":{"main":{"key":"f55","name":"沙银","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":52,"name":"苍岚","job":"双剑士","default":"main","looks":{"main":{"key":"f56","name":"苍岚","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":44,"name":"诺本","job":"拳斗士","default":"plain","looks":{"plain":{"key":"f57","name":"诺本","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":24,"name":"尼奇","job":"狂战士","default":"main","looks":{"main":{"key":"f58","name":"尼奇-燎烈","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":104,"name":"烈德","job":"狂战士","default":"main","looks":{"main":{"key":"f59","name":"烈德-耀光","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":99,"name":"黑兔","job":"咏唱者","default":"main","looks":{"main":{"key":"f60","name":"黑兔","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":102,"name":"琉歌","job":"咏唱者","default":"main","looks":{"main":{"key":"f61","name":"琉歌","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":78,"name":"罗奎耳","job":"咏唱者","default":"main","looks":{"main":{"key":"f62","name":"罗奎耳","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":54,"name":"东","job":"长枪斗士","default":"main","looks":{"main":{"key":"f63","name":"东-南风","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":67,"name":"阿刻","job":"杀手","default":"main","looks":{"main":{"key":"f64","name":"阿刻","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":39,"name":"巴洛斯特","job":"拳斗士","default":"main","looks":{"main":{"key":"f65","name":"巴洛斯特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":37,"name":"斯卡雷特","job":"咏唱者","default":"main","looks":{"main":{"key":"f66","name":"斯卡雷特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":18,"name":"迷鼠","job":"游侠","default":"main","looks":{"main":{"key":"f67","name":"迷鼠","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":28,"name":"洛兹","job":"拳斗士","default":"main","looks":{"main":{"key":"f68","name":"洛兹","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":35,"name":"夏天狼","job":"双剑士","default":"main","looks":{"main":{"key":"f69","name":"夏天狼","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":19,"name":"萨岚","job":"拳斗士","default":"main","looks":{"main":{"key":"f70","name":"萨岚-黑兽","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":90,"name":"埃尔冯斯","job":"破坏者","default":"main","looks":{"main":{"key":"f71","name":"埃尔冯斯","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":12,"name":"布雷克","job":"剑斗士","default":"main","looks":{"main":{"key":"f72","name":"布雷克-待夜","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":72,"name":"托雷伽斯","job":"拳斗士","default":"main","looks":{"main":{"key":"f73","name":"托雷伽斯-枫语","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":36,"name":"林水杉","job":"拳斗士","default":"main","looks":{"main":{"key":"f74","name":"林水杉-华浪","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":62,"name":"夜澄枫","job":"杀手","default":"main","looks":{"main":{"key":"f75","name":"夜澄枫","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":82,"name":"西泽尔","job":"双剑士","default":"main","looks":{"main":{"key":"f76","name":"西泽尔","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":95,"name":"象牙","job":"武道家","default":"main","looks":{"main":{"key":"f77","name":"象牙","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":96,"name":"安东尼","job":"双剑士","default":"main","looks":{"main":{"key":"f78","name":"安东尼-翠翎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":113,"name":"卡斯托尔","job":"巨剑士","default":"main","looks":{"main":{"key":"f79","name":"卡斯托尔-白皇","feet":[0,1,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":119,"name":"波吕克斯","job":"弯刀手","default":"main","looks":{"main":{"key":"f80","name":"波吕克斯-裂闪","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":65,"name":"净流","job":"游侠","default":"main","looks":{"main":{"key":"f81","name":"净流","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":16,"name":"岩鹫","job":"拳斗士","default":"main","looks":{"main":{"key":"f82","name":"岩鹫-赤砂","feet":[1,2,1,1,2,1,2,1,2,2,1,2,2,1,2,2,1,2,2,1,2,1,2,1]}}},{"id":106,"name":"库洛希","job":"双剑士","default":"main","looks":{"main":{"key":"f83","name":"库洛希","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":74,"name":"布渝","job":"弯刀手","default":"main","looks":{"main":{"key":"f84","name":"布渝","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":43,"name":"穆","job":"盗贼","default":"main","looks":{"main":{"key":"f85","name":"穆","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":55,"name":"狱尊","job":"巨剑士","default":"main","looks":{"main":{"key":"f86","name":"狱尊-豪脉","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":48,"name":"奎鲁特","job":"剑斗士","default":"main","looks":{"main":{"key":"f87","name":"奎鲁特","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":77,"name":"炎一郎","job":"巨剑士","default":"main","looks":{"main":{"key":"f88","name":"炎一郎","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":110,"name":"白黎","job":"破坏者","default":"main","looks":{"main":{"key":"f89","name":"白黎-星芒","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":23,"name":"沙朗","job":"狂战士","default":"main","looks":{"main":{"key":"f90","name":"沙朗-盛祭","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":117,"name":"猛角","job":"拳斗士","default":"main","looks":{"main":{"key":"f91","name":"猛角","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":-1,"name":"教练","job":"学院教练","default":"main","looks":{"main":{"key":"f92","name":"教练","feet":[0,1,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0]}}},{"id":-2,"name":"主角","job":"学院长","default":"main","looks":{"main":{"key":"f93","name":"主角","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":201,"name":"农夫","job":"南牧场","default":"main","looks":{"main":{"key":"f94","name":"农夫","feet":[0,1,0,0,1,0,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}},{"id":202,"name":"欧卡涅","job":"庄园主人","default":"main","looks":{"main":{"key":"f95","name":"欧卡涅","feet":[0,1,0,0,1,0,1,0,2,1,1,1,1,1,1,1,1,1,1,1,2,0,1,0]}}}]},STAR_TEXTURE='star.webp?v=moon-317a',STAR_WEB=true;
;
const STAR_BASE="https://zhanghongyi25.github.io/starlit-walk/",THUMBS={"PINES":"assets/9bc47939cc55e33cfbf.webp","VOW":"assets/f38eac2d99fb13267ac.webp","SUPPER":"assets/9b8a55aec5bb6321d53.webp","COURT":"assets/16e45f354393c93a472.webp","ASTRA":"assets/60da03d66cba96c4cc1.webp","BATH":"assets/36be7ddde04d2f18161.webp"};
;
const ROAD_FOOD={"香喷肉":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABRUlEQVRIieWVPY7CMBBGfR3KSJyAngaJhhZRUFBRodwiSkWfY+w29DmCKSg4QspBM3jM+GeCYZcKS5+SOOE9xk5sAwDmkzHfKaiMAZl/EVQSeGyDSFEsLQZDBM0Fn+uajsKSP4OHwx6umxUFz9fzNdTbelyQAw+HvT9KqEy/XNARJapAgw8jYIZz1Dnw8IsNc2wDgAbv5jN/P1sBdSKwaeG6W/nAxdKPEMCQXOrpxN9PBGNwcOF/mRPhNQpYUiSg69OPj1aFhHN0gQASFEVNe09UhQbXBQh1FWCzZ0sAL4mqyIElPBFYfINcQ3j/29+/TClxVWjwrMB1+IZghtdu0uIqSuCBgNcQGhZ3nsCfCHIrazBEDGY4DZmbFw72xUM0tmwnH1ossCwRr2oJWF2uk83k9ICjrHSjeXk/qF6AvrWjvZuPC25wiRNmKFBKNwAAAABJRU5ErkJggg==","蜜莓":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABV0lEQVRIic2VPU7EQAyFc4s5AjnDpqJZ0aF0VNtQoK32DBQIKYfIEaih4QZbcKJBL4q9bxw7yf4gUViTSeL3jX/iVDnn6i+t+veAtmnyzQBt02Qx2b/1z7q/CaD/vFdRrNhfBWjp1LCv44NCsGJ/MQCO9b4/2bZTUVlhL++PxSFWAUT89eNnsF33rRARFRCuEZFXjzAdEIoAEBRRALguYYokv3IqAdQmRWIAcJoYwqACgBdCyLbTaGTPhWYIRzNJETvhOt09henSZ6PNRlAUl5wSAbQOoxURjVGFRebiQoiLmgjipYzBLgA3UbS5VCSTjslBIoCILwFq88x22PBulCLb+55jPV7bTtIoHHG3i1hMHIcI+J4pqjcizuqi5BQZoKV/gRsBf/oyZ9rDRkESxRrxSZtacf38D5siFWvFZ4edFc9n/JgWx7WMDJnzl4qHAI7mGnH4/gLDkNlB03UPcgAAAABJRU5ErkJggg==","椒盐肉排":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABMklEQVRIie2VrQ7CMBSF+xgIXgC5hKfAYUl4AiRB4VEoHmHJJBKLRGJxszxGySk55VBu95OBo8lJOzK+7/Zu6Zz33v0y7i/w32xR4ZzXfO0ZFATeTq+U606i/uDbE875uJw1Slpb4RW8WbwF8Hq3bZSYcIwIL5/V3uezDwElyGo6MSUmHAN/0FaoAGteY8a94X4W1ibAjKqCoFyHNlymRQRrIOkk0OqxZm/r3TY+TJUAzGsKwu+JJCtQeC2S/XgUwVxjRnoLGEp4TZjOECGdBNfzNWyZb4fK2A5C2SruolEAsL5FKkmjreIuWFxWUB2qKFDJyoCnz4IDDFNg7SInYr9TeFq9KUAFlmSfaYnC0+qzRwVuzInSQbAFbz3sVGRFwZ0PuyZRlWTw98A6vn/yRRuSB8FbKiO+3snnAAAAAElFTkSuQmCC","黑椒牛排":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABOklEQVRIieWVoQ7CMBCG9x48BA6zoDGYWYJBIwGDRC5BoXEYDHY43oCEx0EsR67Zv9xu19KRTSEuTdr1++7ark2IKBkykv8TZGlKiF4FWQXNZ1MXm0kWJeoELvZbuq2WdatFluwrPJ9NG1BfoDIt6QQvVGuJtaQXeKHaoEDDn6dDo0V/SCyrMOEAMFQHxiyJtRdm5hzvxbqOpyGRMg3HyWoJLqMxvdK5g9L5SnR/uCh3R9fHYwzScHlszU0GnCEMYzhaYgm3VZ8USYmVfUPAkxy0yhrAUgm1RMK9/wEEbmmEgEPuhZTw9xJsZd9aIrn+yPSt4HKM54SyD26yBJdq6awqrOzN/wASKSohwF6Ik4UqfLeq9/bkib5lg4DH+JvQlR31sLxENViiGHj0g5MpSSw8WqArGuTJ/DU+4tIXKexPha0AAAAASUVORK5CYII=","中华肉包":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABbElEQVRIiaVWyW3DMBBUOUkJKiEBUoWeqcA98JUe/NTHgD4C3ILYQb4sIc8NhvBKw6V4JCYwIEVxZzS7a9CDiAy9GAdM/eeBJuFIwLB7LdEqqYS7TB/vMn85+Qnfsq1zXGPGPt4DNbGMWIOUfFvnhBxrFnFvYxJjhY7cPg4gQAECJcesa+xHByL7WmNYKAoouSW2BNs67+RwgGFTxhwqkgnUCKaHI353lrKiQA8Bhp7B4BoVBYK/HoVqEOjQPQZ31ufLa+og3FwEdwQXFi40fZaYY0AMwEUiEEX8dReyYlLBcpkSYjxnApFcAQEjtlymZM3AnuZeyesOCiKhgOcc+LoIO1BHmQMo19IT/uBABbIu2vP5j/QEclDsInWQFM+308OkSnxa5KQGRsxREOOssE930WLyzR9hP+ZcoETuj2cl4xoUHfB9kLXqrd0x9ofH5MUbrdWyzjhg8tMbrXQn9zgAuu7knn8VJdQ4fgH3UxKTNwPAnQAAAABJRU5ErkJggg==","苹果":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABNklEQVRIibWVvQ3CMBCFswcTZAYjgahp0oaGEikt9CyAaGgzQGTRU4WKAWAJBqBygQ6dlUOH5Z9LUIqnKJb9vnvnOM4AIBtT2dCFhVKAGgVQKAXP8xFu23US0qvaotNpPrXm+EwlERm3+cLKlJUVVo/mNK4neRCUNDZlBe/dwequllZU/WO2+Y5zUBRAxriIG+MYbw3Nea32UYgXgJOhbqxMWUUBlJDS4XgQQNXjArhcrUzXdw7h5ihsFQfwFOHqEVA3P0l84uYkEQBT8A0mEL2jMYq+JEolApC5Wxk382kQoO16SqL3wQB+oPqY9wLQF+ICpAlE58DXHs0gIfPoOXBThAA+kK/66L+I91MLAW71UUAqRSswj/6ucTI3CgFi5uL7QHs2lhsPvnBckE+ptSLAPxod8AFZ08dwk76HGQAAAABJRU5ErkJggg==","糖果":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABDklEQVRIidWUyw3CMBBEXQIF0EQkLlypLccoh/SwbVACJYRSBu3iNRt/IicxQliaA4idl52JcQDcN+V+AuicgwotAcF0HN4CDoMW5nLGAfOlE9mzF7I094fOV9H8nD9fjsMuSAJg0/50E9FE8lnkt9oKcTZzNnrcH2Ku2dNEYSPW1rgCgJ+ODdTcdtPzNlFstZAQTwkAA+HtdMvauBYd8DBHUoLQRGLOkm0qIAlAO1iDkOmEZ9YgyT3QmHIAZDrR2EqQZFi74CctDdlOJC6/Ve732eGav4dO4/LSreK5TbcSBYhGqltZyCEATFz29lvIYQBs8SYyjasJAFEn9i1sBkCmk+YAZN7C5gBE+n/AC5jiMWMTmw+TAAAAAElFTkSuQmCC","奶酪":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAA5UlEQVRIie3UsQ3DIBAFUEbIAGlcuqTzGm69QZQ1rFSM4Dpb0GYMtwxBcRGYiw6MAROniOTiJGSZ/7gTggEA+2WxE4C/GRFnDGgdBnAXOHaNV6VQNnzsGhiul2ghVAXYjVrC/LzDdPNPj2W+vx5DEskCoIRFaJngqW9teBXgNiyAXrrANYIUSCFFACjhr5WwXWBHu4BPOAW0XAHh2LaQPKDI6Su6SI9Gu7DYNwP0rQfEkDyg5XpkkTEVAd71zIxnLghP3iJT3vUk4RTA4F3XNIS4+S0IL334ksAWduhrCl/WCbDciN7LMH4vzeM4TQAAAABJRU5ErkJggg==","什锦百珍锅":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABQklEQVRIie2VoW7DMBCG/QiDo3kEw9FJe4hFGhwKmoqmsSqoKgouTdlgwvIE44Ut3GNc9Z9y1uVqOw0ImLSTftWWku87x6njiMitGfcvoD/7iLxzhNjxYoGP3Iz5oT9wMD7TOYzt9bPw359vjr5ZBNW2YrgIZDwrEIjAJdXrM9GlpYeXR4YX70VYiRYlBQJudxUHQIEPxz3PEQgQCBC/81F4EKjnxmDb9XDcB0EMjmCM1SF6HxiuywoG1bnU5mNDxecXR+DIqa+DREQ3ApTuekgIrMzCJ4L67YnDF0ldWoYWY6cSK7NgzIXHAr0HNxKU6SoXgU/2wL5FYo/KUIDJ7wi1XSf/yZNVqM5qJZ1LViCSrimjS++achE8KYitohvhOcldgpTk1NeL4dnDTr9ZXVMm4bmjetFx7RNZ7YNzb1YXXAEDVyhg8CP5uQAAAABJRU5ErkJggg==","桂花糕":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAA5UlEQVRIie3UsQ3DIBAFUEbIAGlcuqTzGm69QZQ1rFSM4Dpb0GYMtwxBcRGYiw6MAROniOTiJGSZ/7gTggEA+2WxE4C/GRFnDGgdBnAXOHaNV6VQNnzsGhiul2ghVAXYjVrC/LzDdPNPj2W+vx5DEskCoIRFaJngqW9teBXgNiyAXrrANYIUSCFFACjhr5WwXWBHu4BPOAW0XAHh2LaQPKDI6Su6SI9Gu7DYNwP0rQfEkDyg5XpkkTEVAd71zIxnLghP3iJT3vUk4RTA4F3XNIS4+S0IL334ksAWduhrCl/WCbDciN7LMH4vzeM4TQAAAABJRU5ErkJggg==","蜜饯":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABOUlEQVRIie2VLQ7CQBCFexqCQiABg0AS0mBxJDgcB0CTIJAYPMGhCIfgABU4gsUR1JDX8MgwbAfKn0K8bLPtvG9nZncbiUj0TUV/gPyiRHG1KlofA8QXw8GoJLNV/SoNeWu1nX5BJvNKaooRoNwZxCZ9mEAwt7LmLoCGm15ZkmFN9tPGTSnwjHfLZjFYexeAjxFI4+OidR21Od5DGvQQoM1heFh3U3MNI5DzHiQIoLls23LajdMxZB6CuACuHkE0P+3GaTAysdnA0EJsFncABHH1CGAGEABeBqEsguXhinWJmAEBzIJi058CsNY0hfS8bbLXh2CJtFlijDmX1WS3B1mQo1q1t00f7iK9k/RB2qs6ZzX26XNgIRsF0obaONdJtnfRslm8gVnTl+4i7zaNA/Lic/8P8urrgDP2Ai4SbijtgwAAAABJRU5ErkJggg==","盐烤香鱼":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAABF0lEQVRIia2UMQ6DMAxFOQ534BSZe4JO3AAO0IWpGyyslTqzoG4VZ2DhJq6M+MhNjEhCKllRhfTet03IiCi7UqYoiOvo+WX47f2hV9cdSpIIlnneJbKSCIrHk0H0HcdVwjL85+fJBMsGlvDoDsw2gvzeqanlPqLBZd1SP0xraeAggRFgHgngnFyOI+otMgoYcP41VRUvwBIlnBPzaS8zWAB4LuYt4XyepT8UHMHLut3hPulVgS+88UjvCM7gy/bW+KZXBYDzacND0/8JtAsEeMxoVAEDUVLSD9P6SQiF7wKkx43FRcJYWIJvDldwB0gPAW6p7ILTx3ThjEfCsWTZXfCI7OXacBMBdQQ2PAWYNEFKsLOD1GDUDy3baw4m/oSKAAAAAElFTkSuQmCC","饭团":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAAz0lEQVRIie2UwQ3DIAxFfeyxK/TYWzNKr9mka3QH1sgIHiEdxZVRfmQhAqbQWyx9gXJ4T7YjSETon6FTIKNGNBGJzdAdTESyflax5ZW44LxwTFoeiRvOC8cubCfDBfxDF01w3rpA6b1LEN4hK2hZeBU+v+aYdEyQ1LooCjT3520PRBaOHEmKcAUq+Pq47JJ0VF0CBQOOU+EYH+C45yTFEUFgY+FpN24BJJqcIPd36bcmwZEoGIE93TuoicImALT2uroFkoiGvabSmVNAtRF9AbvFdxWC+ZFnAAAAAElFTkSuQmCC"};
;
// The top document owns the decks. A warmed renderer can never start a second mix.
// Two streaming media elements per audible stem. Web Audio controls the envelope
// without keeping a six-minute PCM buffer in memory.
function makeWalkScore(isCurrent=()=>true){
 const {sqrt,min,max,sin,cos,PI}=Math;
 let ctx=null,out=null,media=null,target=null,unlocked=false,off=false,skip=false,loadCount=0,hidden=false;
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
     ctx=new Context({latencyHint:'playback'});out=ctx.createGain();out.gain.value=.00001;out.connect(ctx.destination);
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
 const areaLoop=(zone,which)=>zone==='EDGE'?(which==='EDGE'?'HARVEST':'EDGE'):
     zone==='STAR'?(which==='STAR'?'LAKE':'STAR'):which;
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
   for(let k of ['Rain','River','Fire'])step(ensureStem(k),k,target[k]*level,dt,gesture);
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
   target=conf;media=registry;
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
 SUPPER:{room:true,title:'学院食堂',subtitle:'炉边的小宴',length:396,sight:'长桌与壁炉',activity:'开饭',spawn:128,at:218,seed:1911,
  ends:[['HALL','dining',880,206,0,-1,0,18,'食堂门前']]},
 BATH:{title:'学院浴场',room:true,subtitle:'月窗下的花汤',length:421,sight:'月泉池畔',activity:'选浴盐',spawn:82,at:222,seed:905,
  ends:[['HALL','baths',432,206,0,-1,0,18,'浴场门前']]},
 COURT:{title:'月桂回廊',subtitle:'城南的灯市',length:1020,sight:'流光灯市',activity:'放天灯',spawn:340,at:502,seed:247,
  ends:[['HALL','cloister',656,716,0,1,0,35,'学院南门'],['INN','south',443,697,0,1,0,51,'南边小径']]},
 ASTRA:{title:'观星长阶',subtitle:'星月与山风',length:1170,sight:'观星台',activity:'望星',spawn:410,at:582,seed:527,
  ends:[['HALL','stars',656,206,0,-1,0,26,'学院正门'],['LAKE','north',976,58,0,-1,0,47,'北岸小径']]}
};
function walkingGates(id){
 const {cos,sin,abs,min,max,PI,atan2,hypot}=Math,cap=t=>min(1,max(0,t)),
   smooth=(a,b,v)=>{const t=cap((v-a)/(b-a));return t*t*(3-2*t)};
 const list=[];
 for(let [key,def] of Object.entries(WALKWAYS)){
  const idx=def.ends.findIndex(e=>e[0]===id);
  if(idx<0)continue;
  const [,road,x,z,dx,dz,y,width,gateName]=def.ends[idx],sign=idx?-1:1,L=def.length,
   next=def.ends[1-idx],angle=atan2(-dx,-dz),heading=atan2(-sign*dx,-sign*dz);
  const forward=(X,Z)=>(X-x)*dx+(Z-z)*dz;
  const local=(X,Z)=>[sign*((Z-z)*dx-(X-x)*dz),(idx?L:0)+sign*forward(X,Z)];
  const point=(u,s,h=0)=>{let d=idx?L-s:s;return[x+dx*d-sign*dz*u,y+h,z+dz*d+sign*dx*u]};
  const flat=(u,s)=>{let [a,b,c]=point(u,s);return[a,c]};
  const along=(s,u=0)=>flat(sign*u,idx?L-s:s);
  const lane=(u,s)=>{
    if(key==='BATH')return s<60?17.6:s<65?17.6+26*(s-60):147.6;
    if(key==='SUPPER')return s<43?17.6:s<78?18+(s-43)*3.74:148;
    const d=min(s,L-s),w=def.ends[s>L*.5?1:0][7];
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
  };
  const level=s=>{
   if(s<=0||s>=L)return 0;
   let rise=0;
   if(key==='PINES')rise=14*smooth(200,493,s)-14*smooth(975,1196,s)+(s>=660&&s<=900?13*sin((s-660)/240*PI)**2:0);
   if(key==='VOW')rise=54*smooth(149,450,s)*smooth(L-147,L-492,s);
   if(key==='ASTRA')rise=92*smooth(72,472,s)*smooth(L-72,L-472,s);
   if(key==='COURT')rise=-28*smooth(15,128,s)*smooth(L-15,L-128,s);
   return rise
  };
  const pass=(u,s)=>{
    if(s>L-(next?0:16)||abs(u)>lane(u,s))return false;
    if(key==='BATH'){
      // The coping, not an invisible plane, defines the path around the pool.
      if(s>175&&s<372&&abs(u)<117&&(abs(u)+abs(s-273.5)<190))return false;
      if(s>381&&abs(u)<12&&s>393)return false;
      for(let a of [99,180,273,365])if((abs(u)-145)**2+(s-a)**2<16**2)return false;
      if(abs(u)>129&&(s<90||s>388))return false;
      if(abs(u)>79&&abs(u)<116&&abs(s-168)<13)return false
    }
    if(key==='SUPPER'){
     if(s>315&&abs(u)>64)return false;
     if(s>333&&abs(u)<85)return false;
     if(s>100&&s<286&&abs(u)>37&&abs(u)<117)return false;
    }
    if(key==='PINES'&&s>410&&s<634&&u< -60)return false;
    if(key==='COURT'&&s>238&&s<L-238&&abs(u)>71)return false;
    return true
  };
  // Clearances inside the *existing* map. The east lake bridge has a
  // bollard on one side, and the tavern path is narrower than its arch.
  // Both room entrances have staggered practice posts. The two rows are
  // mirrored, so the closest post is on the outside of each doorway.
  const apron=def.room?(d,v)=>{
      if(v===(key==='BATH'?-1:1)){
        if(d>74&&d<123)return 17.5;
        if(d>=123&&d<157)return 42
      }else if(d>42&&d<91)return 42;
      return Infinity
    }:road==='fork'?(d,v)=>d<144?19:Infinity:
      road==='west'?(d,v)=>d<104?29:Infinity:
      road==='east'?(d,v)=>d<106?(v>0&&d>23&&d<59?4.1:17):Infinity:
      road==='cloister'?(d,v)=>d<27?29:Infinity:null;
  const g={...def,apron,key,idx,sign,x,z,y,width,L,dx,dz,gateName,road,next,angle,heading,forward,point,along,flat,local,lane,level,pass,smooth};
  list.push(g)
 }
 return list
}
function roadGrid(old,gates){
 const {hypot,abs,sin,cos,max,min}=Math;
 function gateAt(x,z,margin=0){
  let candidate=null,gap=Infinity;
  for(const g of gates){
   const d=g.forward(x,z);
   if(d< -margin||d>g.L+1)continue;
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
   return g.forward(x,z)<0?true:g.pass(u,s)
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
   if(g.key==='BATH'){
      // A single walkable loop links the two galleries and the vestibule.
      const nodes=[[x,z],[a,b],...[ [0,30],[0,82],[0,151],[-67,148],[67,148],
       [-124,142],[124,142],[-123,241],[123,241],[-123,337],[123,337],[-121,382],[121,382],[0,385]
      ].map(v=>g.flat(...v))],len=nodes.map(()=>Infinity),parent=[],todo=new Set(nodes.keys());
      len[0]=0;
      while(todo.size){
        let i=-1;for(let k of todo)if(i<0||len[k]<len[i])i=k;
        if(!Number.isFinite(len[i]))break;
        if(i===1){let out=[];for(let j=i;j>0;j=parent[j])out.unshift(nodes[j]);return out}
        todo.delete(i);let [x1,z1]=nodes[i];
        for(let j of todo){
          let [x2,z2]=nodes[j],d=len[i]+hypot(x1-x2,z1-z2);
          if(d<len[j]&&clear(x1,z1,x2,z2)){len[j]=d;parent[j]=i}
        }
      }
      return []
   }
   let candidates=[g.flat(0,s),g.flat(0,S),[a,b]];
   if(g.key==='SUPPER'){
    if(abs(u)>98&&s>=96&&s<289)candidates.unshift(g.flat(u,91),g.flat(0,91));
    if(abs(U)>98&&S>=96&&S<289)candidates.splice(-1,0,g.flat(0,91),g.flat(U,91));
   }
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
   if(g&&g===dest)return lanePath(g,x,z,a,b);
   if(!g&&!dest)return old.path(x,z,a,b);
   const out=g?old.nearest(...g.along(-39),38):[x,z],inn=dest?old.nearest(...dest.along(-39),38):end;
   if(!out||!inn)return [];
   let start=g?lanePath(g,x,z,...out):[],finish=dest?lanePath(dest,...inn,a,b):[];
   if(g&&!start.length||dest&&!finish.length)return [];
   const middle=old.path(...out,...inn);
   if(!middle.length&&hypot(out[0]-inn[0],out[1]-inn[1])>2)return [];
   return [...start,...middle,...finish]
 }
 return {walk,clear,nearest,stepLevel,path,gateAt,old}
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
 const pines=g.key==='PINES',vow=g.key==='VOW',court=g.key==='COURT',dining=g.key==='SUPPER',astra=g.key==='ASTRA',air=vow||astra;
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
 function table(u,y,s,len=107){
    for(let side of [-1,1])for(let a of [-1,1]){
      const t=s+side*(len*.5-6);
      box(wood,u+a*14,y,t,5,24,5,1.11);
      box(wood,u+a*29,y,t,4,13,4);
    }
    for(let a of [-1,1])box('plank',u+a*29,y+12,s,11,3,len-5,1.31);
    box(wood,u,y+21,s,40,4,len,1.11);
    for(let b=-2;b<=2;b++)box('boards',u+b*7.95,y+25,s,7.91,1.2,len,1.2);
    box('#99312f',u,y+26.28,s,13,.3,len,1.25);
    for(let n=-1;n<=1;n++){
     const z=s+n*len*.318;
     for(let a of [-1,1]){
      cone('#ffeece',u+a*12,y+26.3,z,4.8,6.2,1.3);
      cone('#c37a32',u+a*12,y+27.65,z,3.6,3.1,1.4);
      cone('#f5bd65',u+a*12,y+29,z,3.6,1.1,1.5);
      cone('#f7ead8',u+a*9,y+26.4,z+9,1.96,2.61,5);
      cone('#8d3320',u+a*9,y+31.5,z+9,1.81,1.9,.4);
     }
     if(n)card(n>0?'pumpkin':'basket',at(u,y+26.5,z),16,16,1.1,0+1)
    }
    for(let a of [-1,1]){let z=s+12*a;
     cone('#eacb96',u,y+26.5,z,2,1.65,8,7,1.26);
     cone('#ffbf45',u,y+34.6,z,1.7,0,5.2,6,1.5,11);fire.push(at(u,y+37,z));lights.push([...at(u,y+34,z),52,.55,'#ff8c31'])
    }
 }
 function diner(){
   // A short vestibule conceals the depth of the original academy facade.
   for(let s=0;s<65;s+=13){
    path('boards',-21,21,s,s+13,.24,1.23);
    for(let u of [-21,21])face('wall',u,u,s,0,74,.86,13);
   }
   path('boards',-21,21,65,67,.11,1.12);flat('wood',-21,21,0,67,73.1,.74,0);
   for(let s=67;s<=390;s+=32)for(let u=-164;u<164;u+=32){
     flat('boards',u,u+32,s,s+32,0,1.27);
     if(u>=-36&&u<28&&s<315)flat('#822f33',u,u+32,s,s+32,.18,1.04);if(u===-36||u===-4){const a=u===-36?-33:24;flat(trim,a,a+1.2,s,s+32,.25,1.04)}
   }
   for(let d of [-1,1]){
    for(let u=0;u<166;u+=32){
      if(u>0)face('wall',u*d,(u+32)*d,67,0,124,1.09);
      face('wall',u*d,(u+32)*d,373,0,150,1);
    }
    face('wall',d*20,d*32,67,0,124);
    for(let z=67;z<372;z+=51){
      face('wall',d*164,d*164,z,0,136,1,51);
      box(wood,d*163,0,z,10,124,9,1.2);
      box(wood,d*163,23,z+25,6,4,51);
      box('#f79543',d*161,29,z+25,2,57,32,1.19,11);
      for(let s of [z+12,z+25,z+38])box(wood,d*159,27,s,3,61,2,1.06);
      for(let y of [28,53,85])box(wood,d*159,y,z+25,3.5,3.3,36,1.21);
      for(let side of [-1,1]){
       let p=z+25+side*18;
       box('#752731',d*157,16,p,4,79,7,1.06);box(trim,d*157,44,p,5,3,8)
      }
      lights.push([...at(143*d,54,z+25),100,.71,'#ff9828'])
    }
    for(let z=69;z<376;z+=27){
      quad('plank',at(d*168,112,z),at(0,158,z),at(d*168,112,z+27),at(0,158,z+27),.73);
    }
    for(let z of [78,164,249,336]){
      box(wood,d*137,0,z,10,117,10);
      box('cap',d*137,0,z,17,11,17);
      box(trim,d*137,23,z,11,4,11,1.12);
      beam(wood,[d*165,109,z],[0,155,z],8);
      beam(wood,[d*137,74,z],[d*105,108,z],7);
      box(wood,d*80,104,z,165,9,9,1.13);
      lamp(d*42,82,z,.95,'#ffb951',true);box('#45231b',d*42,94,z,1.6,13,1.6);
    }
    table(79*d,0,191,160);
    for(let k of [0,1]){
      let u=d*(94+k*35);box(wood,u,0,351,34,66,22);
      for(let y of [1,19,38,57]){
       box('plank',u,y,336,36,2,10,1.31);
       for(let j of [-10,0,10])card(pick(['jar','bucket','berry','pumpkin','vase']),at(u+j,y+2,334),13,14,1.04,1);
      }
    }
    box('wall',d*41,0,357,18,107,26);
    banner(d*61,51,340,32,'#84282b');
    box(wood,d*60,0,326,18,29,18);
    cone('#e8b447',d*60,26,326,12,8,12,10,1.06);
    card('flowers',at(d*60,35,326),29,26,1.44);
   }
   box('wall',0,61,357,99,93,36,.96);box('cap',0,55,350,111,11,34,1.2);
   box('#271921',0,0,365,70,65,5);box('wall',0,.1,351,84,8,45);
   for(let i=-4;i<=4;i++)beam('logs',[i*6-7,10,342],[i*6+7,14,353],7);
   lights.push([...at(0,26,339),184,1.2,'#ff7132']);
   for(let j=0;j<6;j++)fire.push(at(-22+j*9,17,341));
   for(let j of [0,1,2,3]){
    beam(trim,[0,106,353],[26*cos(j*PI*.5),93+26*sin(j*PI*.5),353],3);
   }
   banner(0,73,336,37,'#215050');
   for(let j=0;j<10;j++){
     let a=j*T/10;
     let u=55*cos(a),s=213+55*sin(a);
     beam('#d5994d',[u,90,s],[55*cos(a+T/10),90,213+55*sin(a+T/10)],3);
     beam(ink,[0,132,213],[u,90,s],1.29);
     lamp(u,77,s,.48,'#ffcf79',true)
   }
   for(let i=0;i<6;i++)crowd.push([i%2?127:-127,124+floor(i/2)*66,[88,68,111,97,63,42][i],(i%2?2:6)]);
   for(let i=0;i<60;i++)stars.push([rand(-140,140),rand(10,104),rand(76,346),rand(.5,1.4),rand(0,7)])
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
     let w=rand(10,32);card(z,at(u,h(s)-.9,s),w,w,rand(.97,1.38),1);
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
   wheelHouse();arch(93,59);arch(L-82,57);
   for(let i=0;i<265;i++)stars.push([rand(-100,115),rand(4,78),rand(29,L-29),rand(.84,1.56),rand(0,7)])
   for(let j=0;j<44;j++)moons.push([rand(170,219),rand(0,18),rand(692,845),rand(5,22),rand(0,7)]);
   crowd.push([41,311,201,2],[-39,563,68,6],[56,975,88,1])
 }
 function floating(){
   // A causeway high above layered islands. The central platform is octagonal.
   const mid=astra?585:644;
   for(let s=0;s<L;){
     let t=min(L,s+(astra?9:16));
     let w1=g.lane(0,s)+7,w2=g.lane(0,t)+7,n=Math.ceil(max(w1,w2)/28);
     for(let j=-n;j<n;j++){
      let l=j/n,r=(j+1)/n;
      quad(astra?'slab':'cap',at(l*w2,h(t)+.26,t),at(r*w2,h(t)+.26,t),at(l*w1,h(s)+.26,s),at(r*w1,h(s)+.26,s),rand(.92,1.1),3)
     }
     for(let d of [-1,1]){
      const a=w1*d,b=w2*d;
      quad('wall',at(a,h(s)+.3,s),at(b,h(t)+.3,t),at(a,h(s)-28,s),at(b,h(t)-28,t),.81);
      if(astra&&min(t,L-s)>70&&min(s,L-t)<458)path('#b48a45',-22,22,s,s+.9,.49,1.3,11);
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
   }else{
    for(let d of [-1,1])for(let j of [-1,1]){
     let u=d*81,s=mid+64*j;
     cone('wall',u,h(s)-4,s,17,13,17);
     cone(ink,u,h(s)+13,s,13,10,75);cone(trim,u,h(s)+88,s,13,3,25,7,1.31,11);
     run(trim,u,h(s)+79,s,24,3,24)
    }
    for(let q=0;q<2;q++)for(let j=0;j<32;j++){
      let a=j*T/32,b=(j+1)*T/32,R=50+q*8;
      beam('#ebbd63',[cos(a)*R,h(mid)+.77,mid+sin(a)*R],[cos(b)*R,h(mid)+.77,mid+sin(b)*R],1.05,1,11)
    }
    crowd.push([41,center+6,120,1])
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
  // Under the academy's north-west door. All dimensions share the courtyard's scale.
 function thermae(){
  const brass='#c38844',gilt='#fac574',sky='#65edff',wax='#ffc461',sides=[-1,1],depth=273.5;
  const flint='chalk',jade='onyx',blue='nightInlay';
  const brassLine=(a,b,r=1,c=gilt,glow=0)=>beam(c,a,b,r,1,glow);
  function votive(x,y,z,r=1,col=wax){
    const p=at(x,y+4*r,z);
    cone(brass,x,y,z,4*r,6*r,2*r,8,1.07);
    cone('#ffe398',x,y+2*r,z,2.4*r,1.8*r,2.7*r,8,1,11);
    cone('#fff9b8',x,y+4*r,z,1.6*r,0,4.4*r,6,1.04,11);
    shines.push([p,.31*r,col]);lights.push([...p,66*r,.76,col])
  }
  function fluted(x,z,h,r=1){
    const layers=[
      [flint,0,4,13,13,1.04],[jade,4,5,11,10,.92],[brass,9,2,10,10,1.24],[flint,11,9,9.7,7.7,1.11],
      [gilt,20,1.7,8.2,8.2,1.1],[jade,21.7,5,7.8,7.8,1.15],[brass,26.7,1.8,8.4,8.4,1.19],
      [flint,28.5,h-47,7.2,6.55,1.13],[gilt,h-18.5,2,7.2,7.2,1.05],[jade,h-16.5,3.4,7,7.9,1.25],
      [gilt,h-13.1,1.3,8.1,8.1,1.06],[flint,h-11.8,6.8,7.6,11.4,1.13],[brass,h-5,1.55,11.4,11.4,1.16],
      [jade,h-3.45,3.45,12,12,1.04]];
    for(let [k,y,H,b,a,l]of layers)cone(k,x,y,z,b*r,a*r,H,12,l);
    for(let j=0;j<8;j++){
     let a=j*T/8,X=x+cos(a)*7*r,Z=z+sin(a)*7*r;
     beam('#a89e84',[X,30,Z],[x+cos(a)*6.4*r,h-20,z+sin(a)*6.4*r],.74*r,.87)
    }
    shade(x,z,20*r,18*r,.82)
  }
  function urn(x,y,z,r,k='onyx'){
   cone(brass,x,y,z,r*.58,r*.58,r*.24,10);
   cone(k,x,y+r*.24,z,r*.63,r,r,10,1.23);cone(k,x,y+r*1.24,z,r,r*.74,r*.46,10,1.17);
   cone(gilt,x,y+r*1.7,z,r*.76,r*.76,r*.17,10,1.08);
   cone('#192535',x,y+r*1.89,z,r*.65,r*.64,.02,10)
  }
  function pot(x,z,n=1,key='fern1'){
    urn(x,0,z,n*8);
    for(let i=0;i<4;i++)card(i%2?key:'fern0',at(x+rand(-6,6),n*12,z+rand(-6,6)),n*rand(21,33),n*rand(18,34),1.31);
    shade(x,z,16*n,14*n,.64)
  }
  function scallop(X,Y,Z,R,w,hue,D=0,start=0,end=T,n=48,kind=0){
    const point=(a,r,off=0)=>at(X+r*cos(a),Y+r*sin(a),Z+off);
    for(let j=0;j<n;j++){
     let a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n;
     const l=hue===gilt?1.01:.93+.09*cos(a*19);
     quad(hue,point(a,R+w),point(b,R+w),point(a,R),point(b,R),l,kind);
     if(D)quad(hue,point(a,R),point(b,R),point(a,R,D),point(b,R,D),.73,kind);
    }
  }
  function crown(x,y,z,R,offset){
    for(let j=0;j<8;j++){
     let a=j*T/8+offset,pt=(off,r)=>at(x+cos(a+off)*r,y+sin(a+off)*r,z);
     let l=pt(0,j%2?R*.63:R),u=pt(PI*.245,.21*R),v=pt(-PI*.245,.21*R),o=pt(0,0);
     tri(u,l,o,gilt,11);tri(o,l,v,brass)
    }
  }
  // A covered vestibule aligns exactly with the original map's 13th column.
  for(let j=0;j<3;j++){
    let z=20*j;
    flat(j===1?'rosette':'tessera',-20,20,z,z+20,.095,1.11);
    for(let d of sides)face(j===1?'ribbon':jade,d*20,d*20,z,0,74,1.02,20);
    flat(j===1?'rosette':blue,-21,21,z,z+20,74,.72,0)
  }
  for(let d of sides){
    let x=d*19.5;
    for(let y of [2,14,65])beam(brass,[x,y,0],[x,y,61],2.4,1.17);
    for(let s of [4,55]){
     box(jade,x,0,s,3,73,5);
     box(brass,x,14,s,4,2,6,1.21);
     box(gilt,x,62,s,4,2,6,1.17)
    }
    const hot=at(d*16,45,28);lights.push([...hot,45,.23,wax]);
    lamp(d*17,47,28,.393,wax,true)
  }
  // Main floor, separate tiles leave an actual void for the reflecting water.
  for(let j=0;j<14;j++){
    let z=60+26*j;
    for(let i=-7;i<7;i++){
      let x=i*26;
      if(i>=-4&&i<4&&j>=5&&j<12)continue;
      let aisle=i>=-2&&i<2&&j<5;
      const key=j===4||j===12||i===-5||i===4?'ribbon':aisle&&j===2?'rosette':'tessera';
      flat(key,x,x+26,z,z+26,0,(aisle?1.12:.957)*rand(.97,1.03))
    }
  }
  for(let d of sides){
    flat(brass,d*52,d*53,60,164,.17,1.3);
    flat(jade,d*53,d*59,60,164,.12);
    flat(gilt,d*59,d*60,60,164,.17,1.2);
    for(let j=0;j<4;j++)flat('ribbon',d*69,d*60,60+j*26,86+j*26,.14);
  }
  // The high barrel vault has continuous ribs, small brass star inlays and a clerestory.
  const roof=(a,z,r=1)=>at(164*cos(a)*r,119+103*sin(a)*r,z);
  for(let j=0;j<18;j++){
    let a=j*PI/18,b=(j+1)*PI/18;
    for(let n=0;n<12;n++){
      let z=60+n*30;
      quad(j===8||j===9?'rosette':blue,roof(a,z),roof(b,z),roof(a,z+30),roof(b,z+30),1.22);
    }
    for(let z of [60,99,180,273,365,417]){
      line(jade,roof(a,z,.975),roof(b,z,.975),8.1,1.12);
      for(let d of sides)line(gilt,roof(a,z+4.17*d,.958),roof(b,z+4.17*d,.958),1.52,1,11);
    }
    if(j%3===0)line(brass,roof(a,60,.993),roof(a,417,.993),2.7,1.24)
  }
  for(let d of sides){
   // Polychrome long galleries with repeated glazed niches.
   for(let j=0;j<4;j++){
    let z=60+90*j,x=164*d;
    face('poolTile',x,x,z,0,124,1.04,90);
    const panel=(k,start,end,off,y,H,v=1,kind=0)=>face(k,x-off*d,x-off*d,start,y,H,v,end-start,kind);
    panel(jade,z,z+90,.35,0,21,1.07);panel('ribbon',z,z+90,.7,17,6,1.1);
    panel('seaMarble',z+8,z+82,1.1,32,73,.89);
    panel('rosette',z+12,z+78,1.7,35,66,1.45);
    for(let y of [3,27,110,118])box(y===27||y===110?brass:jade,d*162,y,z+45,5,3.3,90,1.2);
    for(let a of [-1,1]){
     let s=z+45+a*34;
     box(flint,d*159,13,s,6,101,6);
     box(brass,d*159,30,s,7,3,7,1.37);
     box(brass,d*159,103,s,7,3,7,1.28);
     if(j===0||j===3){box(jade,d*151,0,s,18,17,20);votive(150*d,17,s,.96)}
    }
    if(j===3||j===0)pot(d*151,z+48,1.05,j===3?'flowers':'fern1')
   }
   for(let z of [99,180,273,365]){
     fluted(145*d,z,122);
     beam(jade,[d*145,121,z-46],[d*145,121,z+47],9,1.12);
     beam(brass,[d*140.1,120,z-46],[d*140.1,120,z+47],1.8,1.25);
     const x=130*d;beam(brass,[x,70,z],[x,178,z],.8,1.2);
     lamp(x,68,z,.86,'#ffb05f',true);
     // Hanging herbs, lilac flower sprays and the small candles below.
     for(let j=0;j<17;j++){
       const U=d*rand(125,161),Z=z+rand(-20,20),H=rand(13,42);
       card(j%3===0?'fern1':'fern0',at(U,124-H,Z),rand(21,39),H,1.08);
       if(j%2===0){
         for(let n=0;n<4;n++)card(n%2?'#bc87cb':'#d8aae8',at(U+sin(n*2+j),125-H-3*n,Z+cos(j)),rand(1.9,5),4.6,1,1)
       }
     }
   }
   // The return portal is visible from every point along the far gallery.
   for(let j=0;j<4;j++){
    let x=d*(20+36*j);face(j===1?'rosette':'seaMarble',x,x+36*d,60,0,81,1);
    face(jade,x,x+36*d,60,81,81,1.17);
    face('ribbon',x,x+36*d,60.35,9,9)
   }
   face(blue,0,d*164,60,127,99);
   face('woven',58*d,96*d,62,44,81,1.19);
   box(brass,77*d,125,63,42,2,2);
   box(jade,d*24,0,64,7,80,9,1.24);
   box(gilt,d*21,0,69,1.7,71,1.8);
   pot(d*38,74,1.17,'whitebell');
   face(flint,0,20*d,60,72,55);
   lamp(31*d,44,77,.68,wax,true);brassLine([31*d,58,77],[31*d,114,77],1);
   if(d===1)for(let y of [73,88,101])box(y===88?jade:brass,0,y,64,48,4,7,1.03)
  }
  crown(0,89,69,12,0);
  // Moon window. The curved opening, trim and brass shutter form concentric rings.
  const Y=103,Z=416;
  face(blue,-165,165,419,0,225,1.1);
  for(let j=0;j<64;j++){
    let a=j*T/64,b=(j+1)*T/64,w=(t,r)=>at(cos(t)*r,Y+sin(t)*r,Z);
    tri(at(0,Y,Z),w(a,81),w(b,81),'#5899bf',19);
  }
  scallop(0,Y,412,80,2.8,gilt,5,0,T,64,11);
  scallop(0,Y,407,82.8,6.7,jade,6,0,T,64);
  scallop(0,Y,405.5,89.5,1.9,gilt,3,0,T,64);
  scallop(0,Y,404,91.4,9.1,flint,5,0,T,64);
  scallop(0,Y,402.5,100.5,1.6,brass,7,0,T,64,11);
  for(let j=0;j<40;j++){
    let a=j*T/40,x=cos(a)*95.6,y=Y+sin(a)*95.6;
    crown(x,y,402.6,j%5?3.4:6.6,a)
  }
  for(let d of sides){
    for(let i=0;i<2;i++){
      let x=d*(102+31*i);
      face('seaMarble',x,x+31*d,413,0,129,1.09);
      face('woven',x+d*6,x+d*25,411,51,70,1.02);
      face('rosette',x,x+31*d,412,9,31,1.2)
    }
    fluted(d*99,413,142,1.03);
    for(let j=0;j<6;j++){
     let x=d*(97+j*10);
     box(jade,x,0,412,10,16,12);
     if(j%2===0)votive(x,16,412,.91);
    }
    pot(d*102,398,1.45,'fern1');
    // Two tall spray spouts sit on the far corners, leaving a clear sightline across the water.
    let X=83*d;
    box('ribbon',X,0,376,28,16,16,1.14);
    box(flint,X,16,376,31,3,19,1.23);
    box(jade,X,19,376,23,26,15,1.24);
    box(gilt,X,44,376,26,2.4,16,1.18);
    urn(X,46.4,376,7.1,'seaMarble');
    card('flowers',at(X,56,376),28,36,1.27);
    box(brass,X,26.4,368,17,6,20,1.25);
    box('#23364b',X,30,367,14,3,18);
    // The streams widen at the brass lip, then gather into falling strands.
    for(let i=0;i<13;i++){
      let jet=(r,t)=>at(X+r*(4.38+1.68*(1-t)**3),32-35.1*t*t,358.4-16.3*t);
      quad('#81dce6',jet(-1,i/13),jet(1,i/13),jet(-1,(i+1)/13),jet(1,(i+1)/13),1,17)
    }
    lights.push([...at(X,9,342),90,.92,'#59dfea']);
    // Low, shallow niches hold linked clay lamps.
    for(let j=0;j<7;j++){
      let s=194+j*28;
      box(jade,108.5*d,-4,s,9,9,27.94,1.26);
      box(flint,108.5*d,4.9,s,10,2.9,27.94,1.23);
      box(gilt,103.25*d,6.7,s,.65,.7,27.98,1.24);
      if(j%2===1)votive(108*d,7.8,s,.82)
    }
    for(let z of [186,367]){
      for(let j=0;j<8;j++){
       let x=-91+j*26;
       if(d===1){
        box(jade,x,-6,z,26,8,8,1.3);
        box(flint,x,2,z,26,3.45,8.4,1.19);
        box(brass,x,5.39,z,26,.34,1.1,1.24)
       }
      }
    }
    // The twin fire bowls reference the two original map braziers.
    let x=98*d,z=170;
    shade(x,z,18,15,.83);
    cone('onyx',x,0,z,13,10,10,12,1.08);cone(gilt,x,10,z,11,11,2.1,12,1.12);
    cone('ribbon',x,12.1,z,8,6,12.9,10,1.21);
    cone(brass,x,25,z,6,14,6,12,1.15);cone(gilt,x,31,z,14,14,1.3,12,1,11);
    cone('#ff751c',x,32.4,z,11,9,2.2,12,1.24,11);
    fire.push(at(x,34.6,z));lights.push([...at(x,40,z),126,1.43,'#ff8e2b']);
    shines.push([at(x,44,z),1.02,'#ff8535']);
    // Small taper lights throw elongated reflections into the pool.
    for(let j=0;j<3;j++){
     const u=d*(49+j*18);
     votive(u,5.5,367,.92); if(j===2)votive(u,5.5,186,.73);
    }
    for(let j=0;j<3;j++){
      const x=d*(104+14*j),z=217+j*29,H=103-15*j;
      brassLine([x,H,z],[x,198,z],.85);
      lamp(x,H-12,z,.58+j*.13,'#ffb25c',true)
    }
  }
  // A sunken floor is never drawn under the dry mosaics.
  flat('poolTile',-104,104,190,363,-3,1.21,7);
  flat('chalk',-104,104,363,372,0,.92);
  for(let j=0;j<8;j++){
    const x=j*26-104;
    face('ribbon',x,x+26,190.27,-3,6,1.2)
  }
  // Suspended celestial dial. The moon, mountains and constellations are procedural.
  const y=158,z=265;
  for(let i=0;i<30;i++){
   let a=i*T/30,b=(i+1)*T/30,L=(a,r,h)=>[r*cos(a),h,z+r*sin(a)];
   brassLine(L(a,80,y),L(b,80,y),2.1,gilt,11);
   brassLine(L(a,74,y+4),L(b,74,y+4),2.3,brass);
   if(i%3===0){
    let p=L(a,80,y),H=13+12*abs(cos(a*2));
    brassLine(p,L(a,80,y-H),.61);
    let [x,_,s]=p;
    cone('#efbc63',x,y-H-5,s,1.2,3.1,5,6,1.13,11);
    cone('#ffeb9f',x,y-H,s,3.1,0,5,6,1.15,11);
    shines.push([at(x,y-H,s),.47,'#ffc46b']);
    if(i%6===0)brassLine(p,L(a,80,209),.74)
   }
  }
  m.vapor=Array.from({length:77},(_,k)=>[rand(-98,98),rand(200,352),rand(0,8),rand(10,32),rand(.63,1.32)]);
  m.pollen=Array.from({length:106},(_,k)=>[rand(-97,97),rand(195,355),rand(0,T),rand(.46,1.21),rand(.31,1.33)]);
  m.bench=depth;
 }

 if(g.key==='BATH')thermae();else if(dining)diner();else if(pines)valley();else if(air)floating();else arcade();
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
 if(g.key==='ASTRA'){
   // Armillary sphere on a granite plinth.
   const x=-25,z=g.at+56,y=P(z);
   cone('wall',x,y,z,19,12,25,12);cone('#a86e38',x,y+25,z,18,22,5,12);
   for(let i=0;i<3;i++){
     let n=i+1,r=24+4*i,shift=t*(.18+.04*i)+i*2;
     const q=a=>[x+r*(cos(a)*cos(shift)+sin(a)*sin(shift)*.34),y+62+r*sin(a)*.93,z+r*(cos(a)*sin(shift)-.34*sin(a)*cos(shift))];
     for(let j=0;j<26;j++)beam(i===1?'#acfdf7':'#ffc86d',q(j*T/26),q((j+1)*T/26),1.33,1,11);
     const p=at(...q(t*.64+i));
     halo(p,5,5,'#fffcaf',1);halo(p,12,12,'#6fffe8',.71)
   }
   halo(at(x,y+62,z),18,18,'#ffe695',.96);halo(at(x,y+62,z),8,8,'#fff6ce',1.12)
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
function foldedNote(m,p,t,f,ink='#ab4940',yaw=.21){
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
 const core=w(0,4.8,0);
 halo(core,17*f,14*f,'#ffa348',.51);
 for(let j=0;j<7;j++){
   let a=(t*.26+j*.143)%1;
   halo(w(3.8*sin(j*6.7+t*.62),5+a*13,1.3*cos(j)),f*(.87+a),1.16*f,'#ffdd8a',.89*sin(a*3.14159))
 }
}
function springWater(m,time,pose,state,reduced){
 const {halo,at,tri,beam,quad}=m,{sin,cos,PI,min,max,abs,sqrt,hypot}=Math,T=PI*2;
 const t=reduced?16.4:time,[kind,age,boat]=state;
 const hue=['#8cfcf5','#ffa8bc','#8efddd','#ffe97e','#c3a0ff','#ffe797'][kind];
 for(const [x,z,life,size,r] of m.vapor){
    let f=(life+t*.148*r)%1;
    let p=at(x+sin(life*4+t*.36)*7,1+f*29*r,z+5*cos(t*.4+life));
    let s=size*(.9+f*.77);
    halo(p,s,s*(.73+f*.76),kind?hue:'#c3fdff',sin(f*PI)*.072*r)
 }
 for(let j=0;j<m.pollen.length;j++){
    const [x,z,a,w,r]=m.pollen[j],u=x+4*sin(a+t*.178*r),s=z+4*cos(a+t*.113*r);
    const r0=hypot(u,s-243);
    if(kind&&r0<age*65&&j<90){
      let y=-2.31+.26*sin(r*t*1.1+a),phase=a+sin(r*t*.19)*.32;
      const pt=(a,d,h=0)=>at(u+w*d*cos(a),y+h,s+w*d*sin(a));
      if(kind===5||kind===1){
        for(let k=0;k<(kind===5?6:3);k++){
          let b=phase+T*k/(kind===5?6:3);
          tri(at(u,y,s),pt(b-.47,1.97,.34),pt(b+.44,1.96,.4),kind===5?'#fffbdb':hue,11)
        }
        tri(pt(0,.73,.33),pt(2,.7,.32),pt(4,.73,.35),'#ffb93a',11)
      }else{
        let b=phase,d=kind===2?4.67:2.1;
        tri(pt(b,d,.27),pt(b+1.45,.88),pt(b+3.07,1.5,.09),hue,11);
        tri(pt(b,d,.27),pt(b-1.48,.89),pt(b+3.07,1.5,.09),kind===2?'#54b389':'#fff9c9',11)
      }
      if(j%5===0)halo(at(u,y+1.85,s),3.3,2.37,hue,.59)
    }
    let v=(a*3.89+t*r*.061)%1;
    const p=at(u+6*cos(a+t*.32),12+(kind?99:71)*v,s);
    halo(p,1.68*w,1.93*w,hue,.78*sin(v*PI));
    if(kind&&age<3.1&&!reduced){
      let k=age-a*.088;
      if(k>0&&k<2.55){
       const b=2.44*j,G=10+18*w,span=k*G;
       let pos=at(span*cos(b),-1.8+sin(k*PI/2.55)*(18+24*r),243+span*sin(b));
       halo(pos,2.76,3.14,hue,1.01);halo(pos,7.13,6.67,hue,.27)
      }
    }
 }
 for(let side of [-1,1]){
    for(let i=0;i<28;i++){
      const a=i*2.337+t*.24,r=.35+(i*47%31)/24;
      const q=((t*.8+i*.173)%1);
      halo(at(83*side+cos(a)*8*r,1+10*q*(1-q)*r,342+4*sin(a)*r),3,2.1,'#b3ffff',.79*sin(PI*q))
    }
    for(let j=0;j<11;j++){
      let a=j*T/11+t*.37,h=6+3.8*sin(t*3+j)+3.6*cos(j*6.7+t*4.3);
      let p=at(98*side+cos(a)*6,37+abs(h)*.58,170+sin(a)*6);
      halo(p,5,h+14,'#ff842a',.87);halo(p,3,8,'#ffee75',.85)
    }
 }
 if(boat>=0){
    const f=max(0,min(1,boat/12)),q=f*f*(3-2*f);
    const x=-9+26*q+6*sin(PI*q),z=207+140*q;
    foldedNote(m,at(x,-2.3,z),t,1.15,hue,.11+q*1.13)
 }
}

;
// 原作的事件位置，坐标按当前三维场景的路牌、门、桥和角色对齐。
// [标识，地点，触发中心 x/z，范围，导航终点 x/z，面向，目的地，方式，行路说明]
function localRoads(id){
 const paths={
  // Map002 EV017 → 公共事件 121，马车落在 Map045 南端。
  HALL:[
    ['academy','东南马车站',1024,626,85,1051,681,.44,['FARM'],'车','学院马车'],
    ['baths','浴场门前',432,207,49,432,243,0,['BATH'],'步','去月泉池畔选浴盐'],
    ['dining','食堂门前',880,207,49,880,243,0,['SUPPER'],'步','跟伙伴一起吃饭'],
    ['stars','学院正门',656,204,53,656,242,0,['LAKE'],'步','走观星长阶'],
    ['cloister','学院南门',656,711,48,656,687,Math.PI,['INN'],'步','穿过月桂回廊']
  ],
  // Map045 EV019 与 EV004–006 → 050 → 049 → 052 → 059 → 097。
  FARM:[
    ['estate','庄园马车站',496,510,77,541,566,.68,['INN','HALL'],'车','庄园马车'],
    ['pasture','南牧场出口',560,788,58,560,758,Math.PI,['INN'],'步','经磐林间道']
  ],
  // Map097 EV005、EV006、EV001、EV002。场景的东路缩短到林间小径。
  INN:[
    ['tavern','门廊东侧马车站',652,316,74,697,365,.742,['FARM','HALL'],'车','酒馆马车'],
    ['kook','林东路口',741,257,69,715,313,-.435,['EDGE'],'车','搭库克的车'],
    ['south','南边小径',443,700,65,443,648,3.13,['HALL'],'步','沿月桂回廊回学院'],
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
    ['north','北岸小径',976,39,83,976,86,0,['HALL'],'步','沿观星长阶回学院']
  ]
 };
 return paths[id].map(([key,title,x,z,r,ax,az,angle,to,type,via])=>({key,title,x,z,r,ax,az,angle,to,type,via}));
}
// 不开放的中途地图只在过场中标明。到达后朝向场景内部，先让开车站和门槛。
function roadLanding(id,from,key){
 const points={
  HALL:[656,685,0,.027,'学院南门'],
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
   opening=false;expanded=true;modal.hidden=false;find('leave').focus({preventScroll:true});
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
   const qs=new URLSearchParams({from:venue,music:on?'1':'0',sky:wet?'1':'0',time:inn?String(q.has('time')?Math.min(2,Number(q.get('time'))||0):1):String(lightStage)});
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
   u.hash=qs.toString();
   curtain.firstElementChild.textContent=(entry?.via.startsWith('经')?entry.via+'　·　':'')+'前往'+next.name;curtain.hidden=false;requestAnimationFrame(()=>curtain.classList.add('go'));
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
    curtain.firstElementChild.textContent=station.name;curtain.hidden=false;curtain.classList.add('go');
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
     e.preventDefault();let tabs=[find('leave'),find('evening'),...root.querySelectorAll('#routeList button:not(:disabled)')],i=tabs.indexOf(root.activeElement);
     tabs[(i+(e.shiftKey||e.code==='ArrowLeft'||e.code==='ArrowUp'?-1:1)+tabs.length)%tabs.length].focus()
    }
  }else if(loaded&&e.code==='KeyG'&&!hidden()&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){
    e.preventDefault();e.stopImmediatePropagation();show()
  }
 }
 const routes=localRoads(venue);
  // A courtyard contains two rooms; the four walks below are connections.
 const mapStops=find('routeList'),campus=find('academyPlaces'),rooms=find('insidePlaces'),lands=find('furtherPlaces'),lanes=find('alltrails');
 const legends={
   HALL:'训练场',FARM:'欧卡涅的庄园',INN:'林间酒馆',EDGE:'边境村落',LAKE:'木莲湖',
   BATH:'浴场',SUPPER:'食堂'
 };
 const details={HALL:'广场 · 全员名册',FARM:'石阶与牧场',INN:'炉火与热茶',EDGE:'村巷与集市',LAKE:'莲灯 · 画烟花',SUPPER:'炉边点餐',BATH:'浴盐 · 纸舟'};
 const connections={
   PINES:'庄园 ↔ 酒馆',VOW:'村落 ↔ 木莲湖',
   COURT:'训练场 ↔ 酒馆',ASTRA:'训练场 ↔ 木莲湖'
 };
 function viewTile(key,title,caption,src,kind){
   const b=document.createElement('button');b.type='button';b.className='wayTile '+kind;
   b.setAttribute('aria-label','前往'+title+'，'+caption);
   b.innerHTML='<span class="vista"><img alt="" draggable="false"></span><span class="placeLabel"><strong>'+title+'</strong><small>'+caption+'</small></span><em></em>';
   b.querySelector('img').src=src;return b
 }
 for(const key of ['HALL','FARM','INN','EDGE','LAKE']){
    let t=stops[key],here=key===venue,b=viewTile(key,legends[key],details[key],t.picture,'station');
    b.dataset.stop=key;if(key==='HALL')b.querySelector('strong').textContent='训练广场';
    b.onclick=()=>{if(here){close();if(street.active)street.jump(0,true);else street.enter(0)}else travel(key)};
    (key==='HALL'?campus:lands).append(b)
 }
 for(const key of ['BATH','SUPPER','COURT','PINES','VOW','ASTRA']){
   const g=WALKWAYS[key],b=viewTile(key,legends[key]||g.title,g.room?details[key]:connections[key],THUMBS[key],g.room?'annex':'trailTile');
   b.dataset.lane=key;b.onclick=()=>{
    if(leaving)return;
    if(g.ends.some(e=>e[0]===venue)){
      close();const start=()=>street.launchWay(key);
      if(street.active)start();else street.enter(0,start);
    }else travel(g.ends[0][0],false,null,key)
   };
   (g.room?rooms:lanes).append(b)
 }
 find('mapHead').insertBefore(find('evening'),find('leave'));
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
 const street=makeStroll(venue,{names:stops,leave,skyLetter:v=>{expanded=true;travel('LAKE',false,null,'skyink',v)},bathe:()=>{expanded=true;travel('HALL',false,null,'BATH')},travel:k=>{expanded=true;travel(k)},readMail:s=>travel('LAKE',false,null,'mail',s),finale:()=>travel('LAKE',false,null,'finale'),openLane:(key,who)=>key==='BATH'&&who&&venue!=='HALL'?travel('HALL',false,null,key,who):root.querySelector('[data-lane="'+key+'"]')?.click(),name:station.name,find,onward,sync:syncMap,map:()=>show(),busy:()=>expanded||opening||leaving},streetPack());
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
     if(loc.lane==='BATH'){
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
     const state={zone,enabled:on,master,music,Rain,Fire,River};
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
 const size=Math.min(g.getParameter(g.MAX_TEXTURE_SIZE),2048),clock=new Float32Array(4),sun=new Float32Array(4),skycolor=new Float32Array(3),spot=new Float32Array(64),lit=new Float32Array(48),rd=new Float32Array(4);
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
   const u={p};for(let n of 'roadGate roadState skyShift album cabin festival greeting screen book sky shade reflection viewMap irradiance rot eye lens light pass origin weather moon which fire[0] glow[0]'.split(' '))u[n.split('[')[0]]=g.getUniformLocation(p,n);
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
 const trail=mesh(),people=mesh(),glints=mesh(),steps=mesh();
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
  F=surface(4,w,h);R=surface(3,Math.ceil(w*.56),Math.ceil(h*.56));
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
  const d0=gate?gate.forward(cam.x,cam.z):-900,bath=gate?.key==='BATH',inside=gate?.room&&d0>23;
  const roadGate=gate?[gate.x,gate.z,gate.dx,gate.dz]:[0,0,0,0];
  const roadState=gate?[gate.width,1+['PINES','VOW','SUPPER','COURT','ASTRA','BATH'].indexOf(gate.key),d0,gate.y]:[0,0,-300,0];
  if(gate!==lastRoad){lastRoad=gate;send(trail,art?.land||[],g.STATIC_DRAW)}
  if(walk){
   send(people,walk.active);send(steps,walk.marks);send(glints,walk.fx);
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
  const fade=gate?gate.smooth(0,212,d0):0;
  let t=ambientTime,d=evening,n=nightfall,a=1-d-n,r=rain*(inside?0:1);
  if(gate?.room){
    const f=gate.smooth(-3,62,d0);n+=((bath?.84:.73)-n)*f;d+=((bath?.16:.27)-d)*f;a=1-n-d
  }
  if(gate&&(gate.key==='PINES'||gate.key==='COURT')){
    // Both sides see the same sky as they walk toward the tavern, even at noon.
    const station=gate.local(cam.x,cam.z)[1],f=gate.smooth(gate.L*.42,gate.L*.92,station);
    const base=wood?j.time:null,day=wood?+(base===0):a,even=wood?+(base===1):d;
    a=day*(1-f);d=even*(1-f);n=1-a-d
  }
  const shift=gate?gate.heading*fade:0;
  const baseAngle=[.42,-.49,-.49,.55,-.65][number],trailAngle=gate?({PINES:-.86,VOW:-.91,SUPPER:.42,COURT:.49,ASTRA:-.44,BATH:0})[gate.key]:baseAngle;
  const delta=trailAngle+(gate?.heading||0)-baseAngle;
  const angle=baseAngle+Math.atan2(Math.sin(delta),Math.cos(delta))*fade,alt=.29*n+.185*d+.688*a;
  sun.set([-Math.sin(angle)*Math.cos(alt),Math.sin(alt),-Math.cos(angle)*Math.cos(alt),shift-angle]);
  clock.set([t,r,d,n]);skycolor.set([a*.64+d*.872+n*.081,a*.77+d*.588+n*.198,a*.86+d*.481+n*.279]);
  for(let i=0;i<3;i++)skycolor[i]=skycolor[i]*(1-r*.37)+[.55,.615,.694][i]*r*.37*(1-.55*n);
  const shelter=wood&&loft.on;
  if(shelter&&!room)room=mesh(loft.mesh());
  const cabin=shelter?[1,loft.slide,loft.glow,+loft.lit]:bath?[0,...j.spring]:[0,0,0,0];
  lightRig(cam,n,d);send(act,dynamic);send(sparks,halo);if(!wood)send(stamp,marks);
  function set(p,i){
   g.useProgram(p.p);g.uniform4fv(p.roadGate,roadGate);g.uniform4fv(p.roadState,roadState);g.uniform1f(p.skyShift,shift);g.uniform1i(p.album,0);g.uniform4fv(p.cabin,cabin);g.uniform1i(p.pass,i);g.uniform1f(p.festival,j?.showtime??(lake?lakeWorld.event:100));g.uniform1i(p.greeting,lake&&lakeWorld.greeting||j?.curtain?1:0);g.uniform4fv(p.light,clock);g.uniform4fv(p.lens,lens);g.uniform4fv(p.rot,rot);
   g.uniform4fv(p.moon,sun);g.uniform4fv(p.eye,eye);g.uniform3fv(p.weather,skycolor);g.uniform4fv(p.screen,rd)
  }
  function render(o,i){
    bind(o.i,null);
    g.bindFramebuffer(g.FRAMEBUFFER,o.f);g.viewport(0,0,o.x,o.y);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    g.disable(g.DEPTH_TEST);set(skyProg,i);fullScreen();
    g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);set(main,i);
    g.uniform4fv(main.fire,spot);g.uniform3fv(main.glow,lit);
    const baseVisible=!gate||d0<(inside?(bath?196:104):345);
    if(baseVisible){drawObj(shelter?room:land);drawObj(act)}
    const second=on=>{
      bind(0,on?hiking:maps[0]);g.uniform1i(main.album,on?1:0);
      g.uniform4fv(main.fire,on?summerLight:spot);g.uniform3fv(main.glow,on?summerColor:lit)
    };
    if(walk){
     second(true);drawObj(trail);drawObj(people);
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
  if(bath&&d0>-23||!shelter&&!inside&&(r>.001||((lake||number===1)&&d0<342)||gate?.key==='PINES'))render(R,1);
  render(F,0);g.viewport(0,0,w,h);g.disable(g.DEPTH_TEST);set(post,0);fullScreen()
 }
 return{draw,resize,refresh(){bind(0,maps[0]);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,atlas);g.generateMipmap(g.TEXTURE_2D)},alive:()=>!g.isContextLost(),error:()=>g.getError()}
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
 let area=0,depthIn=0,portalX=0,portalZ=0,gateDX=0,gateDZ=0,clearance=0,facet=false,lunar=false,springColor=0;
 const saltPalette=[[23,178,192],[253,107,97],[91,198,137],[255,189,67],[164,114,244],[248,219,111]];
 // Software devices use the same round window, salt colours and portal opening.
 // Cache the little painted sky once. Reflection and parallax use world coordinates.
 let moonWindow=null;
 function makeLunette(){
   const buf=new Uint8ClampedArray(256*256*4);
   for(let j=0;j<256;j++)for(let i=0;i<256;i++){
     const x=(i-128)/128,y=(j-128)/128,d=hypot(x,y-.123),u=y+.132*sin(2.9*x+.65)+.076*sin(6.61*x-.131);
     const mist=exp(-abs(u+.21)*5.7),l=exp(-d*2.7),a=exp(-abs(d-.54)*170)+exp(-abs(d-.503)*170);
     const seed=abs(sin(i*843.118+j*15.12));
     const h=max(0,min(1,.595-y*.697)),s=seed>.999956?156:0;
     let R=14+135*h+7*mist+79*l+56*a+s,G=35+104*h+89*mist+134*l+69*a+s,B=87+90*h+67*mist+155*l+55*a+s;
     if(d<.33){R=252-12*seed;G=231-8*seed;B=183+26*seed}
     for(let n=0;n<3;n++){
       let rim=-.474-.139*n+.275*abs(x)+.136*sin(x*4+71*n)+.062*sin(x*10+34*n)+.034*sin(x*51+14*n)+.022*seed;
       if(y<rim){R=64-22*n;G=122-34*n;B=147-35*n}
     }
     let o=4*(i+256*j);buf[o]=R;buf[o+1]=G;buf[o+2]=B
   }
   return buf
 }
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
     color[k]=ar+horizon[i]*fac+hit*(243-nt*26);
     color[k+1]=ag+horizon[i+1]*fac+hit*229;
     color[k+2]=ab+horizon[i+2]*fac+hit*(161+nt*78);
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
  const area=u*s-r*v;if(abs(area)<.009)return;
  const du=s/area,dv=-v/area,dy=-r/area,dz=u/area;
  const f=near[a+2],df=near[b+2]-f,dg=near[c+2]-f;
  let tx=near[a+3],ty=near[a+4],dx=near[b+3]-tx,jx=near[c+3]-tx,dy1=near[b+4]-ty,jy=near[c+4]-ty;
  const opening=extension&&lunar&&vb===19,jet=extension&&lunar&&vb===17;
  const portal=facet,room=area===3||area===6;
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
      if(portal||opening){
        const hd=(x+.5-W*.5)/focus,up=(H*.5-y-.5)/focus,v=d*(yc-up*ys);
        const wx=cx+d*xc*hd-xs*v,wz=cz-d*xs*hd-xc*v,wy=cy+d*(ys+yc*up),py=back?2*base-wy:wy;
        if(portal){
          const dx=wx-portalX,dz=wz-portalZ,dp=dx*gateDX+dz*gateDZ;
          if(!extension){
            const inside=room||area===5&&id==='HALL';
            const gap=abs(dz*gateDX-dx*gateDZ),w=inside?(room?19.9:31):clearance+7+max(dp,0)*.74;
            if((area===6&&dp>59.94)||(dp>=-.03&&(gap<w&&(!inside||py<73||dp>64)||dp>22&&depthIn>23&&(!inside||dp>63))))continue;
          }else{
            if(dp<-.3&&depthIn<57)continue;
            if(room&&depthIn<-.1){
              let t=-depthIn/max(.01,cz-wz);
              if(abs(cx+t*(wx-cx)-portalX)>20.2||cy+t*(py-cy)>72.3)continue
            }
          }
        }
        if(opening){
          let a=min(255,max(0,floor(128+(wx-432)*1.58))),b=min(255,max(0,floor(128+(py-103)*1.58)));
          let start=4*(a+256*b);
          color[k]=moonWindow[start];color[k+1]=moonWindow[start+1];color[k+2]=moonWindow[start+2];depth[o]=z;continue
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
      if(jet){
        let glimmer=19*sin(y*.22-x*.35-fx*4.5);
        R=134+glimmer;G=215+glimmer;B=242+glimmer
      }
      if(!back&&(water||rain>.1&&horizontal&&!room)){
        let p=floor(3.2*sin(y*.45+fx*1.6+sin(x*.08+fx))+.74*sin(x*.15+y*.76+fx*.5));
        let u=4*(max(0,min(H-1,y+p))*W+x),wet=water?.72:rain*.22;
        R=R*(1-wet)+mirror[u]*wet;G=G*(1-wet)+mirror[u+1]*wet;B=B*(1-wet)+mirror[u+2]*wet
      }
      if(water&&lunar){
         let shade=.365+.072*sin(x*.102+y*.243+fx*1.06)+.055*sin(x*.21-y*.26-fx*1.23);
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
          if(!extension&&plane>=0&&(abs((oz-portalZ)*gateDX-(ox-portalX)*gateDZ)<gate.width+7+plane*.74||plane>22&&depthIn>23&&!gate.room||plane>59&&gate.room))continue;
          if(extension&&plane<0&&depthIn<57)continue
       }else{
         const p1=(mesh[i+12]-portalX)*gateDX+(mesh[i+14]-portalZ)*gateDZ,p2=(mesh[i+24]-portalX)*gateDX+(mesh[i+26]-portalZ)*gateDZ;
         if(extension){
           if(max(plane,p1,p2)<-.3&&depthIn<57)continue;
           facet=depthIn<-.1&&gate.room||min(plane,p1,p2)<-.3&&depthIn<57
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
  at=cam;tw=e;nt=n;fx=t;cx=cam.x;cy=cam.y;cz=cam.z;xs=sin(cam.yaw);xc=cos(cam.yaw);ys=sin(cam.pitch);yc=cos(cam.pitch);
  area=gate?1+['PINES','VOW','SUPPER','COURT','ASTRA','BATH'].indexOf(gate.key):0;
  depthIn=gate?gate.forward(cx,cz):0;lunar=area===6;
  if(gate){portalX=gate.x;portalZ=gate.z;gateDX=gate.dx;gateDZ=gate.dz;clearance=gate.width}
  if(lunar){if(!moonWindow)moonWindow=makeLunette();springColor=saltPalette[j.spring[0]]||saltPalette[0]}
  focus=H/(2*Math.tan(cam.fov*.5));base=lunar?-3:area===1?gate.y-12:lake?-10:0;
  silver=wood?.37:.1+.23*e+.69*n;
  red=wood?.84:1.033-n*.667;green=wood?.86:1-.5*n-.206*e;blue=wood?.89:.953-.219*n-.309*e;
  if(rain>.2){red*=.83;green*=.94}
  if(area===3&&depthIn>20){red=1.04;green=.876;blue=.718}
  if(wood&&loft.on){red=1.04;green=.918;blue=.827}
  function pass(reflect){
   color=reflect?mirror:img.data;back=reflect;
   new Uint32Array(color.buffer).fill(0xff402819);depth.fill(0);
   dome(back);
   if(!gate||gate.forward(cam.x,cam.z)<(gate.room?162:196)){
    group(wood&&loft.on?loft.mesh():opaque);group(dynamic);
    if(!wood&&!back){group(ambient);group(marks)}
    group(halo)
   }
   if(j?.mesh){
     [taw,tah,book]=more;extension=true;
     let keepR=red,keepG=green,keepB=blue;
     if(lunar){red=.712;green=.875;blue=1.098}
     if(area===3){red=1.04;green=.876;blue=.718}
     if(j.art)group(j.art.land);group(j.mesh.active);
     if(!back)group(j.mesh.marks);group(j.mesh.fx);
     [taw,tah,book]=oldBook;extension=false;red=keepR;green=keepG;blue=keepB;
   }
  }
  if(gate?.key==='PINES'||gate?.key==='BATH'||!(gate?.room&&gate.forward(cx,cz)>36)&&(lake||rain>.1||id==='FARM'))pass(true);pass(false);
  ctx.putImageData(img,0,0);
  if(rain>.03&&!(wood&&loft.on)&&!(gate?.room&&gate.forward(cx,cz)>23)){
    ctx.strokeStyle='rgba(198,220,255,'+rain*.4+')';ctx.beginPath();
    for(let i=0;i<251;i++){
      let x=(i*215.3717)%W,y=(i*i*11.8+fx*(343+i*.37))%H;
      ctx.moveTo(x,y);ctx.lineTo(x-2,y+10)
    }ctx.stroke()
  }
 }
 return{resize,draw,error:()=>0}
}

;
// 把原场景中实际存在的墙、树与栏杆投到四像素步行网格。水面和高差另算。
function footGrid(id){
 const inn=id==='INN',hall=id==='HALL',farm=id==='FARM',lake=id==='LAKE',edge=id==='EDGE';
 const [w,h]=({INN:[964,811],HALL:[1312,992],FARM:[864,848],EDGE:[1056,704],LAKE:[1760,1600]})[id];
 const cell=4,W=Math.ceil(w/cell),H=Math.ceil(h/cell),n=W*H,blocked=new Uint8Array(n),building=new Uint8Array(n);
 function stepLevel(x,z){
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
 const walk=(x,z)=>blocked[idAt(x,z)]===0;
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
 const roadName=code=>ui.names[code]?.name||WALKWAYS[code]?.title||'';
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
     const g=gates.find(p=>p.road===o.key),label=g?g.title:o.to.map(roadName).join('、');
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
     let f=o.pathAction;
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
     b.innerHTML='<span>'+(g?g.title:'去'+roadName(k))+'</span>'+(i===0&&!coarse?'<kbd>E</kbd>':roadArrow);
     b.onclick=()=>depart(o,k);opts.append(b)
   }
   how.classList.add('hide');sel('cue').hidden=true;notice()
 }
 function depart(o,k){
   if(!active||paused()||!o||!o.to.includes(k)||signpost.hidden||clean())return;
   clearKeys();halt();silence();
   const g=gates.find(g=>g.road===o.key);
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
 function artFor(g){
    if(!cacheWay.has(g.key))cacheWay.set(g.key,scenery(album,g));
    return cacheWay.get(g.key)
 }
 function selectGate(){
   if(!active||!grid||boat()||upstairs()||welcome||scenic)return null;
   let found=null,best=Infinity;
   for(const g of gates){
     const [a,s]=g.local(cam.x,cam.z),d=g.forward(cam.x,cam.z);
     if(d>=0&&abs(a)<g.lane(a,s)+8&&d<g.L+1)return g;
     if(d< -416||d>0||abs(a)>g.width+max(36,-d*.72))continue;
     const q=-d+abs(a)*1.6-(g===region?26:0);
     if(q<best){best=q;found=g}
   }
   return found
 }
 function place(){
   if(!district)return '';
   const g=district,[u,s]=g.local(cam.x,cam.z);
   if(g.key==='BATH')return s<66?'浴场门厅':s>369?'望月台':Math.abs(u)>110?'回水长廊':'月泉池畔';
   if(abs(s-g.at)<147)return g.sight;
   if(g.key==='SUPPER')return s<100?'食堂门厅':'炉边长桌';
   if(s<162)return g.ends[0][8];
   if(s>g.L-162)return g.ends[1][8];
   if(g.key==='PINES'&&s>633&&s<936)return '溪上吊桥';
   return g.subtitle
 }
 function placeAt(g,t,lateral=0,yaw=null,pitch=.012,field=null){
   t=clamp(t,0,g.L-(g.next?0:24));lateral=clamp(lateral,-g.lane(0,t)+1,g.lane(0,t)-1);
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
   if(welcome)welcome.end();if(scenic)cancelTour();clearKeys();halt();clearFocus();dismissRoad();silence();showWays(false);
   if(story)tales.hidePop();
   partyClose();menu.hidden=learn.hidden=true;notice();
   placeAt(g,...(loc||viewFor(g)));render(0);canvas.focus({preventScroll:true});return true
 }
 function viewFor(g){
   let q={
    PINES:[389,14,.55,-.047],
    VOW:[431,1,.032,.173],
    BATH:[82,0,0,.026],
    SUPPER:[111,0,0,.016],
    COURT:[366,0,.115,.196],
    ASTRA:[438,0,.112,.158]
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
   let area=d>(region===district?1:6)?region:null;
   if(!force&&district===area&&previousArea===(area?.key||''))return;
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
   let r=travelers.get(actor);if(invitation||poseForPhoto||lightShow?.key==='VOW'||!r||together(actor))return;
   let p=g.point(x,s,g.level(s)+.6),dx=p[0]-cam.x,dz=p[2]-cam.z,d=hypot(dx,dz);
   if(d>550||d<17)return;
   const yaw=atan2(-dx,-dz)-g.heading;
   let facing=d<102?0:round(yaw*4/PI)+angle;
   let h=pixel(m,p,r,facing,1,.29*sin(t*2.9+actor),1.06);
   if(d<210)wayNpcs.push({x:p[0],y:p[1],z:p[2],r,h})
 }
 let wayNpcs=[];
 function extraFrame(dt){
   if(!active)return null;
   loadArea();
   wayNpcs=[];
   const art=region?artFor(region):null,mesh=art||localLayer;
   if(lightShow&&(!district||lightShow.key!==district.key))lightShow=null;
   if(lightShow){lightShow.age+=dt;if(lightShow.age>26)lightShow=null}
   if(art)moveScenery(art,tick,cam,locals,lightShow,reduced,invitation);else mesh.reset();
   if(art&&region.key==='BATH')springWater(art,tick,cam,spaLight(),reduced);
   if(mini?.ink)paperNight(mesh);
   else{renderFriends(mesh,dt);encore(mesh,dt);postOnWater(mesh,dt);updateGame(dt)}
   let lights=[];
   if(art)lights=art.lights.filter(p=>abs(p[0]-cam.x)<300&&abs(p[2]-cam.z)<300).sort((a,b)=>((a[0]-cam.x)**2+(a[2]-cam.z)**2)/a[3]-((b[0]-cam.x)**2+(b[2]-cam.z)**2)/b[3]);
   if(!art&&!mesh.active.length&&!mesh.fx.length)return null;
   const festival=district&&['VOW','ASTRA'].includes(district.key);
   return {art,mesh,lights,spring:region?.key==='BATH'?spaLight():null,time:inn?Number(q.get('time')??2):lightStage,curtain:festival&&!lightShow||lakeConcert>=0,showtime:festival?lightShow?.age??tick:lakeConcert>=0?lakeConcert:null}
 }
 function buildItinerary(){
   if(!grid||!active)return;
   if(!district){if(menu.dataset.road){delete menu.dataset.road;buildMenu()}return}
   const g=district;
   if(menu.dataset.road===g.key)return;
   menu.dataset.road=g.key;menu.replaceChildren();
   const stops=[[g.ends[0][8],64,g.ends[0][0]], [g.sight,g.spawn,null]];
   if(g.key==='PINES')stops.push(['溪上吊桥',756,null]);
   stops.push(g.next?[g.ends[1][8],g.L-76,g.ends[1][0]]:g.key==='BATH'?['望月台',387,null]:['炉火旁',273,null]);
   for(let [i,[text,z,k]]of stops.entries()){
    let b=document.createElement('button');
    b.type='button';b.innerHTML='<span>'+text+'</span><small>'+(k?'通往'+roadName(k):i===1?g.activity:'停下歇一会儿')+'</small>';
    b.onclick=()=>{menu.hidden=true;launchWay(g.key,i===1?null:[z,0,g.heading+(i===0||g.key==='BATH'&&i===2?PI:0),.022])};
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
     activeParty=activeParty.filter(x=>x!==k);signals.delete(k)
   }else{
     if(activeParty.length>1){signals.delete(activeParty[1]);activeParty=activeParty.slice(0,1)}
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
    sel('friendWords').textContent=NIGHT_LINES[k][0];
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
    if(partyPanel&&partyPanel!==page)partyPanel.hidden=true;
    clearKeys();halt();clearFocus();showWays(false);silence();menu.hidden=learn.hidden=true;notice();
    if(story)tales.hidePop();
    speech.hidden=true;page.hidden=false;partyPanel=page;el.classList.add('companions');zone.classList.add('companions');root.querySelector('.trim').inert=true;
    page.querySelector('button')?.focus({preventScroll:true})
 }
 function partyClose(){
   if(!partyPanel)return;
   partyPanel.hidden=true;partyPanel=null;el.classList.remove('companions');zone.classList.remove('companions');
   root.querySelector('.trim').inert=clean()||invitation;canvas.focus({preventScroll:true});notice();prev=performance.now();
   if(active)labels()
 }
 function talkMore(){
   const k=selectedFriend,r=travelers.get(k);
   const line=NIGHT_LINES[k],lines=[line[0],line[1]];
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
 function travelSaying(info,placeName){
    const g=info?.key,k=activeParty[0],next=activeParty[1],duo=activeParty.slice().sort((a,b)=>a-b).join('_');
    if(!k||mini||invitation||poseForPhoto||focused||shoreOpen)return;
    const team={
      '88_97':{BATH:['那包白花是咱们俩的，对不对？','对！你拿一头，俺拿一头，一起撒。'],PINES:['你看，那点光像不像蜜莓？','哈唔！不能吃？那就去找香喷肉！'],SUPPER:['今天我请客！钱包嘛……','俺带了两只碗！'],VOW:['你得把我举高一点儿，我才够得着风铃！','上来。俺站得稳！']},
      '50_98':{BATH:['别再添火了，水正好。','那就说定了。你也别往里丢冰块。'],SUPPER:['不许把糖烤化了。','也不许把我的冻成一坨。'],VOW:['云里有火。','仔细看。那是它背上的星光。']},
      '113_119':{ASTRA:['我看到流星了，算我赢。','明明是我先指给你看的。']},
      '63_112':{BATH:['对着月窗画个圆，很容易的。','我画的会动！在水里呢！'],VOW:['小泽，往后站半步。','是它回来了！你们快看！']},
      '201_202':{BATH:['我能带两颗种子回去吗？','向阳的那块地给你留着。'],PINES:['这里的水车，转起来可真省力。','回庄园画给我看，我们也搭一架。']}
    }[duo]?.[g];
    let list=team;
    const fallback={
     BATH:springLines[k]?.[0]||'看水面，窗子里的月亮也跟过来了。',VOW:'听见没有？云下面也有风铃响。',SUPPER:'给我留个位子，我来点'+fav(k)+'。',PINES:'手伸出来。有只萤火虫跟了你好远。',ASTRA:'等那颗星划过去，我们一起许个愿。',COURT:'挑盏灯吧。我替你拿着。',LAKE:'你放第一盏。我等水面平静了再放。',EDGE:'过了西边那扇门，就是云桥了。',FARM:'去看一眼牧场？那边有条进山的小路。',HALL:'一起走吧。食堂的灯还亮着。',INN:'闻见热茶的香味了吗？'
    };
    if(!list)list=[fallback[g||id]||NIGHT_LINES[k][1]];
    const speaker=duo==='88_97'?88:duo==='50_98'?98:duo==='113_119'?113:duo==='63_112'?63:duo==='201_202'?201:k;
    speak(speaker,list[0],3270);
    if(list[1]){
      let mark=lastSaid;setTimeout(()=>{if(!mini&&!partyPanel&&active&&lastSaid===mark&&district?.key===g&&together(next))speak(activeParty.find(v=>v!==speaker),list[1],3300)},3500)
    }
 }
 function tickSpeech(dt){
    if(performance.now()>speechEnd||partyPanel||clean()||!active||mini||focused||invitation||scenic||ui.busy())speech.hidden=true;
    const place=district?.key||id;
    if(place!==priorArea){priorArea=place;areaAge=0}
    const old=areaAge;areaAge+=dt;
    if(old<1.8&&areaAge>=1.8&&performance.now()-lastSaid>10000&&!staging&&!heading&&navigatorList.hidden&&menu.hidden&&!clean())travelSaying(district,place)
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
   if(g?.key==='BATH'&&abs(cam.yaw-g.heading)<.11&&g.forward(cam.x,cam.z)<116&&g.forward(cam.x,cam.z)>65){
     const d=169-g.forward(cam.x,cam.z),w=min(51,d*tan(cam.fov*.5)*narrow*(small()?.521:.611));
     if(d>44)return g.flat((i?1:-1)*w,169)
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
   if(shoreOpen&&!poseForPhoto||staging||held||welcome||scenic||focused||upstairs()||boat()||!activeParty.length)return;
   const g=district;
   const near=abs(cam.pitch)>.18,range=poseForPhoto?(small()?99:86):invitation?(small()?119:108):mini?(small()?104:97):(small()?106:97);
   for(let i=0;i<activeParty.length;i++){
     let k=activeParty[i],r=travelers.get(k),old=signals.get(k),arr=placement(i,range);
     if(!arr)continue;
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
     if(lightShow?.key==='VOW'&&lightShow.age>1&&lightShow.age<15&&!poseForPhoto&&!mini)ang=4;
     const pace=old.wait<.095&&!poseForPhoto&&!invitation&&!reduced?[1,0,1,2][Math.floor(old.t)%4]:1;
     let y0=grid.stepLevel(old.x,old.z);old.y+=(y0-old.y)*(1-exp(-dt*14));
     if(abs(y0-old.y)>8||poseForPhoto)old.y=y0;
     old.wave=max(0,old.wave-dt);
     const wave=reduced?0:abs(sin(old.wave*5.56))*5.16*min(1,old.wave*1.6);
     const p=[old.x,old.y+.52,old.z];
     const h=pixel(mesh,p,r,ang,pace,(reduced?0:sin(tick*2.5+i)*.37+wave+abs(sin(old.t*PI*.5))*.47),1.09);
     if(wave>1)mesh.card('heart',[old.x,p[1]+h+wave+3,old.z],10,10,1.16,1);
     if(!invitation)wayNpcs.push({x:old.x,y:p[1],z:old.z,r,h,companion:true});
   }
 }
 function partyHit(x,y){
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
   if(!p.companion)return personCard(p.r.id);
   if(p.r.id===chatPos&&!speech.hidden)return personCard(p.r.id);
   const k=p.r.id;
   talkIndex[k]=((talkIndex[k]??-1)+1)%2;
   speak(k,NIGHT_LINES[k][talkIndex[k]],4350);playNote(494,.18)
 }
 function extraWalkingState(g){
   return {companions:activeParty.map(k=>{let v=signals.get(k);return v?{...v,pos:g.local(v.x,v.z),height:v.y-g.y,dir:v.dir-g.heading}:null}),
     place:priorArea,record,age:areaAge,said:performance.now()-lastSaid}
 }
 function loadWalkingState(s,g){
   activeParty=filterParty(s.pals);refreshDock();signals.clear();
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
 sel('unpair').onclick=()=>{activeParty=[];signals.clear();storeLocal(profileKey,[]);partyClose();if(invitation)startWalk(false);refreshDock();tell('自己走走。随时可以再邀请伙伴。')};
 for(let dialog of [sel('buddies'),sel('journal'),sel('memo')])dialog.addEventListener('click',e=>{if(e.target===dialog)partyClose()});
 function keyParty(e){
    if(!active||paused()&&!partyPanel)return false;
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
       e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(e.code==='KeyC')personCard(activeParty[0]||selectedFriend);else if(e.code==='KeyJ')showJournal();else takeCard()}return true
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
    if(!district||mini||!active)return;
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
    const hide=!district||!!mini||!!partyPanel||!menu.hidden||!navigatorList.hidden||!!heading||clean();
    doScene.hidden=hide;
    if(!hide){
     const caption=lightShow&&lightShow.age<17?'一起留影':({PINES:'唤萤火',VOW:'敲风铃',ASTRA:'连星轨',COURT:'放心灯',SUPPER:'一起开饭',BATH:'选浴盐'})[district.key];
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
    skyStory(j);bindMail(j);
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
 function takeCard(){
   if(!active||!controller||partyPanel||photoPending||!bookImage.naturalWidth)return;
   previewLetter=null;sel('downloadFilm').textContent='存下合影';
   if(invitation)startWalk(false);
   const artShot=!!mini?.ink;
   if(mini&&!artShot)stopActivity();
   clearFocus();showWays(false);clearKeys();halt();notice();silence();speech.hidden=true;
   poseForPhoto=true;
   const original={...cam},snapShow=lightShow,previousPals=new Map(signals),main=activeParty.map(k=>travelers.get(k));
   const wide=innerWidth/innerHeight,ratio=small()?1:wide>2.15?2.08/wide:1;
   const h=max(2,round(min(2064,2560/wide,Math.sqrt(3680000/wide)))),w=max(2,round(h*wide));
   let film=sel('film'),out=film.getContext('2d'),X=round(w*ratio),slim=wide<.85,b=round(min(X,h)*.023),pad=round(min(X,h)*.164);
   try{
     if(!flat)controller.resize(w,h);
     if(!artShot&&main.length&&!boat()&&!upstairs()){
      cam.fov=small()?1.3:1.112;cam.pitch=lightShow?.key==='VOW'||lakeConcert>=0?.126:-.005;
     }
     if(district?.key==='VOW'&&lightShow){
       const g=district,[x,z]=g.flat(6,635);
       Object.assign(cam,{x,z,y:g.level(635)+g.y+34,yaw:g.heading-(small()?1.636:1.513),pitch:small()?.066:.19,fov:small()?1.465:1.174});
       lightShow={...lightShow,age:8.47}
     }
     render(0,true);
     film.width=X+2*b;film.height=h+b*2+pad;
     out.fillStyle='#f6edda';out.fillRect(0,0,film.width,film.height);
     out.drawImage(canvas,Math.floor((w-X)/w*canvas.width/2),0,round(canvas.width*ratio),canvas.height,b,b,X,h);
     const Y=b+h+.55*pad;
     const face='"Songti SC","Noto Serif CJK SC",serif',s=slim?pad*.265:pad*.285;
     out.textBaseline='middle';out.textAlign='left';out.fillStyle='#283533';out.font='600 '+s+'px '+face;
     const who=artShot?(mini.party.map(k=>displayName(travelers.get(k))).join('、')||'我'):whoInShot();
     const name=artShot?'木莲湖 · 湖上烟花':district?.title||ui.name;out.fillText(name,2.25*b,Y-.17*pad,X*.60);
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
     partyOpen(sel('memo'));sel('shareFilm').hidden=true;
     film.toBlob(b=>{
       cardBlob=b;sel('downloadFilm').disabled=!b;
       if(!b)return;
       try{const file=new File([cardBlob],cardName,{type:'image/png'});sel('shareFilm').hidden=!navigator.canShare?.({files:[file]})}catch{}
     },'image/png')
   }catch{tell('这张没有拍好。再按一次留影。')}
   finally{poseForPhoto=false;lightShow=snapShow;signals=previousPals;Object.assign(cam,original);screenW=0;size();render(0,true)}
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
 const qs=new URLSearchParams({map:id,time:String(inn?2:lightStage),pals:getParty().join(',')});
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
 staging=hosted&&q.has('warm');
 function easeThrough(dx,dz){
    if(!grid||(!dx&&!dz)||boat()||upstairs())return [dx,dz];
    const length=hypot(dx,dz);
    for(const g of gates){
     const d=g.forward(cam.x,cam.z),[u,s]=g.local(cam.x,cam.z);
     if(d<(g.room?-228:-143)||d>g.L||d>=0&&(abs(u)>g.lane(u,s)+3||district&&district!==g))continue;
     const ahead=dx*g.dx+dz*g.dz,lateral=-dx*g.dz+dz*g.dx,straight=abs(ahead)/length;
     // Give the posts a wider berth only when the heading intersects
     // the entrance. Sideways motion stays independent of the guide.
     const aimed=g.room&&d*ahead<0&&straight>.75&&abs(u)<114&&abs(u-d*lateral*g.sign/ahead)<g.width+15;
     if(straight<.51||d<0&&!aimed&&(d< -143||ahead<0&&(!g.apron||abs(u)>g.width+4)||abs(u)>g.width+min(48,10-d*.60)))continue;
     // Sample the visible edges ahead. Begin easing toward a narrowing bridge
     // before the character reaches a rail, cliff or door jamb.
     const dir=Math.sign(ahead)*g.sign,side=Math.sign(u||lateral*g.sign)*g.sign;
     if(g.key==='BATH'&&s>98&&ahead>0||g.key==='BATH'&&s>179&&abs(u)>76)continue;
     if(g.key==='SUPPER'&&abs(u)>117&&s>96&&s<290)continue;
     let slope=lateral*side/abs(ahead),limit=slope;
     if(aimed&&d>0){
       const until=d-(g.key==='BATH'?60:43);
       if(until>0&&until<72)limit=min(limit,(14.5+max(0,until-30)*.24-abs(u))/max(until*.94,abs(ahead)))
     }
     for(let reach of [3,7,12,19,28,39,53,69,87,108,130,153,179]){
       const t=s+dir*reach,z=max(0,min(g.L,t));
       const plane=d+Math.sign(ahead)*reach;
       if(plane<0&&!g.apron)continue;
       let width=plane<0?g.apron(-plane,side):g.lane(u,z);
       if(g.key==='PINES'&&z>=406&&z<640&&u<0)width=min(width,60);
       if(g.key==='COURT'&&z>=235&&z<g.L-235)width=min(width,71);
       if(g.key==='SUPPER'&&z>=97&&z<287&&abs(u)<117)width=min(width,37);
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
    const options=[['home',roadName(id),'从'+g.gateName+'回去',()=>walkBeyond(g,true)],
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
    let [t,u,yaw,pitch]=viewFor(g);
    if(!newHeading&&g.idx&&g.next){t=g.at+104;yaw=g.angle;pitch=.02}
    const end=g.idx?g.L-t:t;
    if(!guideAlong(g,end,g.sight,'sight',yaw,pitch))tell('稍微靠路中间一点，再点问路。')
 }
 function walkBeyond(g,back,slow=0){
    showWays(false);clearFocus();halt();clearKeys();silence();notice();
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
      time:inn?Number(q.get('time')??2):lightStage,sky:+wet,clock:tick,roll,carry,step,lift,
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
       if(!g&&hosted&&(preparing||prepared)){preparing=prepared='';hostMsg('drop')}
       return
    }
    let d=g.forward(cam.x,cam.z),move=d-lastD;lastD=d;
    if(performance.now()<lockTime||(!walkLevel&&!queue.length&&!moveInput()))return;
    // Prefetch well before the far edge; don't preload if the player simply opened a vista.
    if(hosted&&d>g.L*.315&&move>.08&&preparing!==g.key&&prepared!==g.key){
      const state=moveState(g);
      preparing=g.key;prepared='';waitingSince=performance.now();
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
   // File editions use the user's own pages on disk. A link to a guest page
   // is stable even when visiting from a different map or from the offline bag.
   const p=edition.build==='elias'?edition.native[key]:'people/p'+key+'.html';
   return new URL(p,edition.build==='bag'?STAR_BASE:location.href).href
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
   const by=k=>r.getElementById(k),bar=by('title'),back=by('from'),join=by('take'),wait=by('waiting');
   let closed=false,done=false,frame=null,timer;
   document.body.append(cover);for(let o of under)o.inert=true;
   const readerWasActive=!!active;
   function paintTake(){
     join.hidden=!(+key>0&&readerWasActive);
     join.textContent=together(+key)?'同行中 ✓':activeParty.length>1?'换入同行':'邀同行';
     join.setAttribute('aria-pressed',String(together(+key)));
   }
   paintTake();join.onclick=()=>{friendInvite(+key,false);paintTake()};
   const target=directPageURL(key);
   bar.textContent=pageTitle(key);
   by('newTab').href=target;
   // A route always points at the published copy. Don't pass local paths or reader state.
   const routeNote=by('routeNote'),routeValue=by('routeValue'),routeDone=by('routeDone');
   let fadeNote=0;
   routeDone.onclick=()=>{routeNote.hidden=true;by('folioRoute').focus()};
   routeValue.onclick=()=>routeValue.select();
   by('folioRoute').onclick=async()=>{
     const link=new URL(STAR_BASE);link.hash='person='+key;let copied=false;
     clearTimeout(fadeNote);
     try{await navigator.clipboard.writeText(link.href);copied=true}catch{}
     if(closed)return;
     const say=routeNote.firstElementChild;
     if(!copied){
       routeValue.value=link.href;say.textContent=coarse?'长按复制':'选中复制';
       routeNote.hidden=routeDone.hidden=routeValue.hidden=false;
       routeValue.focus({preventScroll:true});routeValue.select();routeValue.setSelectionRange(0,link.href.length);
       try{copied=document.execCommand('copy')}catch{}
     }
     if(copied){
       routeDone.hidden=routeValue.hidden=true;say.textContent=bar.textContent+' · 链接已复制';routeNote.hidden=false;
       fadeNote=setTimeout(()=>{routeNote.hidden=true},1750)
     }
   };
   by('waitingName').textContent=pageTitle(key);
   const emblem=portraitDisc(works[key]?.[2]||+key);by('crest').appendChild(emblem);
   function launch(){
     done=false;wait.hidden=false;by('retry').hidden=true;by('hint').textContent='正在翻开这一页';
     frame?.remove();frame=null;
     if(edition.build==='bag'&&!navigator.onLine){failed();return}
     const node=element('iframe');frame=node;
     node.allow='autoplay; fullscreen';node.title=bar.textContent+' · 个人页';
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
   function failed(){if(!closed){clearTimeout(timer);by('hint').textContent=edition.build==='bag'?'随身版需要联网翻开个人页。也可以用离线完整版。':'暂时没能打开。可以重试，或在新窗口打开。';by('retry').hidden=false}}
   function onPageEvent(ev){
     if(frame&&ev.source===frame.contentWindow&&ev.data?.star==='folio-back'){
        if(!['201','202'].includes(key)||typeof ev.data.state!=='string')return;
        const q0=new URLSearchParams(ev.data.state.slice(0,512)),f=q0.get('focus');
        if(!['farmer','host','pig'].includes(f))return;
        // The original "back to manor" command deliberately goes to the farm.
        // The separate top-left Back control still restores the exact previous view.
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
   if(edition.build==='web'){
    try{history.pushState({folio:nonce},'');pushed=true}catch{}
   }
   function release(navigate=true){
     if(closed)return;
     closed=true;clearTimeout(timer);clearTimeout(fadeNote);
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
   launch();return true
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
   const k=mini.visitor,other=activeParty.find(v=>v!==k),castHere=other?[k,other]:[k];
   const h=169,dist=h-mini.g.forward(cam.x,cam.z),x=min(53,dist*tan(cam.fov*.5)*(innerWidth/innerHeight)*(small()?.528:.627));
   for(let i=0;i<castHere.length;i++){
     const r=travelers.get(castHere[i]),move=mini.start==null?9:tick-mini.start;
     const p=mini.g.point(i?x:-x,h-3,.43);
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
   placeAt(g,72,0,g.heading,-.122,small()?1.294:1.119);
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
   [329.63,440,493.88,659.26,880].forEach((n,j)=>playNote(n*Math.pow(2,i/12),1.42,j*.157,.047));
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
 }
 function askOnPaper(){
   if(!mini?.spa)return;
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
   sel('saveLetter').onclick=()=>saveNote(v)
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
   type('月泉池畔　·　'+bathSalts[v.salt].label,113,1454,30,tint,550);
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
   const area=district?.key||'',pals=getParty(),world={},time=inn?Math.min(2,+q.get('time')||2):lightStage;
   for(const key of persistedKeys)if(q.has(key))world[key]=q.get(key);
   if(lake)world.lotus=lakeWorld.serial();
   if(story)world.walk=tales.serialize();
   if(farm)Object.assign(world,{tea:farmState.tea||'',cup:farmState.cup||'',reply:+!!farmState.reply,visits:farmState.teaGiven||0,pose:['rest','nap'].includes(farmState.pose)?farmState.pose:''});
   const snapshot={id,area,eye,pals,world,time,sky:+wet};
   const sig=JSON.stringify(snapshot);
   if(lastPlace===sig)return;
   lastPlace=sig;storeLocal(stepKey,{...snapshot,when:Date.now()})
 }
 let firstHome=false;
 function pickup(){
   if(landed||!q.has('footmark')||staging)return false;
   landed=true;
   const key=q.get('trail'),a=q.get('footmark').split(',').map(Number);
   if(a.length!==8||!a.every(n=>Number.isFinite(n)&&abs(n)<6000))return false;
   const [x,z,yaw,pitch,fov,h,spot,salt]=a;
   const g=key&&gates.find(t=>t.key===key);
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
        rejoining=true;proceed.disabled=true;
        let qs=new URLSearchParams({eye:'1',pals:filterParty(s.pals).join(','),footmark:s.eye.join(','),time:String(clamp(+s.time||0,0,2)),music:+sound(),sky:s.sky?1:0});
        qs.set('mix',dialValues().join('-'));if(hosted)qs.set('shell','1');if(s.area)qs.set('trail',s.area);
        for(const k of persistedKeys)if(s.world?.[k]!=null&&String(s.world[k]).length<4000)qs.set(k,s.world[k]);
        const dest=new URL(ui.names[s.id].file,location.href);dest.hash=qs.toString();
        playNote(440,.47);playNote(659,.52,.105);
        ui.find('pass').firstElementChild.textContent='回到'+stepNames[s.area||s.id];
        ui.find('pass').hidden=false;ui.find('pass').classList.add('go');
        setTimeout(()=>followLocal(dest),reduced?42:328)
     }
   }
   spring.querySelector('b').textContent=letter?'去收信':'去浴场';
   spring.hidden=!letter&&saved?.area==='BATH';
   spring.title=letter?'去木莲湖收'+addressOf(letter)+'的回信':'去训练场的月泉浴场，和旅伴放一只纸舟';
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
    if(place==='BATH')return ['River','泉水'];
    if(place==='PINES')return ['River','溪流'];
    if(place==='LAKE')return ['River','湖水'];
    if(['INN','COURT','SUPPER'].includes(place))return ['Fire','炉火'];
    return null
 }
 function toneReadout(){
    const [song,air]=dialValues(),isolated=localSoundOnly()||(story&&band.only?'Rain':'');
    const alias=choosePreset(),one=sel('oneSound'),shower=sel('rainSound');
    one.hidden=!alias;shower.hidden=!!district?.room;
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
 function labels(){
   if(!loaded)return;
   let day=inn?2:lightStage,aboard=boat();
   sel('title').textContent=district?.title||ui.name;sel('hour').textContent=wet?(day===2?'雨夜':'小雨'):['午后','黄昏','月夜'][day];
   sel('place').textContent=aboard?'泛舟':auto?'慢游':'漫步';
   updateHere();
   for(let [i,k]of [...menu.children].entries())k.setAttribute('aria-current',String(i===current));
   sel('here').setAttribute('aria-expanded',String(!menu.hidden));
   sel('cruise').setAttribute('aria-pressed',''+auto);sel('cruise').lastElementChild.textContent=auto?'停步':'慢游';sel('cruise').hidden=aboard;
   sel('stairs').hidden=!inn||(!upstairs()&&current>1&&current!==3);
   sel('stairs').lastElementChild.textContent=upstairs()?'下楼':'去阁楼';
   sel('stairs').firstElementChild.style.transform=upstairs()?'rotate(180deg)':'';
   sel('clock').hidden=inn||district?.room;sel('levels').hidden=false;sel('lotus').hidden=sel('boat').hidden=!lake||!!district;
   if(district)sel('stairs').hidden=true;
   sel('cruise').hidden=aboard;sel('cruise').lastElementChild.textContent=district?'散步':auto?'停步':'慢游';
   sel('boat').lastElementChild.textContent=aboard?'靠岸':'乘船';el.classList.toggle('at-sea',!!aboard);
   if(lake)sel('lotus').querySelector('i').innerHTML=Array.from({length:3},(_,i)=>'<em class="'+(i<((lakeWorld.count-1)%3+1)?'on':'')+'"></em>').join('');
   icon('clock',['day','evening','night'][day],'切换到'+['黄昏','夜晚','午后'][day]+' · T');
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
  let ratio=flat?Math.min(1,Math.sqrt(282000/(x*y))):Math.min(1.87,Math.max(1,devicePixelRatio||1),Math.sqrt(2640000/(x*y)))*cap;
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
   current=(i+stops.length)%stops.length;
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
     cam.x=b.x+8*sin(b.yaw);cam.z=b.z+8*cos(b.yaw);cam.y=b.y+29+(reduced?0:.3*sin(tick*2));
     let drive=(+keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.5;
     aim.yaw+=drive;steering+=drive;
   }else{
    if(lake&&lakeWorld.docked()){jump(0,true);tell('船回到了渡口。');return}
    following(dt);
    let turn=+keys.has('ArrowLeft')-keys.has('ArrowRight'),front=+keys.has('KeyW')+keys.has('ArrowUp')-keys.has('KeyS')-keys.has('ArrowDown')-joystick[1],side=+keys.has('KeyD')-keys.has('KeyA')+joystick[0];
    let accel=keys.has('ShiftLeft')||keys.has('ShiftRight')?134:district?87:74;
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
    for(let [j,u]of cast.entries())if(!together(u.id)&&hypot(u.X-cam.x,u.Z-cam.z)>=21)push(j,u.X,(u.high||44)*.5,u.Z,min(19,u.w*.45),(u.high||44)*.5,u.name,'看近景',260,true);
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
     if(u.key==='foldedNote'||u.key==='ride'||u.key==='pause'||lake&&small()&&u.dist>118||u.dist>132||u.dist<12||u.v<0||u.v>innerHeight*.9)continue;
     let score=hypot((u.u-innerWidth*.5)/innerWidth,(u.v-innerHeight*.5)*.48/innerHeight)+u.dist/1333-(u.body?.156:0)-(u.key==='sash'?.099:0);
     if(score<best&&score<.33){best=score;hot=u}
   }
  }
  updateRoad();
  if(focused||heading||hot?.key==='sign'&&nearRoad===bySign)hot=null;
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
  if(inn||district?.room)return;
  lightStage=(lightStage+1)%3;
  sync();labels()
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
   if(photoPending)return;
   photoPending=true;
   let wide=innerWidth/innerHeight,y=max(2,round(min(1890,2580/wide,Math.sqrt(4020000/wide)))),x=max(2,round(y*wide));
   try{
    if(!flat)controller.resize(x,y);
    render(0,true);
    canvas.toBlob(blob=>{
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
   if(!controller||!active)return;
   if(!freeze){size();if(!scenic?.held)worldStep(dt);if(mini?.ink)frameSky(dt);else if(invitation)introCamera(dt);else if(welcome)welcome.pose(dt);else if(!scenic)advance(dt)}
   if(scenic&&!freeze)advanceTour(dt);
   const old=[cur.yaw,sy,cy,sp,cp];cur.yaw=cam.yaw;sy=sin(cam.yaw);cy=cos(cam.yaw);sp=0;cp=1;
   try{
      if(upstairs())loft.changing(flat);else changing();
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
   if(staging||held||inTransit){prev=t;return}
   if(partyPanel){prev=t;if(innerWidth!==screenW||innerHeight!==screenH)render(0);return}
   if(paused()||document.hidden){prev=t;if(keys.size||contacts.size||joystick[0]||joystick[1])clearKeys();return}
   const ms=t-prev,moving=!!(mini?.ink&&mini.phase==='show'||cinema||invitation||scenic&&!scenic.held||auto||moveInput()||queue.length||boat()||focused);
   if(ms<(flat?(moving?42:76):(moving?14:31)))return;
   let dt=clamp(ms*.001,.0001,.116);prev=t;
   if(ms>0&&ms<200&&t-lastEye>3800&&!flat){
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
   if(t-quiet>5150&&!el.classList.contains('faint')&&!moveInput()){el.classList.add('faint');zone.classList.add('faint')}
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
       controller=footView(canvas,id,pack.program,sky,bookImage);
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
     if(done)done();streetUp();freshGreeting();mailStart();homeReady();skyReady();if(q.get("finale")==="1"&&lake&&!staging&&!firstReady){firstReady=true;finale()}return true
   }catch(e){issue(e);return false}
   finally{button.disabled=false;booting=false}
 }
 function exit(){
   author++;flash++;if(!active)return;
   pinTrail(performance.now(),true);firstHome=false;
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
       if(district&&!mini&&!doScene.hidden){startActivity()}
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
 addEventListener('pagehide',()=>{tracks.forEach(a=>a.pause());if(active)clearKeys()});
 document.addEventListener('visibilitychange',()=>{
    if(document.hidden){tracks.forEach(a=>a.pause());clearKeys()}else if(active){prev=performance.now();notice()}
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
    let k=1.55*aim.fov/max(265,min(innerWidth,innerHeight));
    aim.yaw+=k*dx;aim.pitch=clamp(aim.pitch+k*dy,-1.15,1.24);
    if(boat())steering=radians(aim.yaw,lakeWorld.boat.yaw)
 });
 canvas.addEventListener('pointerup',e=>{
    let t=contacts.get(e.pointerId);contacts.delete(e.pointerId);
    if(!contacts.size&&t&&!t.drag&&hypot(e.clientX-t.a,e.clientY-t.b)<9)tapAt(e.clientX,e.clientY)
 });
 for(let k of ['pointercancel','lostpointercapture'])canvas.addEventListener(k,e=>contacts.delete(e.pointerId));
 canvas.addEventListener('pointerleave',()=>whose.hidden=true);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();exit();controller=null;if(story)tales.toast('画面已切回俯瞰，稍后可以继续漫步。')});
 const pad=sel('stick');
 function joy(e){
    let r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.5,d=max(24,hypot(x,y));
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

 return {get mixState(){
    const k=active&&district?.key,d=district?district.forward(cam.x,cam.z):0;
    const lane=district?.room&&d<20?'':k;
    tuneChimes();return {lane,levels:dialValues(),only:localSoundOnly(),stream:lane==='PINES'?clamp(1-abs(district.local(cam.x,cam.z)[1]-670)/390):0,
        menu:!!partyPanel&&partyPanel!==roomTone,reading:!!pageKey,dormant:staging||held,playing:!!mini||!!scenic}
   },openOriginal:openNative,openAlbum,launchWay,profile:personCard,isWalkingWith:k=>active&&!focused&&together(k)&&!boat()&&!upstairs(),hidePanel:partyClose,get inDialog(){return isDialog()},get stamps(){return Object.keys(record)},focus:facePerson,resume,get region(){return district?.key||null},get location(){return district?.local(cam.x,cam.z)},get room(){return id},get party(){return getParty()},get prepared(){return prepared},get warming(){return staging},get face(){return active&&focused?focused.k:-1},get way(){return heading?.key},get nearby(){return nearRoad?.key},enter,exit,playTour,cancelTour,get onTour(){return !!scenic},get greeting(){return !!welcome},silence,seatTea,ready,toggle,ride,jump,release,direct,labels,get active(){return active},get position(){return{...cam}},get current(){return current},get flat(){return flat},get touring(){return auto},get interaction(){return hot?.key},get disabled(){return glitch},get sights(){return stops.map(x=>x.name)}}
}

;
function streetPack(){return {"markup":"<style>:host{all:initial;font:14px/1.5 \"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",system-ui,sans-serif;--paper:#fff5dd;--sun:#ffda93;--near:max(23px,max(env(safe-area-inset-left),var(--outer-left,0px)));--far:max(23px,max(env(safe-area-inset-right),var(--outer-right,0px)));--base:max(23px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));--top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));--title:\"Songti SC\",STSong,\"Noto Serif CJK SC\",serif;display:block;position:fixed;inset:0;z-index:10;background:#0d1d27;overflow:hidden;color:var(--paper);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n*{box-sizing:border-box}:host([hidden]),[hidden]{display:none!important}\nbutton{font:inherit;letter-spacing:.065em;border:0;padding:0;background:none;color:inherit;display:flex;align-items:center;justify-content:center;outline:none;cursor:pointer;gap:6px;transition:background-color .22s,color .22s,opacity .22s,transform .16s;flex:none;touch-action:manipulation}\nbutton:active{transform:scale(.953)}\nbutton:focus-visible{outline:2px solid var(--sun);outline-offset:3px}\nbutton>*{pointer-events:none}\nsvg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}\np,h2,h3,hr{margin:0}\n#pan,#shutter,.trim{position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline:none}\n#pan{cursor:grab}\n#pan:active{cursor:grabbing}\n#shutter{background:#0e1a22;z-index:2;pointer-events:none;opacity:0}\n.trim{pointer-events:none;transition:opacity .54s;background:linear-gradient(180deg,#000c162e,transparent 18%,transparent 78%,#000a1426)}\n.trim>*{position:absolute}\nnav,#list,#stick{pointer-events:auto}\n:host(.bare) .trim{opacity:0}\n:host(.bare) .trim *{pointer-events:none}\n.trim header{left:calc(var(--near) + 4px);top:var(--top);text-shadow:0 1px 6px #111821b5,0 1px 11px #001017a3,0 1px 2px #0809158c}\nheader h2{font:600 25px/1.48 var(--title);letter-spacing:.145em}\nheader p{display:flex;align-items:center;gap:9px;font-size:11px;letter-spacing:.145em;color:#ffebb7}\nheader p i{width:20px;height:1px;background:#ecc67b}header p b{transform:rotate(45deg);width:4px;height:4px;background:#f7cb7d}\n.glass,#cue,#whose{border:1px solid #ffe7af47;background:linear-gradient(145deg,#213432de,#101c20dc);color:var(--paper);-webkit-backdrop-filter:blur(17px);backdrop-filter:blur(17px);box-shadow:0 3px 20px #09191c35,inset 0 0 0 1px #ffffff04;text-shadow:0 1px 4px #0309138a}\n#walknav,#optics,#actions{display:flex;align-items:center;white-space:nowrap;bottom:var(--base);border-radius:30px;padding:4px;gap:1px;font-size:13px}\n#walknav{left:var(--near)}\n#optics{right:var(--far)}\nnav button,#ok{height:37px;min-width:37px;border-radius:24px}\nnav hr{width:1px;height:17px;background:#ffefc534;border:0;margin:0 4px}\nnav button[aria-pressed=true],nav button[aria-expanded=true]{background:#e0cc881a;color:var(--sun)}\n#here{padding:0 8px;font-size:13px}\n#here strong{font-weight:550;letter-spacing:.125em}\n#here .compass{stroke-width:1.5;color:var(--sun);width:21px;height:21px}\n#bearing{transform-origin:12px 12px}\n#here .caret{width:12px;opacity:.81;margin:0 1px}\n#cruise{padding:0 11px 0 8px}\n#cruise svg{width:18px}\n#list{left:var(--near);bottom:calc(var(--base) + 59px);border-radius:19px;width:248px;padding:7px;max-height:calc(100dvh - 156px);overflow:auto;scrollbar-width:thin}\n#list button{padding:0 12px;justify-content:space-between;width:100%;height:42px;border-radius:12px;font-size:14px}\n#list small{font-size:11px;letter-spacing:.045em;color:#f6e5c0bd}\n#list button[aria-current=true]{color:var(--sun);background:#ffc9701c}\n#actions{left:50%;transform:translateX(-50%);gap:10px;padding:0}\n#actions button{height:46px;padding:0 19px;font-weight:530;letter-spacing:.12em}\n#actions button svg{width:19px;height:19px}\n.special{box-shadow:0 2px 16px #00151a42,inset 0 1px #fff6bcad;background:linear-gradient(123deg,#ffebbc,#f0bb70);color:#422d1d;text-shadow:none}\n#lotus i{display:flex;align-items:center;gap:4px;margin:0 1px 0 3px}\n#lotus em{width:6px;height:6px;transform:rotate(45deg);border:1px solid #73512998;border-radius:1px}\n#lotus .on{background:#69411d;box-shadow:0 0 4px #ffdb88}\n#how,#cue,#whose{font-size:12px;letter-spacing:.083em;white-space:nowrap;line-height:1.65;pointer-events:none;border-radius:14px}\n#how,#cue{max-width:85vw;width:max-content;white-space:normal;bottom:calc(var(--base) + 62px);left:50%;transform:translateX(-50%);padding:6px 15px;text-align:center;transition:opacity .63s}\n#whose{padding:6px 12px}#how.hide{opacity:0}\n#learn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:23px;background:linear-gradient(141deg,#203b36f5,#112224fa);width:min(367px,90vw);max-height:85dvh;padding:23px 27px 24px;overflow:auto}\n#learn h3{font:600 23px/1.4 var(--title);letter-spacing:.11em}#learn p{color:#f6d49d;font-size:13px;line-height:1.9;margin:9px 0 11px}#learn div{display:flex;justify-content:space-between;line-height:2.58;border-bottom:1px solid #faedd519;font-size:12px}#learn div span{color:#efe6cb}#learn small{display:block;text-align:center;margin-top:15px;font-size:12px;color:#fbe0ac}#ok{position:absolute;top:17px;right:16px}\n#stick{display:none;width:85px;height:85px;bottom:calc(var(--base) + 65px);left:var(--near);background:#13212152;border-radius:50%;border:1px solid #fff0ba62;touch-action:none;box-shadow:inset 0 0 16px #0210153d}\n#stick b{position:absolute;width:32px;height:32px;border:1px solid #fff1b782;background:#fff5db57;box-shadow:0 3px 11px #07171540;border-radius:50%}\n#stick i{position:absolute;top:9px;width:8px;height:8px;transform:rotate(45deg);border-top:2px solid #fff1bc8c;border-left:2px solid #fff1bc8c}\n:host(.at-sea) #stick{display:none}\n:host(.faint) .trim header,:host(.faint) .trim nav:not(:hover){opacity:.45}\n.trim header,.trim nav{transition:opacity .63s}\n@media(hover:hover){\n nav button:hover,#ok:hover,#list button:hover{background-color:#ead5a222;color:#ffdfa3}\n nav button.special:hover{color:#3f2811;background:#ffe8b1}\n nav button.glass:hover{border-color:#ffe3a081}\n}\n@media(pointer:coarse){#stick{display:flex}}\n@media(max-width:970px){\n :host{--near:max(15px,max(env(safe-area-inset-left),var(--outer-left,0px)));--far:max(15px,max(env(safe-area-inset-right),var(--outer-right,0px)));--base:max(15px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n #actions{bottom:calc(var(--base) + 58px)}\n #actions button{height:40px;font-size:12px;padding:0 15px}\n #how,#cue{bottom:calc(var(--base) + 110px)}\n}\n@media(max-width:625px){\n :host{--top:max(16px,max(env(safe-area-inset-top),var(--outer-top,0px)));--base:max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n header h2{font-size:19px}header p{font-size:10.5px;gap:6px;letter-spacing:.065em}header p i{width:12px}\n #optics,#walknav{padding:3px;gap:0}\n #optics{right:50%;transform:translateX(50%)}\n #walknav{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 51px)}\n #actions{bottom:calc(var(--base) + 105px)}\n #actions button{height:40px}\n #how,#cue{bottom:auto;top:calc(var(--top) + 62px);font-size:11px;letter-spacing:.04em;max-width:92vw;padding:6px 13px}\n #stick{bottom:calc(var(--base) + 152px);width:76px;height:76px}\n #list{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 107px);max-height:calc(100dvh - 217px);z-index:2}\n #list button{height:39px}\n}\n@media(max-height:550px){\n :host{--top:max(11px,max(env(safe-area-inset-top),var(--outer-top,0px)));--base:max(10px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n header h2{font-size:18px}header p{font-size:10px}nav button{height:32px;min-width:32px}#walknav,#optics{gap:0;padding:3px}\n #actions{bottom:calc(var(--base) + 48px)}#actions button{height:35px;padding:0 13px}\n #how,#cue{font-size:11px;bottom:auto;top:13px;max-width:48vw}\n #stick{width:71px;height:71px;bottom:calc(var(--base) + 53px)}\n #list{bottom:calc(var(--base) + 46px);max-height:calc(100dvh - 124px)}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n:host(.at-sea) #walknav hr{display:none}\n#how.hide{visibility:hidden;transition:opacity .3s,visibility 0s .32s}\n#pan:focus{outline:0}\n#list{z-index:3;overscroll-behavior:contain}\n@media(min-width:971px) and (max-width:1040px){\n #actions{gap:7px}#actions button{padding-inline:14px}#optics button{min-width:35px}\n}\n@media(max-width:625px){\n #actions{gap:7px}\n #actions button{padding:0 12px}\n #actions:has(#encounter:not([hidden])):has(#lotus:not([hidden])) button{padding:0 10px}\n}\n@media(max-width:375px){\n #actions:has(#encounter:not([hidden])):has(#lotus:not([hidden])){gap:5px}\n #actions button{gap:4px;letter-spacing:.066em}\n #actions #encounter svg{display:none}\n #actions #lotus i{gap:3px}\n #lotus em{width:5px;height:5px}\n #walknav{padding:2px}\n}\n@media(max-width:343px){\n #actions #boat svg{display:none}\n}\n@media(max-width:625px) and (max-height:550px){\n #actions{bottom:calc(var(--base) + 93px)}#stick{bottom:calc(var(--base) + 137px);width:61px;height:61px}\n #list{bottom:calc(var(--base) + 89px);max-height:calc(100dvh - 159px)}\n #how,#cue{top:calc(var(--top) + 50px);max-width:84vw}\n}\n\n#reel{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:linear-gradient(180deg,#07101b2b 0%,transparent 17%,transparent 77%,#030a172e 100%)}\n#reelnav{position:absolute;right:var(--far);bottom:var(--base);border-radius:24px;pointer-events:auto;display:flex;padding:4px;align-items:center;transition:opacity .66s}\n#reelnav button{height:36px;min-width:39px;border-radius:22px;font-size:12px;letter-spacing:.1em}\n#reelnav button:hover{background:#e6cb8d29;color:#ffdda1}#reelnav #free{color:#ffdfa6;padding:0 12px}\n#reelnav #free:before{content:\"\";height:13px;width:1px;background:#eddec451;position:relative;left:-10px}\n#reelnav svg{width:17px;height:17px}\n#slug{position:absolute;bottom:calc(var(--base) + 15px);left:calc(var(--near) + 16px);opacity:0;text-shadow:0 1px 12px #120e18,0 1px 3px #100e12;transition:opacity .9s,transform 1.95s;transform:translateY(8px)}\n#slug div{display:flex;gap:10px;align-items:center;font-weight:500;color:#ffdb96;letter-spacing:.19em;font-size:12px}\n#slug i{width:22px;height:1px;background:linear-gradient(90deg,transparent,#e6b75d)}\n#slug i:last-child{transform:rotate(180deg)}\n#slug b{width:5px;height:5px;transform:rotate(45deg);background:#ffce79}\n#slug h3{font:600 clamp(28px,3vw,42px)/1.42 var(--title);letter-spacing:.194em;margin-top:5px}\n#reel.asleep #reelnav:not(:hover){opacity:.16}\n#reel.asleep #running{opacity:.39}\n#running{position:absolute;bottom:max(7px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));left:var(--near);right:var(--far);height:2px;background:#f6e4ba22;transition:opacity 1.2s}\n#running i{display:block;height:100%;background:#ffdb8cd4;width:100%;transform-origin:0 0;transform:scaleX(0)}\n#pitchmark{position:absolute;top:var(--top);left:50%;transform:translateX(-50%);padding:7px 18px;border-radius:22px;font-size:12px;background:#0c1f28b5;letter-spacing:.06em;max-width:86vw;width:max-content;text-align:center;color:#ffeac4}\n#reel.hush{opacity:0}#reel.hush *{pointer-events:none}\n#slug.appear{opacity:1;transform:translateY(0)}\n@media(max-width:665px){\n #reelnav{right:50%;transform:translateX(50%);bottom:calc(var(--base) + 9px)}\n #slug{bottom:calc(var(--base) + 87px);left:26px}\n #slug div{font-size:10px}\n}\n@media(max-height:400px){#reelnav button{height:31px;min-width:32px}#slug h3{font-size:24px}#slug div{font-size:9px}}\n\n/* A single, local prompt at the edge of the view. */\n#way{padding:0 11px 0 7px;color:#ffe3a6}\n#way svg{width:17px}\n#way[data-leading]{background:#ffde962c}\n#waypoints,#nearby,#companion,#progress{pointer-events:auto;box-shadow:0 8px 26px #030d1f42,inset 0 0 0 1px #fff1bc0b}\n#waypoints{bottom:calc(var(--base) + 58px);left:var(--near);width:min(305px,92vw);max-height:calc(100dvh - 154px);overflow:auto;overscroll-behavior:contain;padding:10px;border-radius:20px;z-index:4}\n#waypoints p{font:600 17px/1.5 var(--title);letter-spacing:.1em;color:#ffe6ad;padding:5px 10px 9px;margin-bottom:3px;border-bottom:1px solid #ffe5b128}\n#waypoints button{width:100%;padding:10px 8px;border-radius:13px;text-align:left;gap:11px;justify-content:flex-start}\n#waypoints button span{display:grid;gap:4px}\n#waypoints svg,#via svg{color:#ffd48c}\n#waypoints button svg:last-child{margin-left:auto;width:16px}\n#waypoints strong{font:550 14px/1.5 \"PingFang SC\",sans-serif}\n#waypoints small,#remains,#whoJob{color:#eadfc9cc;font-size:11px;letter-spacing:.06em}\n#companion,#nearby,#progress{display:flex;align-items:center;justify-content:center;left:50%;transform:translateX(-50%);gap:11px;border-radius:26px;white-space:nowrap;max-width:calc(100vw - 22px);width:max-content;letter-spacing:.075em}\n#nearby,#progress{bottom:calc(var(--base) + 63px);padding:5px 6px 5px 16px}\n#nearby{animation:signIn .24s ease-out both}\n@keyframes signIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0 0}}\n#via,#options{display:flex;align-items:center;justify-content:center;gap:7px}\n#via{font-size:12px;color:#ffe7b4}\n#via svg{width:17px}\n#options button,#stopWay,#meet{height:36px;border-radius:21px;padding:0 13px;font-size:13px;font-weight:530;color:#ffe0a8;border:1px solid #f7cf8452;background:#f8c26514}\n#options svg,#meet svg{width:15px}\n#options button:first-child,#meet{color:#402c19;background:linear-gradient(128deg,#fff0bf,#f1bf71);text-shadow:none;box-shadow:inset 0 1px #ffe5a7}\nkbd{font:600 11px/17px system-ui;border:1px solid #784b2680;border-radius:5px;width:18px}\n#roadDismiss,#unfocus{width:32px;height:34px;border-radius:18px;color:#ffe9bf}\n#progress{padding-left:19px;font-size:13px}\n#progress i{width:7px;height:7px;transform:rotate(45deg);background:#ffd68e;box-shadow:0 0 11px #ffda9e}\n#companion{bottom:calc(var(--base) + 68px);padding:9px 9px 9px 22px;gap:14px;border-radius:21px;min-height:66px}\n#companion>div{display:grid;gap:1px;min-width:78px;white-space:normal;overflow-wrap:anywhere}\n#whoName{font:600 19px/1.35 var(--title);letter-spacing:.12em}\n#whoJob:empty{display:none}\n#meet{height:39px;font-size:14px;padding-left:18px}\n:host(.meeting) #actions,:host(.meeting) #how,:host(.meeting) #cue,.trim:has(#waypoints:not([hidden])) :is(#actions,#how,#stick),.trim:has(#list:not([hidden])) :is(#actions,#stick,#companion),.trim:has(#progress:not([hidden])) :is(#encounter,#how),.trim:has(#nearby:not([hidden])) :is(#how,#cue){display:none}\n#waypoints button:hover,#roadDismiss:hover,#unfocus:hover,#stopWay:hover{background:#f8cf8526}\n#options button:hover,#meet:hover{filter:brightness(1.11)}\n@media(max-width:1150px){\n #actions{bottom:calc(var(--base) + 58px)}\n #nearby,#progress,#how,#cue{bottom:calc(var(--base) + 113px)}\n #companion{bottom:calc(var(--base) + 60px)}\n}\n@media(max-width:690px){\n #waypoints{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 109px);max-height:calc(100dvh - 209px)}\n #way{padding:0 9px 0 6px}\n #walknav{white-space:nowrap;font-size:12px}\n #here{padding:0 5px;font-size:12px}\n #cruise{padding:0 7px}\n #walknav button{gap:4px;min-width:31px}\n #optics{right:50%;transform:translateX(50%)}\n #walknav{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 51px)}\n #actions{bottom:calc(var(--base) + 106px)}\n #nearby,#progress,#how,#cue{bottom:auto;top:calc(var(--top) + 63px)}\n #companion{bottom:calc(var(--base) + 107px);padding:7px 7px 7px 17px;gap:9px;min-height:56px}\n #whoName{font-size:17px}\n #whoJob{font-size:10px}\n #nearby{flex-wrap:wrap;border-radius:19px;padding:7px 11px 10px;min-width:222px;gap:6px}\n #via{width:100%;font-size:11px;line-height:20px}\n #roadDismiss{position:absolute;right:2px;top:0;height:29px}\n #options button{font-size:12px;padding:0 12px}\n #stick{bottom:calc(var(--base) + 154px)}\n :host(.meeting) #stick{bottom:calc(var(--base) + 179px)}\n #list{left:50%;transform:translateX(-50%);bottom:calc(var(--base) + 108px)}\n}\n@media(max-width:380px){\n #way span,#here .caret{display:none}\n #way{padding:0 7px}\n #meet{padding:0 10px}\n #walknav button{min-width:29px}\n}\n@media(max-height:550px) and (min-width:691px){\n #nearby,#progress,#how,#cue{top:var(--top);bottom:auto;max-width:calc(100vw - 406px)}\n #nearby{padding:3px 4px 3px 10px;gap:6px}\n #via span{display:none}\n #waypoints{max-height:calc(100dvh - 108px);bottom:calc(var(--base) + 47px)}\n #waypoints button{padding:6px}\n #companion{bottom:calc(var(--base) + 49px);min-height:46px;padding-block:4px}\n #whoName{font-size:16px}\n}\n@media(max-height:550px) and (max-width:690px){\n #waypoints{bottom:calc(var(--base) + 98px);max-height:calc(100dvh - 125px)}\n #nearby,#progress{top:calc(var(--top) + 49px)}\n #stick{bottom:calc(var(--base) + 104px)}\n}\n\n#overture{position:absolute;inset:0;cursor:default;touch-action:manipulation;background:\n radial-gradient(ellipse 49% 68% at 15% 51%,#06102781,transparent),\n linear-gradient(90deg,#06112678 0%,#0811262e 35%,transparent 58%),\n linear-gradient(180deg,#050c1f3b 0%,transparent 17%,transparent 78%,#040c1c3f)}\n#frontnav{position:absolute;right:var(--far);top:var(--top);display:flex;gap:9px}\n#frontnav button{height:41px;font-size:13px;letter-spacing:.135em;gap:8px;border-radius:40px;color:var(--paper);background:#10233392;padding:0 16px}\n#frontnav #frontsound{width:41px;padding:0}\n#frontnav svg{width:17px;height:17px;color:#f1d7a3}\n#verse{position:absolute;left:7.3%;top:48%;width:max-content;text-align:center;transform:translateY(-50%);isolation:isolate;filter:drop-shadow(0 3px 12px #030a2470)}\n#verse h1{font:600 clamp(48px,min(6.15vw,10vh),112px)/1.3 var(--title);letter-spacing:.116em;margin:.055em 0 0 .116em;color:#fffae9;text-shadow:0 0 .34em #ffdea426,0 2px 6px #0c132882}\n#lampmark{display:flex;justify-content:center;align-items:center;color:#ffdfa3;gap:13px;filter:drop-shadow(0 1px 5px #ffcc6029)}\n#lampmark svg{width:clamp(74px,min(8.5vw,13vh),158px);height:auto;stroke-width:1.3}\n#lampmark i{display:block;width:23%;height:1px;background:linear-gradient(to right,transparent,#e0bf79d9);margin-top:7%}\n#lampmark i:last-child{transform:rotate(180deg)}\n#nights{font:500 clamp(12px,min(1.12vw,2.02vh),19px)/1.6 var(--title);letter-spacing:.17em;color:#ffdfa5;display:flex;align-items:center;justify-content:center;gap:.9em;margin-top:.72em;padding-left:.15em;text-shadow:0 1px 5px #010613}\n#nights i{display:block;transform:rotate(45deg);width:.25em;height:.25em;background:#ffdf95}\n#frontactions{display:flex;align-items:center;justify-content:center;gap:clamp(14px,1.18vw,24px);margin-top:clamp(24px,5vh,58px)}\n#frontactions button{border-radius:60px;height:clamp(46px,5.97vh,62px);letter-spacing:.095em;padding:0 clamp(17px,1.64vw,37px);font-size:clamp(14px,1.01vw,19px);gap:.58em}\n#frontactions #embark{background:linear-gradient(135deg,#ffebbe,#f9cf82);color:#493118;box-shadow:inset 0 0 0 1px #fff0be,0 3px 22px #ffc95638}\n#embark b{font-weight:600;letter-spacing:.14em;white-space:nowrap}\n#embark svg{width:1em;height:1em}\n#embark span{font-size:.8em;letter-spacing:.04em;color:#674729;border-left:1px solid #83532170;padding-left:.78em;line-height:1;white-space:nowrap}\n#ramble{background:#07192f8a;border:1px solid #eee3ce87;color:#fff2d6;backdrop-filter:blur(12px);white-space:nowrap}\n#frontactions #ramble svg{width:1.18em;height:1.18em;color:#ffdc9d}\n@media(hover:hover){\n #frontactions button:hover{transform:translateY(-2px)}\n #frontactions #embark:hover{box-shadow:0 0 28px #ffc86f7a;background:#ffe5a8}\n #frontactions #ramble:hover,#frontnav button:hover{background:#57442bca;color:#ffeba1}\n}\n@media(min-width:830px) and (max-aspect-ratio:13/10){#verse{left:5.1%}}\n@media(max-aspect-ratio:1/1){\n #overture{background:linear-gradient(180deg,#080c1c1c,transparent 39%,#070f2724 51%,#040d22e6 100%)}\n #verse{left:50%;top:auto;bottom:max(10vh,calc(44px + max(env(safe-area-inset-bottom),var(--outer-bottom,0px))));transform:translateX(-50%)}\n #verse h1{font-size:clamp(43px,11.9vw,85px);text-shadow:0 2px 15px #01122a}\n #lampmark svg{width:clamp(67px,18.3vw,120px)}\n #nights{font-size:clamp(11px,2.99vw,18px);letter-spacing:.107em}\n #frontactions{gap:12px;margin-top:clamp(25px,4.15vh,42px)}\n #frontactions button{height:47px;font-size:14px;padding:0 19px}\n}\n@media(max-width:370px),(max-height:495px){\n #frontactions{gap:11px;margin-top:22px}\n #frontactions button{height:39px;font-size:13px;gap:7px;padding:0 13px}\n #frontnav button{height:35px;padding:0 11px;font-size:12px}\n #frontnav #frontsound{width:35px}\n #frontnav svg{width:16px;height:16px}\n #verse h1{font-size:42px}\n #nights{letter-spacing:.072em;font-size:11px}\n #lampmark svg{width:62px}\n}\n@media(max-height:495px) and (min-aspect-ratio:1/1){#verse{left:5%;top:51%}}\n@media(max-width:302px),(max-height:322px){#embark span{display:none}#lampmark{display:none}}\n@media (prefers-reduced-motion:no-preference){\n #verse>*{animation:constellation .96s cubic-bezier(.3,.75,.24,1) backwards}\n #lampmark{animation-name:lampfade}@keyframes lampfade{from{opacity:0}to{opacity:1}}\n #verse h1{animation-delay:.114s}#nights{animation-delay:.28s}#frontactions{animation-delay:.41s}\n #lampmark g{animation:twinkle 2.7s ease-in-out infinite alternate}\n @keyframes constellation{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:none}}\n @keyframes twinkle{from{opacity:.38}to{opacity:1}}\n}\n\n:host(.starStart) .trim,:host(.inGame) .trim,:host(.companions) .trim{visibility:hidden;opacity:0}\n:host(.starStart) .trim *,:host(.inGame) .trim *,:host(.companions) .trim *{pointer-events:none!important}\n#friendsDock{display:flex;align-items:center;gap:7px;left:var(--near);top:calc(var(--top) + 68px);pointer-events:auto;z-index:1}\n:host(.meeting) #friendsDock,.trim:has(:is(#list,#waypoints):not([hidden])) :is(#friendsDock,#skySpeech,#arrival){visibility:hidden}\n#friendsDock button{border-radius:32px;height:40px;min-width:40px;font-size:12px;position:relative}\n#pair{padding:0 12px 0 6px}\n#pair[data-filled=\"0\"]{padding-inline:14px}\n#pair svg{width:15px;color:var(--sun)}\n.rowFaces,.rowFaces i,#slots,.slot{display:flex;align-items:center}\n.rowFaces i{border-radius:50%;background:#32474b;box-shadow:0 0 0 1px #ceb67b7a;overflow:hidden}\n.rowFaces i+i{margin-left:-5px}\n.rowFaces:empty,#sealCount:empty{display:none}\n#heads canvas,#welcomePals canvas,.velvet canvas,.pickOne img{image-rendering:pixelated}\n#sealCount{position:absolute;background:#ffdc8d;color:#243638;width:16px;height:16px;border-radius:9px;line-height:16px;right:-2px;top:-3px;font:600 11px/16px system-ui}\n#skySpeech{top:calc(var(--top) + 14px);left:50%;transform:translateX(-50%);border:1px solid #ffebb93d;max-width:min(480px,55vw);width:max-content;display:flex;align-items:baseline;gap:12px;line-height:1.65;letter-spacing:.05em;color:#fff7df;padding:11px 20px;background:#0b1923db;border-radius:19px;text-align:left;text-shadow:0 1px 4px #061b24;box-shadow:0 5px 26px #0003;animation:lineUp .35s ease both;pointer-events:none}\n#skySpeech b{color:var(--sun);font-weight:550;flex:none}\n#arrival{top:23%;left:50%;transform:translateX(-50%);width:max-content;display:flex;align-items:center;justify-content:center;gap:18px;color:#fff5d9;text-shadow:0 2px 9px #081620,0 1px 25px #081620,0 1px 4px #081620;font:600 clamp(21px,3vw,34px)/1.45 var(--title);letter-spacing:.22em;animation:risePlace 3.1s ease both}\n#arrival i{display:block;width:52px;height:1px;background:linear-gradient(90deg,transparent,#ffe7a9)}\n#arrival i:last-child{transform:scaleX(-1)}\n#together{border-radius:22px;padding:0 14px;height:38px;font-size:13px}\n/* A clear view of the whale stays open on the right. */\n#beginStory{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,#040e21e8 0%,#091932a6 24%,#07122822 47%,transparent 66%),linear-gradient(0deg,#040e2199,transparent 27%,transparent 84%,#040e2144);animation:faint .68s ease;--edge:clamp(30px,6vw,120px)}\n#introType{position:relative;padding-left:var(--edge);align-self:flex-start;display:flex;flex-direction:column;align-items:flex-start;color:#fff0ca;text-shadow:0 3px 27px #04152b,0 1px 4px #09152c;animation:emerge 1.12s ease both}\n#introTop{display:flex;justify-content:space-between;position:absolute;inset:var(--top) var(--far) auto var(--near);align-items:center;gap:16px}\n#introTop>span{display:flex;align-items:center;gap:10px;font-size:12px;color:#f5dbac;letter-spacing:.25em;text-shadow:0 1px 5px #041b29}\n#introTop i{width:7px;height:7px;border:1px solid #ffda93;transform:rotate(45deg);margin-left:8px;box-shadow:inset 0 0 0 1px #142233,0 0 13px #ffd993;background:#ffdf9e}\n#earlySound{width:46px;height:46px;border-radius:50%;background:#09183280}\n.skySigil{width:157px;height:auto;stroke-width:1.22;color:#f9cd87;filter:drop-shadow(0 1px 8px #ffb75866)}\n#introType h1{font:600 clamp(48px,6.8vw,112px)/1.38 var(--title);margin:12px 0 8px -.035em;letter-spacing:.107em;white-space:nowrap}\n#introType p{font:400 clamp(14px,1.32vw,19px)/1.7 var(--title);color:#fff3cf;letter-spacing:.13em}\n#welcomePals{display:flex;align-items:center;gap:20px;padding:clamp(22px,5vh,56px) 0 19px;font-size:13px}\n#welcomePals button{letter-spacing:.09em;text-shadow:0 1px 5px #0c161d;color:var(--paper)}\n#welcomePals canvas{border-radius:50%;background:#10213280;border:1px solid #f9ce886e;box-shadow:0 2px 12px #06132290}\n.startButtons{display:flex;gap:13px}\n.startButtons button{font-size:15px;height:50px;padding:0 26px;border-radius:32px;letter-spacing:.125em;gap:13px;white-space:nowrap}\n.startButtons .special{font-weight:600;padding-inline:29px;box-shadow:0 0 21px #ffcc7f22,inset 0 1px #fff5cd}\n.startButtons .glass{background:#142239a8;border-color:#f1d69c77}\n#introFoot{position:absolute;bottom:calc(var(--base) + 6px);left:var(--edge);display:flex;align-items:center;gap:15px;color:#eae7dacc;font-size:12px;letter-spacing:.116em;text-shadow:0 2px 6px #071325}\n#introFoot i{height:3px;width:3px;border-radius:50%;background:#ffdc96b8}\n.velvet{position:absolute;inset:0;z-index:7;display:grid;place-items:center;background:#06152488;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);padding:var(--top) var(--far) var(--base) var(--near);animation:faint .17s ease both;--line:#e5c98938;--muted:#becdc8;--tint:#eed297}\n.velvet article{background:radial-gradient(ellipse at top right,#31424588,transparent 65%),linear-gradient(135deg,#102433fa,#101f2dfc);border:1px solid #e5c98961;border-radius:26px;width:min(880px,100%);max-height:100%;padding:25px 29px;box-shadow:0 24px 92px #031422a8,inset 0 0 0 5px #172b38,inset 0 0 0 6px #e7d49810;min-height:0;min-width:0;overflow:hidden;animation:emerge .28s ease both}\n.velvet header,.velvet footer,.journalActions,#activity header{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.velvet header{grid-area:h}\n.velvet header small,#actMark{display:block;color:var(--sun);font-size:11px;letter-spacing:.19em}\n.velvet h2{letter-spacing:.14em;font:600 27px/1.4 var(--title)}\n.xBtn{height:38px;width:38px;border-radius:100%;border:1px solid #ffedb733;background:#c5eafa07}\n.velvet footer{grid-area:f;padding-top:17px;border-top:1px solid var(--line)}\n.velvet :where(footer,.journalActions,#personActions) button{height:41px;padding:0 22px;border-radius:30px}\nbutton:disabled{opacity:.44;cursor:default}\n#buddies article{display:grid;height:min(682px,100%);grid-template-columns:minmax(0,1.54fr) minmax(234px,1fr);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:\"h h\" \"a b\" \"f f\";gap:17px 26px}\n#slots{margin-left:auto;gap:9px;margin-right:15px}\n#slots button{width:46px;height:46px;border:1px dashed #e4c07861;border-radius:50%;background:#0a1a2866;overflow:hidden;color:#f5d69d;font-size:20px}\n#slots button:has(canvas){border-style:solid;background:#ab865d2e}\n.leftBook{grid-area:a;display:flex;flex-direction:column;gap:13px;min-height:0;min-width:0}\n.findFriend{display:flex;align-items:center;padding:0 16px;gap:12px;min-height:41px;border-radius:14px;background:#040e1870;border:1px solid #e5d6ad22;box-sizing:border-box}\n.findFriend svg{color:#dbd4ba;width:16px}\n#findFriend{background:none;outline:none;color:var(--paper);border:0;width:0;flex:1;min-width:0;font:14px/1.3 inherit;line-height:1.4;font-family:inherit;font-size:14px;user-select:text;-webkit-user-select:text}\n.findFriend:focus-within{border-color:#e6ca85a1}\n#findFriend::placeholder,.findFriend small{color:#b0bfbd;letter-spacing:.09em;font-weight:400}\n#gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(69px,1fr));grid-auto-rows:max-content;align-content:start;gap:6px;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#928568 #07182344;touch-action:pan-y;min-height:0;padding:1px 3px 4px 0;overscroll-behavior:contain;flex:1}\n#gallery button{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;min-width:0;overflow:hidden;text-align:center;border-radius:13px;color:#edecde;font-size:12px;border:1px solid #bcd7da0f;background:linear-gradient(25deg,#a4cbe906,#bbcbbf12);height:81px;padding:0 3px;position:relative}\n#gallery button[aria-current=true]{border-color:#f5d89f;box-shadow:inset 0 0 17px #ffd27f17;background:#e6ac5326;color:var(--sun)}\n#gallery button[aria-pressed=true]::before{content:\"\";width:6px;height:6px;position:absolute;top:8px;right:8px;background:var(--sun);box-shadow:0 0 8px var(--sun);transform:rotate(45deg)}\n#gallery i{width:48px;display:flex;justify-content:center;overflow:hidden}\n#gallery span{white-space:nowrap;width:100%;overflow:hidden;text-overflow:ellipsis;letter-spacing:.035em}\n#gallery.none:after{content:\"换个名字试试\";grid-column:1/-1;text-align:center;color:var(--muted);font-size:13px;padding-top:24px}\n.rightBook{grid-area:b;display:flex;align-items:center;flex-direction:column;justify-content:space-between;min-width:0;min-height:0;padding:7px 10px 14px;background:radial-gradient(ellipse at 50% 25%,#4b9f9a3b,transparent 58%),linear-gradient(#86dbda0d,#10253400);border:1px solid #d4e7e216;border-radius:17px;gap:9px;overflow:auto;touch-action:pan-y}\n#stand{position:relative;flex:1;min-height:86px;width:100%;display:flex;align-items:center;justify-content:center;padding:0;overflow:hidden}\n#stand:before{content:\"✦   ✧\";color:#ffe49f88;letter-spacing:4em;position:absolute;top:17%;left:3%;right:3%;font:20px/1 var(--title);transform:rotate(19deg);text-shadow:74px -16px 4px #fff9cc66}\n#standee{position:absolute;width:auto;height:min(100%,222px);max-width:118%;object-fit:contain;animation:floatPals 4.8s ease-in-out infinite;filter:drop-shadow(0 7px 5px #0004)}\n#stand .floor{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:49%;height:9%;border-radius:50%;border:1px solid #d8c98d33;background:#00101942}\n.friendBio{width:100%;padding:0 9px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:9px}\n.friendName{display:flex;align-items:baseline;justify-content:center;gap:9px;flex-wrap:wrap}\n#friendName{font:600 24px/1.3 var(--title);letter-spacing:.09em}\n#friendJob,#wardrobe small{color:#dec891;font-weight:400;letter-spacing:.12em;font-size:12px}\n#wardrobe{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}\n#wardrobe button{font-size:12px;border-radius:18px;border:1px solid var(--line);height:27px;padding:0 10px;letter-spacing:.05em;color:#cedcda}\n#wardrobe button[aria-pressed=true]{background:#fbe2ae28;color:var(--sun);border-color:#e9cd8b7a}\n#friendWords{font-size:14px;line-height:1.7;letter-spacing:.055em;min-height:48px;color:#e4e8df}\n#personActions{display:flex;justify-content:center;gap:9px;width:100%}\n#personActions button{font-size:13px;padding:0 17px}\n#unpair{margin-right:auto;padding-left:2px;color:#c3ccc6;font-size:13px}\n#letsGo{min-width:142px}\n#portraitTogether{color:#eed198}\n#journal article{width:min(629px,100%);display:flex;flex-direction:column;gap:16px}\n#journalList{overflow:auto;min-height:0;overscroll-behavior:contain;touch-action:pan-y}\n#journalList button{position:relative;padding:13px 10px 13px 2px;gap:14px;width:100%;text-align:left;border-bottom:1px solid #ffda931e;letter-spacing:.04em;justify-content:flex-start}\n#journalList i{width:38px;height:38px;border:1px solid #fff2cf33;border-radius:50%;display:grid;place-items:center;color:#f1cd88aa;flex:none}\n#journalList .signed i{border:2.6px double #efa777cf;background:#923e292e;color:#ffba8e;font:600 21px/1 var(--title);transform:rotate(-12deg);border-radius:12px}\n#journalList strong{display:block;letter-spacing:.06em;font:600 16px/1.55 var(--title)}\n#journalList small{display:block;color:var(--muted);letter-spacing:.04em;font-size:12px;line-height:1.56;margin-top:3px}\n#journalList span{margin-left:auto;font-size:12px;color:var(--sun);flex:none}\n#journalLine{font-size:13px;color:#efd4a0;line-height:1.6}\n.journalActions{justify-content:center}\n#memo article{display:flex;align-items:center;justify-content:center;gap:13px;flex-direction:column;width:max-content;max-width:100%;padding:16px;border-radius:18px}\n#memo article>div{max-width:100%;min-height:0;display:grid;place-items:center}\n#memo #film{display:block;max-width:100%;width:auto;max-height:calc(100dvh - var(--top) - var(--base) - 110px);height:auto;object-fit:contain;image-rendering:auto;user-select:auto;-webkit-user-select:auto;touch-action:manipulation}\n#memo footer{padding:0;border:0;justify-content:center;gap:10px}\n#activity{position:absolute;z-index:6;bottom:max(var(--base),5vh);left:50%;transform:translateX(-50%);width:min(438px,calc(100% - var(--near) - var(--far)));border-radius:23px;padding:17px 24px 22px;box-shadow:0 24px 68px #020a1988,inset 0 0 0 4px #e3cf9b05;background:linear-gradient(145deg,#152c3de5,#0f1e2ff0);backdrop-filter:blur(19px);-webkit-backdrop-filter:blur(19px);border-color:#f7d99b63;animation:lineUp .37s ease both;text-align:center}\n#activity header{margin-bottom:2px}\n#stopGame{height:30px;width:30px}\n#stopGame svg{width:15px}\n#actName{font:600 25px/1.46 var(--title);letter-spacing:.11em;color:#fff4db}\n#actText{font-size:14px;line-height:1.6;letter-spacing:.06em;margin-top:7px;color:#f9e8c9}\n#choices,#actSteps{display:flex;align-items:stretch;justify-content:center;gap:10px;margin-top:18px}\n#choices:empty,#actSteps:empty{display:none}\n#actSteps i{height:4px;width:23px;border-radius:4px;background:#ffe9b533;transition:background .16s}\n#actSteps .lit{background:#ffd08a;box-shadow:0 0 10px #ffd89083}\n.pickOne{border-radius:15px;flex:1;min-width:0;min-height:56px;border:1px solid #ffdd9738;background:linear-gradient(#49666974,#49666925);font-size:15px;display:flex;flex-direction:column;padding:11px 5px;letter-spacing:.085em;transform-origin:50% top;gap:5px}\n.pickOne img{width:39px;height:39px}\n.pickOne svg{height:33px;width:33px;stroke-width:1.42}\n.pickOne.note0{color:#b6f7ee;background:linear-gradient(#28626f77,#20576832);border-color:#b0ffe15c}\n.pickOne.note1{color:#ffdf98;background:linear-gradient(#996f3677,#b6854826);border-color:#ffd2846e}\n.pickOne.note2{color:#dccaff;background:linear-gradient(#6759986e,#4d377533);border-color:#d2abff63}\n#activity[data-kind=\"SUPPER\"] .pickOne{font-size:13px}\n#fireflies{position:absolute;inset:0;z-index:5;overflow:hidden;touch-action:none;background:radial-gradient(ellipse at 50% 38%,#04233908,#030d2399)}\n#fireflies[data-kind=\"star\"]{background:linear-gradient(0deg,#08132840,#08132844 66%,#050c24a8)}\n#fireflies>svg{position:absolute;inset:0;width:100%;height:100%;display:block;stroke-width:.25;stroke:#fbf0be;filter:drop-shadow(0 0 5px #ffe394)}\n#fireflies button{border-radius:50%;position:absolute;width:68px;height:68px;display:grid;place-items:center;margin:-34px 0 0 -34px;outline-offset:-7px;background:radial-gradient(circle,#66c5ee36,transparent 70%);color:#89cbff}\n#fireflies button svg{width:24px;height:24px;fill:currentColor;stroke:currentColor;filter:drop-shadow(0 0 11px #8cddff)}\n#fireflies button.active,#fireflies button.link{background:radial-gradient(circle,#ffca697d,transparent 69%);color:#ffffcd;opacity:1}\n#fireflies .active svg{width:32px;height:32px;filter:drop-shadow(0 0 10px #ffb945)}\n#fireflies button.active:after,#fireflies b{content:\"\";display:block;position:absolute;inset:6px;border-radius:50%;border:1px solid #ffe287cc;animation:beckon 1.83s ease infinite}\n#fireflies[data-kind=\"fly\"] button{background:radial-gradient(closest-side,#faffaa 3%,#f9ff80a1 19%,#d5ff4936 53%,transparent);animation:flyLight 4.5s ease-in-out infinite alternate}\n#fireflies i{display:block;border-radius:50%;background:#ffffb9;box-shadow:0 0 7px #fffede,0 0 19px #fffda9;width:12px;height:14px}\n#fireflies em,#fireflies em:after{position:absolute;display:block;width:16px;height:8px;background:#ffffd4ce;border-radius:100%;content:\"\"}\n#fireflies em{transform:translate(-9px,-6px) rotate(34deg)}\n#fireflies em:after{transform:translate(14px,-10px) rotate(-68deg)}\n#fireflies[data-kind=\"fly\"] button:disabled{opacity:0;pointer-events:none}\n@keyframes faint{from{opacity:0}to{opacity:1}}\n@keyframes lineUp{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}\n@keyframes risePlace{0%{opacity:0;transform:translate(-50%,11px)}18%,68%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-5px)}}\n@keyframes emerge{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:translateY(0)}}\n@keyframes flyLight{0%{transform:translate(-12px,2px)}35%{transform:translate(15px,-19px)}70%{transform:translate(22px,-5px)}100%{transform:translate(-4px,-28px)}}\n@keyframes beckon{0%{opacity:.97;transform:scale(.56)}100%{opacity:0;transform:scale(1.27)}}\n@keyframes floatPals{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}\n@media(hover:hover){\n .velvet button:not(:disabled):hover,#friendsDock button:hover,.startButtons button:hover,.pickOne:hover,#earlySound:hover{filter:brightness(1.15);border-color:#ffde93b3}\n #gallery button:hover,#journalList button:hover,.xBtn:hover{background-color:#ffe2b410}\n #welcomePals button:hover{color:#ffdc8b;transform:translateY(-2px)}\n}\n@media(max-width:930px){\n #skySpeech{max-width:45vw;top:var(--top);font-size:13px;gap:10px}\n #buddies article{gap:13px 15px;grid-template-columns:minmax(0,1.44fr) minmax(224px,1fr);padding:19px 20px}\n .startButtons button,.startButtons .special{height:46px;font-size:14px;padding:0 21px}\n}\n@media(max-width:740px),(max-aspect-ratio:9/10){\n #friendsDock{top:calc(var(--top) + 54px);gap:6px}\n #friendsDock button{height:36px;min-width:36px;font-size:11px}\n #pair{gap:5px;padding:0 9px 0 5px}\n #heads canvas{max-width:26px;max-height:26px}\n #friendsDock #pairName:not(:first-child){letter-spacing:.025em}\n #skySpeech{top:calc(var(--top) + 104px);max-width:calc(100vw - 38px);padding:10px 15px;line-height:1.55}\n #arrival{top:32%;gap:10px}#arrival i{width:30px}\n #companion{gap:7px}\n #companion>div{min-width:63px}\n #together{font-size:12px;padding:0 9px;height:34px}\n #activity{padding:13px 16px 18px;border-radius:20px;bottom:calc(var(--base) + 13px)}\n #choices{gap:7px}\n .pickOne{font-size:14px;letter-spacing:.04em}\n #actText{font-size:13px}\n #actName{font-size:22px}\n #actMark{font-size:10px}\n #memo footer button{padding:0 15px;font-size:13px}\n}\n@media(max-width:680px) and (orientation:portrait),(max-aspect-ratio:9/10){\n #beginStory{justify-content:flex-end;align-items:center;background:linear-gradient(0deg,#040c20f6 0%,#071731ca 26%,#07172b12 61%,transparent 80%,#071a344f)}\n #introType{align-self:center;padding:0 10px;align-items:center;margin-bottom:calc(var(--base) + max(54px,7vh));text-align:center}\n #introType h1{font-size:clamp(42px,12.6vw,69px);margin:6px -.15em 4px 0;letter-spacing:.15em}\n #introType p{font-size:14px;letter-spacing:.083em}\n .skySigil{width:125px}\n #introTop span{font-size:11px}\n #earlySound{width:40px;height:40px}\n #welcomePals{gap:18px;padding:18px 0 16px}\n .startButtons{gap:11px}\n .startButtons button,.startButtons .special{font-size:14px;letter-spacing:.08em;height:46px;padding:0 20px;gap:8px}\n #introFoot{left:0;right:0;justify-content:center;font-size:11px;gap:11px}\n}\n@media(max-width:680px) and (min-height:521px){\n .velvet{padding:max(12px,max(env(safe-area-inset-top),var(--outer-top,0px))) 10px max(12px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n .velvet article,#buddies article{padding:16px 15px;gap:13px;border-radius:20px}\n #buddies article{height:min(780px,100%);grid-template-columns:minmax(0,1fr);grid-template-areas:\"h\" \"a\" \"b\" \"f\";grid-template-rows:auto minmax(70px,1fr) auto auto}\n .velvet h2{font-size:22px}\n .velvet header small{font-size:10px}\n #slots{margin-right:3px;gap:5px}\n #slots button{width:41px;height:41px}\n .leftBook{gap:9px}\n .findFriend{min-height:38px}\n #findFriend{font-size:16px}\n #gallery{grid-template-columns:repeat(auto-fill,minmax(57px,1fr));gap:4px}\n #gallery button{font-size:11px;gap:3px;height:70px}\n #gallery canvas{max-height:43px;max-width:43px}\n .rightBook{display:grid;grid-template-columns:minmax(74px,32%) minmax(0,1fr);grid-template-rows:max-content auto;gap:8px 2px;padding:10px 6px;overflow:visible}\n #stand{grid-row:1/3;align-self:stretch;height:100%}\n #standee{max-width:143%}\n .friendBio{gap:6px;text-align:left;align-items:flex-start;padding:0 2px}\n #friendName{font-size:19px}\n #friendJob,#wardrobe small{font-size:11px}\n .friendName,#wardrobe{justify-content:flex-start;gap:5px}\n #wardrobe button{padding-inline:7px;height:25px;font-size:11px}\n #friendWords{min-height:39px;font-size:12px;line-height:1.56;letter-spacing:.02em}\n #personActions{justify-content:flex-start}\n #personActions button{height:34px;font-size:12px;padding:0 12px}\n .velvet footer{padding-top:12px;gap:8px}\n .velvet footer button,.velvet .journalActions button{padding-inline:13px;font-size:13px;height:39px}\n #unpair{padding:0 3px;font-size:12px}\n #letsGo{min-width:93px}\n #portraitTogether{padding:0 7px}\n #journalList button{gap:10px;padding:13px 0}\n #journalList strong{font-size:14px}\n #journalList small{font-size:12px}\n #journalList span{font-size:11px}\n #journalLine{font-size:12px}\n}\n@media(max-height:555px){\n #beginStory{--edge:6vw}\n #introType h1{font-size:clamp(36px,6vw,56px);margin-block:3px}\n #introTop span,.skySigil{display:none}\n #introTop{justify-content:flex-end}\n #earlySound{height:36px;width:36px}\n #introType p{font-size:13px}\n #welcomePals{padding:14px 0}\n #introFoot{bottom:12px;font-size:10px}\n .startButtons button,.startButtons .special{font-size:13px;height:40px;padding-inline:17px}\n .velvet{padding:8px max(10px,max(env(safe-area-inset-right),var(--outer-right,0px))) 8px max(10px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n .velvet article,#buddies article{padding:11px 16px;gap:8px 14px;border-radius:16px}\n #buddies article{grid-template-columns:minmax(0,1.16fr) minmax(225px,1fr);grid-template-areas:\"h h\" \"a b\" \"f f\";grid-template-rows:auto minmax(0,1fr) auto}\n .velvet h2{font-size:20px}\n .velvet header>div:first-child{display:flex;align-items:center;flex-direction:row-reverse;gap:12px}\n #slots{margin-right:0}\n #slots button,.xBtn{width:34px;height:34px;overflow:hidden}\n .leftBook{gap:7px}\n .findFriend{min-height:33px}\n #gallery{grid-template-columns:repeat(auto-fill,minmax(55px,1fr));gap:4px}\n #gallery button{height:64px;font-size:11px}\n #gallery canvas{max-width:39px;max-height:39px}\n .rightBook{display:grid;grid-template-columns:34% 1fr;grid-template-rows:auto auto;padding:8px;gap:5px}\n #stand{height:100%;grid-row:1/3}\n .friendBio{padding:0 3px;gap:5px;align-items:flex-start}\n #friendName{font-size:17px}\n #friendWords{font-size:12px;line-height:1.45;text-align:left;min-height:auto}\n #wardrobe{justify-content:flex-start}\n #wardrobe button{font-size:11px;padding:0 5px;height:23px}\n #personActions{justify-content:flex-start}\n #personActions button{height:30px;font-size:11px;padding:0 10px}\n .velvet footer{padding-top:8px}\n .velvet :is(footer,.journalActions) button{height:34px;font-size:12px}\n #activity{padding:8px 15px 12px;border-radius:15px;bottom:10px}\n #actName{font-size:18px}\n #actText{font-size:12px;margin-top:2px}\n #choices,#actSteps{margin-top:8px}\n .pickOne{flex-direction:row;min-height:42px;font-size:13px;padding:6px 3px}\n .pickOne svg,.pickOne img{max-height:26px;max-width:26px}\n #activity:is([data-kind=ASTRA],[data-kind=PINES]) #actName{display:none}\n #activity:is([data-kind=ASTRA],[data-kind=PINES]){padding-block:6px 10px}\n #friendsDock{top:calc(var(--top) + 46px)}\n #friendsDock button{height:31px;min-width:31px}\n #skySpeech{font-size:12px;top:var(--top);max-width:42vw;padding:8px 12px}\n #arrival{top:29%}\n}\n@media(prefers-reduced-motion:reduce){\n #fireflies *,#arrival,#skySpeech,.velvet,.velvet *,#beginStory,#introType,#activity{animation:none!important}\n}\n.trim:has(#progress:not([hidden]),#nearby:not([hidden]),#how:not(.hide),#cue:not([hidden])) #skySpeech{opacity:0;visibility:hidden}\n@media(max-width:740px) and (min-height:556px){\n #nearby,#progress,#how,#cue{bottom:auto;top:calc(var(--top) + 100px)}\n}\n@media(min-width:741px) and (max-width:1020px){\n #skySpeech{max-width:44vw}\n}\n#journal .journalActions{justify-content:center;gap:9px}\n#journal .journalActions button{white-space:nowrap;padding-inline:clamp(7px,3.2vw,20px);font-size:clamp(12px,3.05vw,14px);letter-spacing:.04em}\n#inviteLink{user-select:text;-webkit-user-select:text;min-height:39px;outline:none;font:13px system-ui;border:1px solid var(--line);border-radius:12px;background:#0b1322;color:#ffefcb;padding:8px 11px}\n#learn{max-height:calc(100dvh - 2 * var(--base));overflow:auto;touch-action:pan-y}\n@media(max-width:375px){#journal .journalActions{gap:5px}#journal .journalActions button{padding-inline:7px}}\n/* The album is part of the world UI, completely outside the legacy HTML. */\n#albumStart,#albumBtn,#albumLink{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}\n#albumBtn{padding:0 14px}\n:is(#albumStart,#albumBtn,#albumLink)>svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}\n#albumStart{border-color:#ffdca786;color:#ffe7b5}\n.startButtons button{white-space:nowrap}\n#introTop{gap:10px;z-index:2}\n#shortWays{margin-left:auto;display:flex;align-items:center;gap:10px}\n#shortWays button{height:44px;border-radius:30px;padding:0 18px;gap:7px;white-space:nowrap;font-size:14px;line-height:1.2;background:#0d24378c;border:1px solid #edd09870;color:#fff1ca;letter-spacing:.08em}\n#shortWays svg{width:18px;height:18px}\n#shortWays b{font-weight:500}\n#shortWays button:hover{background:#21516bdb;border-color:#fff0be}\n#springStart:not(.hasLetter) svg+svg,#springStart.hasLetter svg:first-child{display:none}\n#shortWays #springStart.hasLetter{color:#ffd998;background:#1c3a4db5}\n@media(max-width:710px),(max-height:500px){\n #introTop,#shortWays{gap:8px}#shortWays button{height:37px;padding:0 13px;font-size:13px;letter-spacing:.03em;gap:5px}\n #shortWays svg{width:16px;height:16px}\n}\n@media(max-width:550px){#introTop>span{display:none}#shortWays{margin:0 auto 0 0}#introTop{gap:6px}}\n@media(max-width:361px){#shortWays button{font-size:12px;padding-inline:9px}#shortWays{gap:5px}}\n@media(max-height:348px){#shortWays button{height:33px;font-size:12px;padding-inline:11px}}\n#personActions #albumLink{color:#ffe1a0;background:#744d2847;border-color:#e2bf8299}\n#personActions:has(#albumLink:not([hidden])) button{padding-inline:13px}\n#album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 14px) max(13px,max(env(safe-area-inset-right),var(--outer-right,0px))) calc(max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) + 14px) max(13px,max(env(safe-area-inset-left),var(--outer-left,0px)));overflow:hidden;z-index:18}\n#album article{display:flex;flex-direction:column;gap:0;width:min(908px,100%);height:min(692px,100%);max-height:100%;margin:0;padding:0;background:radial-gradient(ellipse at 82% -5%,#265655a6,transparent 61%),linear-gradient(129deg,#0d1e30f8,#122c37fc 47%,#0e202dfd);border:1px solid #e3c38162;overflow:hidden;box-shadow:0 24px 90px #02091677}\n#album :is(header,footer){padding:15px clamp(16px,2.2vw,28px);flex:none}\n#album header{gap:16px;justify-content:flex-start}\n#album .albumHead{display:flex;align-items:center;gap:18px;flex:1;min-width:max-content}\n#album .albumHead h2{order:-1;white-space:nowrap;letter-spacing:.08em}\n#album .albumHead small{letter-spacing:.08em;border-left:1px solid #f6d69742;padding-left:18px}\n.folioSwitch{display:flex;gap:3px;padding:3px;background:#07142172;border-radius:30px;border:1px solid #eeead122}\n.folioSwitch button{font:500 13px/1 system-ui;height:31px;border-radius:24px;padding-inline:16px;color:#cbdbd9;white-space:nowrap}\n.folioSwitch button[aria-pressed=\"true\"]{background:#395257;color:#ffe9bc;box-shadow:inset 0 0 0 1px #f6dfab39}\n.folioSwitch b{font:400 11px/1 system-ui;opacity:.72;margin-left:4px;font-variant-numeric:tabular-nums}\n#folioGrid{display:grid;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;grid-template-columns:repeat(6,minmax(0,1fr));align-content:space-evenly;align-content:safe space-evenly;scrollbar-color:#ffc6804d transparent;scrollbar-width:thin;gap:clamp(12px,2.4vh,24px) 10px;border-top:1px solid #eed19829;padding:18px clamp(12px,2vw,30px);background:linear-gradient(165deg,#edfbea04,transparent)}\n.folioTile{display:flex;flex-direction:column;align-items:center;text-align:center;border-radius:13px;gap:0;white-space:nowrap;min-width:0;touch-action:pan-y}\n.folioTile .porcelain{--side:min(11vw,13.5vh,101px);position:relative;border-radius:50% 50% 43% 43%;aspect-ratio:1;height:var(--side);margin:2px 0 7px;background:linear-gradient(145deg,#fce5ab,#b18752 40%,#eec68e 85%);padding:1px;box-shadow:0 5px 18px #07111c42;transition:transform .24s,box-shadow .24s}\n.folioTile .folioFace{display:block;width:100%;height:100%;background-size:1000% 1000%;border-radius:inherit;background-color:#436171}\n.folioTile:nth-child(3n+2) .folioFace{background-color:#545171}.folioTile:nth-child(3n+3) .folioFace{background-color:#45625c}\n.folioTile strong{font:600 16px/1.4 var(--title);letter-spacing:.06em;color:#fff1d5}\n.folioTile small{font:12px/1.35 system-ui;color:#adc3c2;margin-top:1px;max-width:100%;overflow:hidden;text-overflow:ellipsis}\n.folioTile em{position:absolute;bottom:1px;right:-10px;background:#184f50;border:1px solid #96d4b985;color:#ccffe3;letter-spacing:.05em;padding:3px 7px;font:500 10px/1.1 system-ui;border-radius:20px}\n#folioGrid.extra{grid-template-columns:repeat(3,minmax(0,1fr));align-content:center}\n#folioGrid.extra .porcelain{--side:min(15vw,22vh,128px)}\n#folioGrid.extra .porcelain:has(span+span){left:-12%}\n#folioGrid.extra .porcelain :nth-child(2){position:absolute;left:53%;bottom:0;width:76%;height:76%;border:1px solid #f6da99}\n#album footer{border-color:#eed19829;font-size:12px;letter-spacing:.07em;color:#d0dacc}\n#album footer button{height:36px;padding-inline:15px}\n#album #lastPage{color:#e6cf98;padding-left:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#allPals{white-space:nowrap;flex-shrink:0}\n@media(hover:hover){.folioTile:hover .porcelain,.folioTile:focus-visible .porcelain{transform:translateY(-3px);box-shadow:0 5px 26px #f9c9784d}#albumStart:hover,#albumBtn:hover{background:#465660d9}}\n@media(max-width:660px) and (orientation:portrait){\n #album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 10px) 9px calc(max(env(safe-area-inset-bottom),var(--outer-bottom,0px)) + 10px)}\n #album article{height:100%;border-radius:22px}\n #album :is(header,footer){padding:12px 14px;gap:7px}\n #album .albumHead small{display:none}\n #album h2{font-size:21px}.folioSwitch button{padding:0 10px;font-size:12px}.folioSwitch b{font-size:10px;margin-left:2px}\n #folioGrid{grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;gap:19px 8px;padding:17px 12px 25px}\n #folioGrid.extra{grid-template-columns:minmax(0,1fr);align-content:safe center}\n #folioGrid .porcelain,#folioGrid.extra .porcelain{--side:min(20vw,12vh,93px)}\n #folioGrid.extra .porcelain:has(span+span){left:-5%}\n .folioTile strong{font-size:14px}.folioTile small{font-size:11px}\n #album footer button{padding:0 12px}\n #introType .startButtons{width:100%;gap:8px;justify-content:center}\n #introType .startButtons button{font-size:13px;letter-spacing:.02em;height:44px;gap:4px;padding:0 clamp(11px,4vw,19px)}\n #introType .startButtons button svg{width:15px}\n #friendsDock #albumBtn{padding-inline:11px;font-size:12px}\n #personActions:has(#albumLink:not([hidden])){gap:7px}\n #personActions:has(#albumLink:not([hidden])) button{padding-inline:13px}\n}\n@media(max-width:360px){#album .folioSwitch b,#albumStart>svg,#introType #setOut>svg,#albumBtn>svg{display:none}#personActions:has(#albumLink:not([hidden])) button{font-size:12px;padding-inline:10px}}\n@media(orientation:landscape) and (max-height:538px){\n #album{padding:calc(max(env(safe-area-inset-top),var(--outer-top,0px)) + 6px) max(12px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(5px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(12px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n #album article{border-radius:18px;height:100%}\n #album :is(header,footer){padding:6px 15px;gap:10px}\n #album header h2{font-size:20px}#album header small{display:none}\n #album .xBtn{width:32px;height:32px}\n .folioSwitch button{font-size:12px;height:26px;padding:0 12px}\n #folioGrid{align-content:start;grid-template-columns:repeat(6,minmax(0,1fr));padding:10px;gap:12px 4px}\n .folioTile .porcelain{--side:min(10.8vw,16.5vh);margin-bottom:4px}\n .folioTile strong{font:600 13px/1.42 var(--title)}.folioTile small{font-size:10px}\n #album footer button{height:30px}#album footer{font-size:11px}\n #introType .startButtons button{height:38px;padding-inline:14px;font-size:13px;gap:5px}\n #introType .startButtons{gap:9px}\n #friendsDock #albumBtn{height:33px;padding-inline:10px}\n #personActions:has(#albumLink:not([hidden])) button{font-size:12px;padding:0 11px}\n}\n@media(max-width:700px) and (orientation:landscape){.folioTile small{display:none}#introType .startButtons button{padding-inline:10px;font-size:12px}#albumStart>svg{display:none}}\n#album .albumHead{justify-content:flex-start;align-items:center;flex-direction:row}\n#album .albumHead h2{flex:initial;margin:0}\n#album header{justify-content:space-between}\n@media(orientation:landscape) and (max-height:538px){\n #album #folioGrid:not(.extra){grid-template-rows:repeat(3,minmax(0,1fr));align-content:stretch;gap:5px 4px;padding-block:6px 7px}\n #album #folioGrid:not(.extra) .folioTile{height:100%;justify-content:center;gap:1px;min-height:0}\n #album #folioGrid:not(.extra) .porcelain{height:calc(100% - 22px);max-height:min(9.5vw,84px);aspect-ratio:1;min-height:32px;margin:0 auto 1px}\n #album #folioGrid:not(.extra) .folioTile small{display:none}\n #album #folioGrid:not(.extra) .folioTile strong{line-height:1.32;letter-spacing:.025em;font-size:13px}\n #album .folioTile em{bottom:-1px;right:-13px;font-size:9px;padding:2px 4px}\n #album footer{padding-block:5px}\n}\n@media(max-height:335px) and (orientation:landscape){#album footer{display:none}#album .folioTile strong{font-size:12px}}\n/* Let the available column, not the device model, choose the action text. */\n#buddies #personActions{min-width:0;gap:5px;container:friendActions / inline-size}\n#buddies #personActions>button{min-width:0;flex:1 1 0;padding-inline:2px;letter-spacing:.02em;white-space:nowrap}\n#buddies #personActions #albumLink{flex-grow:1.21}\n#buddies #personActions #befriend{flex-grow:1.25}\n#personActions .swapFull{display:none}\n@container friendActions (min-width:254px){\n #buddies #personActions #befriend:has(.swapFull){flex-grow:1.85}\n #personActions .swapFull{display:block}#personActions .swapCompact{display:none}\n}\n@media(max-height:555px){\n #buddies .rightBook{grid-template-columns:minmax(55px,32%) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;overflow:hidden;gap:4px;padding:6px}\n #buddies .friendBio{min-width:0;max-height:100%;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}\n #buddies #personActions>button{font-size:12px;height:34px}\n}\n@media(max-width:359px){\n #buddies footer{gap:5px}\n #buddies footer button{padding-inline:8px;font-size:12px}\n #buddies footer #unpair{padding-left:1px}\n #buddies #letsGo{min-width:81px}\n}\n#spring{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;z-index:6;--salt:#ffe4a5;padding:var(--top) var(--far) max(4vh,var(--base)) var(--near);background:linear-gradient(180deg,transparent 44%,#0212211f 61%,#06142780);pointer-events:auto}\n.tub{position:relative;width:min(680px,100%);max-height:100%;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;border:1px solid #e4c37f77;box-shadow:0 12px 48px #06102155,inset 0 0 40px #23394377;background:radial-gradient(ellipse 64% 100% at 15% 0%,#25506197,transparent),linear-gradient(120deg,#0b2634ed,#142837fb);-webkit-backdrop-filter:blur(21px);backdrop-filter:blur(21px);padding:17px 21px 15px;border-radius:25px;color:var(--paper)}\n.tub header,.tub footer,#guests,#changeBather,#saltCaption,#saltCaption button,#guestFilter{display:flex;align-items:center;gap:13px}\n.tub footer{margin-top:14px;justify-content:space-between}\n#changeBather{padding-right:12px;gap:6px;flex-shrink:0;border-right:1px solid #ffda933b;max-width:41%;letter-spacing:.08em}\n#changeBather:hover:not(:disabled) b{color:var(--sun)}#changeBather b{font-size:15px;font-weight:600}\n#changeBather:disabled{opacity:1;cursor:default}#changeBather:disabled svg{display:none}\n#changeBather svg{height:16px;width:16px;color:#ffde9b}\n#springFace,#spring .folioFace,#letters .folioFace{display:block;flex-shrink:0;background-size:1000% 1000%;border-radius:50%;overflow:hidden}\n#springFace{width:53px;height:53px;box-shadow:0 0 0 1px #ffcf88b8;margin-right:3px}\n#spring .folioFace,#letters .folioFace{width:100%;height:100%;background-color:#426471}\n#spring .folioFace canvas,#letters .folioFace canvas{max-width:100%;max-height:100%;image-rendering:pixelated}\n#springMark{color:var(--salt);font-weight:500;letter-spacing:.105em;font-size:11px}\n#springWhisper{font-size:15px;letter-spacing:.045em;line-height:1.58;font-family:var(--title);font-weight:600;margin-top:2px}\n.mistTitle{flex:1;min-width:0}\n#springBack{align-self:flex-start;height:33px;width:33px;flex:none}\n#brews{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:16px}\n.grain{position:relative;flex-direction:column;gap:4px;min-height:74px;padding:8px 1px 6px;background:#ebfffe0b;border:1px solid #b3e1f526;border-radius:12px;font-weight:500;font-size:13px;text-align:center;letter-spacing:.036em}\n.grain img{height:31px;width:31px;image-rendering:pixelated;filter:drop-shadow(0 3px 3px #000b164f)}\n.grain:is(:hover,:focus-visible){background-color:#ffffff1a}\n.grain[aria-pressed=true]{background:linear-gradient(150deg,#ffedbb29,#e6c0780d);box-shadow:inset 0 0 22px #edb04618;border-color:var(--hue);color:var(--hue)}\n.grain[aria-pressed=true]::after{content:\"\";position:absolute;width:5px;height:5px;top:7px;right:8px;transform:rotate(45deg);background:var(--hue)}\n#saltCaption{font-size:12px;letter-spacing:.05em;color:#c9d4cf}\n#saltCaption button{font-size:13px;gap:9px;min-height:36px;letter-spacing:.04em;color:#ffdb99}\n#saltCaption button b{font-weight:550;color:var(--salt)}\n#saltCaption button span{color:#d0dad7}#saltCaption button:hover span{color:#fff}\n#infuse,#pickPost{font-weight:600;min-width:128px;height:41px;white-space:nowrap;border-radius:32px;padding:0 22px}\n#infuse{margin-left:auto}\n#springChoice{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;gap:9px}\n#springChoice button,#guestFilter button,#guestRoll button{min-height:43px;border-radius:12px;color:#ffdfab;background-color:#fbf7e10e;letter-spacing:.05em;border:1px solid #ffd48840}\n#springChoice button:hover,#guestRoll button:is([aria-pressed=true],:hover),#guestFilter button[aria-pressed=true]{background-color:#ffd48624;border-color:#ffdd87ab}\n#spring[data-step=ask] footer{display:none}\n#spring[data-step=guests]{align-items:center;background-color:#09192a68}\n#spring[data-step=guests] .tub{display:flex;flex-direction:column;overflow:hidden}\n#guests{flex:1;min-height:0;flex-direction:column;gap:11px;margin-top:14px}\n#guestFilter{width:100%;align-items:stretch;gap:6px}\n#guestFilter button{font-size:12px;white-space:nowrap;min-height:35px;border-radius:20px;padding:0 15px}\n#guestRoll{width:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;min-height:0;max-height:40dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;padding:3px 4px}\n#guestRoll button{height:52px;min-width:0;gap:8px;padding:6px 8px;color:var(--paper);font-size:13px;justify-content:flex-start}\n#guestRoll .folioFace{border-radius:9px;height:39px;width:39px}\n#keeps.withMail::after{content:\"\";position:absolute;top:1px;right:0;height:8px;width:8px;border-radius:50%;background:#ffc375;box-shadow:0 0 9px #ffc15a}\n#journalList button[data-mail] i{border-radius:12px;color:#ffd790;background:#e7be7a0c}\n#journalList button[data-mail=lake]{color:#ffe2a4}\n#actions #pickPost{position:relative;left:auto;bottom:auto;z-index:2;pointer-events:auto;box-shadow:0 5px 19px #07152d5c;letter-spacing:.04em}\n#actions:has(#pickPost:not([hidden])) #encounter{display:none}\n@media(min-width:901px){#actions:has(#pickPost:not([hidden])){bottom:calc(var(--base) + 58px)}}\n@media(max-width:530px){#actions:has(#pickPost:not([hidden])) :is(#boat svg,#encounter,#lotus i,#lotus svg){display:none}#actions:has(#pickPost:not([hidden])) button{padding-inline:11px;font-size:12px;letter-spacing:.025em}#actions #pickPost{min-width:95px}}\n#letters article{display:flex;flex-direction:column;gap:18px;width:min(860px,100%);height:min(552px,100%)}\n#letters footer{padding:0;border:0}\n#letters footer div{flex:1}\n#paperFold{flex:1;display:flex;gap:15px;min-height:0}\n#envelopes{flex:none;width:30%;display:flex;gap:6px;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y}\n#envelopes button{border:1px solid transparent;background-color:#c3e8fa09;flex-shrink:0;gap:13px;padding:11px;min-height:70px;justify-content:flex-start;text-align:left;border-radius:14px;letter-spacing:.036em}\n#envelopes button[aria-current=true]{border-color:#e6c48780;background:linear-gradient(120deg,#eebe662e,#f2c4770d)}\n#envelopes button b{display:block;font-size:14px;font-weight:550;color:#ffdfaa}\n#envelopes button small{display:block;color:#cedad9;letter-spacing:0;line-height:1.66;margin-top:2px}\n#envelopes .folioFace{width:44px;height:44px}\n#letterSheet{flex:1;min-width:0;position:relative;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;color:#45382e;background:radial-gradient(ellipse at 105% -18%,var(--wax),transparent 55%),linear-gradient(139deg,#fff5d9,#efe1c3);border-radius:5px 22px 5px 22px;padding:30px 36px;isolation:isolate;font-family:var(--title)}\n#letterSheet:before{position:absolute;inset:10px;content:\"\";border:1px solid #ac7c4956;border-radius:2px 15px 2px 15px;pointer-events:none;z-index:-1}\n#letterSheet:after{content:\"\";position:absolute;right:4%;bottom:6%;width:33%;aspect-ratio:1;z-index:-1;background:radial-gradient(transparent 33%,#cc974715 34% 35%,transparent 36% 44%,#cc974720 45% 47%,transparent 48% 55%,#cc974716 56% 57%,transparent 58%)}\n#letterText{position:relative;font-size:18px;letter-spacing:.084em;line-height:2}\n.letterMark{display:flex;gap:14px;font:500 12px/1.4 system-ui,sans-serif;letter-spacing:.09em;color:#816749;margin-top:9px}\n#letterText h3{color:#885735;font-size:16px;margin:24px 0 17px}\n#letterText p{background:repeating-linear-gradient(180deg,transparent 0 calc(2em - 1px),#95613731 calc(2em - 1px) 2em);font-weight:510}\n#letterText b{display:block;text-align:right;color:#713e2a;transform:rotate(-4deg);margin-top:16px;margin-right:2%;font-size:20px}\n#waxSeal{width:72px;height:79px;position:absolute;top:23px;right:28px;transform:rotate(6deg);background:var(--wax);border:4px dotted #fff4d8;padding:3px;box-shadow:0 2px 6px #39271f25}\n#waxSeal .folioFace{border-radius:0;background-color:#ac906f40}\n@media(max-width:690px) and (orientation:portrait){\n #spring{padding-inline:max(10px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(10px,max(env(safe-area-inset-right),var(--outer-right,0px)));padding-bottom:max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)))}\n .tub{padding:12px 11px 11px;border-radius:19px}.tub header,.tub footer{gap:8px}\n #springFace{width:38px;height:38px;margin:0}#changeBather{gap:0;flex-direction:column;max-width:27%;padding-right:8px}\n #changeBather b{font-size:12px;margin-top:2px}#changeBather:not(:disabled) b:after{content:\"﹀\";font-size:10px;vertical-align:middle;padding-left:2px}\n #changeBather svg{display:none}#springBack{width:29px;height:29px}\n #springWhisper{font-size:14px;line-height:1.53}#springMark{font-size:11px}\n #brews{gap:4px;margin-top:12px}.grain{min-height:68px;gap:6px;font-size:clamp(10px,2.96vw,12px);letter-spacing:0;line-height:1.25;border-radius:10px}.grain img{width:26px;height:26px}\n #saltCaption{font-size:11px;line-height:1.5}#saltCaption button{font-size:11px;gap:4px;letter-spacing:0}#saltCaption button b{flex-shrink:0}\n #infuse{height:39px;padding-inline:15px;min-width:103px;font-size:13px}.tub footer{margin-top:10px}\n #springChoice{gap:6px;grid-template-columns:1fr}#springChoice button{min-height:40px;font-size:13px}\n #guestRoll{grid-template-columns:repeat(2,1fr);gap:6px}\n #guestFilter button{padding:0 10px}#guestRoll button{height:43px;font-size:12px}\n #guestRoll .folioFace{width:29px;height:29px}\n #letters article{gap:12px;padding:16px 12px}\n #paperFold{flex-direction:column;gap:11px}\n #envelopes{width:100%;flex-direction:row;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}\n #envelopes button{max-width:174px;padding:6px;gap:8px;min-height:54px}\n #envelopes button b{font-size:13px}#envelopes button small{font-size:10px}\n #envelopes .folioFace{width:35px;height:35px}#letterSheet{padding:20px 22px}\n #letterText{font-size:16px}#letterText h3{font-size:14px}.letterMark{font-size:10px;flex-direction:column;gap:3px;margin:3px 0}\n #waxSeal{width:56px;height:61px;top:19px;right:19px}\n #letters footer{gap:6px}#letters footer button{font-size:12px;padding:0 11px;height:37px}\n #pickPost{bottom:calc(var(--base) + 100px);font-size:13px;max-width:94%}\n}\n@media(max-height:500px) and (orientation:landscape){\n #spring{padding-top:max(7px,max(env(safe-area-inset-top),var(--outer-top,0px)));padding-bottom:max(8px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));background:linear-gradient(transparent 54%,#0012225e)}\n .tub{padding:8px 14px 8px;border-radius:16px;width:min(588px,100%)}\n #springFace{width:36px;height:36px;margin-right:1px}#changeBather b{font-size:13px}#changeBather{padding-right:8px;gap:2px}\n .tub header{gap:10px}#springBack{width:29px;height:29px}#springMark{font-size:10px}\n #springWhisper{font-size:13px;margin:0;line-height:1.37}#springChoice{margin-top:8px}\n #brews{margin-top:7px;gap:6px}.grain{min-height:38px;font-size:12px;padding:4px 2px;flex-direction:row;border-radius:9px}\n .grain img{width:23px;height:23px}.grain[aria-pressed=true]:after{height:3px;width:3px;right:4px;top:4px}\n .tub footer{margin-top:5px}#saltCaption button{min-height:31px;font-size:12px}\n #infuse,#pickPost{height:33px;font-size:12px;min-width:113px;padding-inline:16px}\n #guests{margin-top:6px;gap:5px}#guestRoll{max-height:38vh;gap:5px}\n #guestRoll button{height:41px;font-size:12px}#guestRoll .folioFace{width:31px;height:31px}\n #guestFilter button{min-height:29px;font-size:11px}\n #springChoice button{font-size:12px;min-height:35px}\n #pickPost{bottom:calc(var(--base) + 43px)}\n #letters article{gap:8px;padding:10px 15px;max-width:750px}\n #letters header h2{font-size:19px}#letters header .xBtn{width:30px;height:30px}\n #letters footer button{height:32px;padding-inline:15px}\n #paperFold{gap:9px}#envelopes{width:29%}#envelopes button{padding:6px;gap:6px;min-height:48px}\n #envelopes .folioFace{width:34px;height:34px}#envelopes button b{font-size:12px}#envelopes button small{font-size:10px;line-height:1.32}\n #letterSheet{padding:11px 22px}.letterMark{font-size:10px;margin-top:4px}\n #letterText{font-size:14px;line-height:1.75}#letterText p{background:none}#letterText h3{font-size:13px;margin:9px 0 12px}#letterText b{font-size:15px;margin-top:5px}\n #waxSeal{width:42px;height:47px;top:10px;right:16px;border-width:2px}\n}\n#wishLake{position:absolute;inset:0;z-index:6;pointer-events:auto;touch-action:none;display:grid;place-items:center;font-size:14px;user-select:none;-webkit-user-select:none;background:linear-gradient(#02051365,transparent 21%,transparent 79%,#02071666);--skyBlue:#80c8f6}\n#wishLake[data-phase=\"edit\"],#wishLake[data-phase=\"gift\"]{background:radial-gradient(ellipse at 52% 22%,#17396733,#06152c92)}\n#sparkTop{position:absolute;z-index:2;top:var(--top);left:var(--near);right:var(--far);display:flex;align-items:center;gap:9px}\n#skyNames{flex:1;min-width:0;display:flex;align-items:center;gap:10px;color:#fff2d7;text-shadow:0 1px 8px #000,0 2px 16px #091327;font-size:14px;letter-spacing:.07em}\n#skyNames b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#skyFaces{display:flex;flex-shrink:0;padding-left:7px}\n#skyFaces .folioFace{display:block;background-size:1000% 1000%;width:35px;height:35px;overflow:hidden;border-radius:50%;border:1.5px solid #ebc891;background-color:#162c3f;margin-left:-7px}\n#skyFaces canvas{width:100%;height:100%;image-rendering:pixelated}\n#sparkTop button{width:43px;height:43px;border-radius:50%;background:#0a192f8c}\n#draftDesk,#inBottle{border:1px solid #f5dc9d59;border-radius:25px;padding:23px;background:radial-gradient(ellipse at 90% -20%,#2b6260bb,transparent 65%),linear-gradient(135deg,#142740fa,#08182af3);box-shadow:0 18px 70px #02091c66,inset 0 1px #fff2cf18;animation:emerge .55s ease both}\n#draftDesk{display:grid;grid-template:'info draw' 1fr 'info row' auto/215px 1fr;gap:16px 24px;width:min(calc(100% - var(--near) - var(--far)),814px,calc((100dvh - 302px)*1.672 + 282px));margin-top:34px}\n.pencil{grid-area:info;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:17px}\n.sparkHead em,#inBottle p{color:#fad391;font-size:11px;letter-spacing:.21em;font-style:normal}\n.sparkHead h2,#inBottle h2{font:600 30px/1.32 var(--title);letter-spacing:.089em;margin:8px 0;color:#fff0cc}\n#inkHint{color:#d6e6e4;line-height:1.85;font-size:14px;letter-spacing:.047em;min-height:3.7em;text-wrap:pretty}\n#inkBox{grid-area:draw;min-width:0;align-self:center}\n.inkFrame{width:100%;aspect-ratio:102/61;position:relative;border-radius:14px;background:radial-gradient(ellipse at 74% 135%,#175574,#0c223d 45%,#071028 90%);outline:1px solid #e8d6a452;box-shadow:inset 0 3px 14px #030c229c}\n#skyPad{display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;position:absolute;inset:0;overflow:hidden;border-radius:inherit}\n#skyPlaceholder{display:grid;position:absolute;inset:0;place-items:center;color:#b4d2dfb3;letter-spacing:.12em;pointer-events:none}\n#inkPaint,#inkTools,.plate,#sparkBar,#shareSketch,#inkLine{display:flex;align-items:center}\n#inkPaint{gap:0;margin-left:-7px}\n#inkPaint button{height:40px;width:40px;position:relative;border-radius:50%}\n#inkPaint button i{width:21px;height:21px;display:block;border-radius:50%;background:radial-gradient(ellipse at 30% 23%,#fffbdf,var(--tone) 56%,var(--edge));box-shadow:0 1px 16px color-mix(in srgb,var(--tone) 28%,transparent)}\n#inkPaint button[aria-pressed=true]:before{content:'';position:absolute;inset:4px;border:1.4px solid var(--tone);border-radius:50%}\n#inkTools{gap:12px;color:#d2dfeb;font-size:13px}\n#inkTools i{height:13px;width:1px;background:#fce3ac44}#inkTools button{height:36px}\n#draftDesk button:disabled{opacity:.4;cursor:default}\n.plate{grid-area:row;justify-content:space-between;gap:8px}\n.plate button,#sparkBar button,#lightGift{padding:0 17px;min-height:43px;border-radius:40px;white-space:nowrap}\n#nextSketch{color:#d9e7ea;padding-left:0}#liftOff{padding:0 27px;font-weight:600}\n#inBottle{padding:calc(24px + 1.25vw) clamp(18px,5vw,63px);display:flex;flex-direction:column;align-items:center;gap:8px;max-width:94%}\n#inBottle>svg{width:69px;height:60px;margin-bottom:6px;color:#fdd589;filter:drop-shadow(0 0 12px #ffb94a99)}\n#inBottle h2{font-size:clamp(19px,5.3vw,32px)}\n#lightGift{font-weight:600;margin-top:13px;padding-inline:35px}\n#sparkBar,#inkLine,#shareSketch{position:absolute;bottom:var(--base);left:50%;transform:translateX(-50%);padding:7px;border-radius:40px;gap:4px;white-space:nowrap;background:linear-gradient(130deg,#19283cce,#0b2036d8);border-color:#e4cca05a}\n#sparkBar button{height:40px;padding:0 19px}\n#inkLine{padding:12px 23px;gap:10px;color:#fff3d2;max-width:calc(100% - var(--near) - var(--far));line-height:1.6;white-space:normal;border-radius:18px}\n#inkLine b{white-space:nowrap;color:#ffd893;font:600 16px/1.75 var(--title)}\n#shareSketch{z-index:3;flex-wrap:wrap;justify-content:center;gap:10px;width:min(440px,92%);padding:16px;white-space:normal;background:#102437f5;border-radius:22px}\n#shareSketch label{width:100%;text-align:center;color:#e0ece9}#shareSketch button{padding:0 12px;min-height:42px}\n#skyInvite{font:14px system-ui;color:#fcf0d4;background:#08172380;outline:0;border:1px solid var(--line);flex:1;min-width:0;border-radius:11px;padding:10px;user-select:text;-webkit-user-select:text}\n#letters footer:has(#inkDate) {gap:9px}\n#letters #inkDate{color:var(--sun)}\n@media(hover:hover){#wishLake button:not(.special):hover{background-color:#ffe6ad16;color:#fff1a8}#wishLake .special:hover{background:#ffe4a3}}\n@media(max-width:900px),(max-height:640px){\n #draftDesk{--room:min(calc((100dvh - 187px)*1.672),500px);grid-template-columns:178px 1fr;gap:13px 17px;padding:16px;width:min(calc(100% - var(--near) - var(--far)),calc(231px + var(--room)));border-radius:19px}\n .sparkHead h2{font-size:23px}.pencil{gap:11px}#inkPaint button{width:36px;height:36px}\n #inkHint{font-size:13px;line-height:1.63}#sparkTop button{width:37px;height:37px}\n .plate button,#sparkBar button{min-height:37px;font-size:13px}\n #letters footer:has(#inkDate) button{font-size:13px;padding-inline:14px}\n}\n@media(max-height:499px) and (orientation:landscape){\n #sparkTop{gap:7px}#sparkTop button{height:34px;width:34px}\n #skyFaces .folioFace{height:30px;width:30px}#skyNames{font-size:12px}\n #draftDesk{width:min(calc(100% - var(--near) - var(--far)),calc((100dvh - 147px)*1.671 + 232px));margin-top:40px;gap:10px 14px;padding:13px}\n .pencil{gap:6px}.sparkHead h2{margin:3px 0 6px}#inkTools button{height:32px}\n #inkHint{font-size:12px;min-height:0}#inkLine{bottom:max(8px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px)));font-size:13px;padding:8px 17px}#inkLine b{font-size:14px}\n #sparkBar{padding:4px}#sparkBar button{height:35px;min-height:35px}\n #inBottle{padding:12px 28px;gap:2px;margin-top:25px}#inBottle h2{font-size:22px}\n #inBottle>svg{width:44px;height:39px}#lightGift{margin-top:5px;min-height:35px}\n}\n@media(max-height:339px) and (orientation:landscape){#draftDesk{margin-top:36px;gap:7px 11px;padding:11px}.sparkHead em{display:none}#nextSketch{font-size:12px;padding-right:0}#liftOff{font-size:12px;padding-inline:12px}.plate button{min-height:34px}}\n@media(max-width:610px) and (orientation:portrait){\n #draftDesk{display:flex;flex-direction:column;gap:16px;width:min(92%,450px);padding:19px;margin-top:26px;max-height:calc(100dvh - var(--top) - var(--base) - 52px);overflow-y:auto;touch-action:pan-y}\n .pencil{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;width:100%;gap:8px 2px;align-items:center}\n .sparkHead{grid-area:1/1/2/-1}#inkPaint{grid-area:2/1/3/2}#inkPaint button{width:34px;height:36px}\n #inkTools{grid-area:2/2/3/3;justify-content:flex-end}\n .sparkHead h2{margin:5px 0}#inkHint{min-height:0;font-size:13px}\n #inkBox,.plate{width:100%;flex-shrink:0}#skyNames{font-size:12px;gap:6px}\n #skyFaces .folioFace{height:31px;width:31px}\n #sparkBar{padding:5px;gap:0}#sparkBar button{font-size:13px;letter-spacing:.01em;padding-inline:10px;height:40px}#againInk svg{display:none}\n #inkLine{width:90%;flex-direction:column;align-items:flex-start;padding:11px 18px;gap:2px}\n #letters footer:has(#inkDate){justify-content:space-between;gap:5px}#letters footer:has(#inkDate) div{display:none}\n #letters footer:has(#inkDate) button{font-size:12px;letter-spacing:.01em;padding-inline:10px}\n}\n@media(max-width:360px){\n #draftDesk{padding:14px;gap:12px}.sparkHead em{display:none}#inkPaint button{width:30px;height:30px}#inkPaint button i{height:17px;width:17px}#inkTools{gap:6px;font-size:12px}\n #letters footer:has(#inkDate) button{font-size:12px;letter-spacing:0;padding-inline:7px}\n #sparkBar button{font-size:12px;padding-inline:8px}#skyNames{letter-spacing:0}#skyFaces .folioFace{width:25px;height:25px}\n}\n\n#sparkTop #keepInk{border-radius:30px;padding:0 15px;gap:6px;width:auto;color:#f9ead6;font-size:13px}\n#keepInk b{font-weight:500;white-space:nowrap}\n#keepInk svg{width:17px;height:17px}\n#keepInk[aria-pressed=true] svg{fill:currentColor;color:#ffe39d}\n#sparkNews{position:absolute;bottom:calc(var(--base) + 71px);left:50%;transform:translateX(-50%);width:max-content;max-width:89%;text-align:center;background:#0a1a30dc;padding:8px 18px;line-height:1.58;font-size:13px;pointer-events:none}\n#skyBook article{display:flex;flex-direction:column;width:min(760px,100%);gap:19px}\n#skyBook header>div{flex:auto}\n#fromSkies{border-radius:30px;font-size:13px;padding:0 15px;height:37px;gap:5px}\n#skyShelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:12px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;min-height:0;scrollbar-width:thin}\n#skyShelf button{display:flex;min-width:0;flex-direction:column;align-items:stretch;gap:6px;border-radius:14px;overflow:hidden;background:#b6d2ed0a;border:1px solid #fce3b931;color:#f4e6c8;padding:6px 6px 11px;text-align:left}\n#skyShelf canvas{width:100%;height:auto;aspect-ratio:102/61;image-rendering:auto;border-radius:9px}\n#skyShelf strong,#skyShelf small{display:block;min-width:0;padding:0 6px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n#skyShelf strong{font:600 16px/1.4 var(--title);letter-spacing:.056em}\n#skyShelf small{font-size:11px;letter-spacing:.05em;color:#b8ced5}\n#afterSky{font-size:12px;line-height:1.55;color:#bcd1d4}\n@media(hover:hover){#skyShelf button:hover{background:#e7be761f;border-color:#e7ca91aa}}\n@media(max-width:600px) and (orientation:portrait){\n #skyShelf{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n #skyShelf strong{font-size:14px;letter-spacing:.016em}#skyShelf small{font-size:10px}\n #skyBook article{gap:14px;padding:18px 13px}#skyBook h2{font-size:21px}\n #skyBook header{gap:7px}\n #sparkTop #keepInk{font-size:12px;padding:0 8px;gap:4px}\n}\n@media(max-height:470px) and (orientation:landscape){\n #sparkTop #keepInk{font-size:12px;padding:0 12px}\n #skyBook article{padding:11px 16px;gap:10px}\n #skyBook h2{font-size:19px}#skyBook header small{display:none}\n #skyBook header button{height:32px}#skyBook .xBtn{width:32px}\n #skyShelf{gap:9px;grid-template-columns:repeat(3,minmax(0,1fr))}\n #skyShelf button{padding:5px 5px 8px;gap:4px}#skyShelf strong{font-size:14px}\n #afterSky{font-size:11px}#sparkNews{bottom:calc(var(--base) + 54px);font-size:12px}\n}\n@media(max-height:340px){#afterSky{display:none}}\n#listening article{display:flex;flex-direction:column;gap:16px;max-width:427px}\n#listening header>div{flex:auto}\n#listening header small{letter-spacing:.11em}\n#listening .glass{border-radius:24px;font-size:13px;height:37px;padding:0 15px}\n#listening label{display:flex;align-items:center;gap:16px;font-size:14px;color:#f1e5cd;letter-spacing:.09em}\n#listening input{appearance:none;-webkit-appearance:none;padding:0;margin:0;flex:1 1 64px;min-width:30px;height:36px;border:none;touch-action:none;cursor:pointer;border-radius:3px;background:linear-gradient(90deg,#e1b577,#ffe5a6 var(--howmuch),#d3efee36 var(--howmuch)) center/100% 5px no-repeat}\n#listening input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;border:2px solid #feebbb;background:#ffda93;width:20px;height:20px;border-radius:30px;box-shadow:0 2px 8px #10242b80}\n#listening input::-moz-range-thumb{border:2px solid #ffedbd;background:#efc181;width:16px;height:16px;border-radius:50%}\n#listening output{font-variant-numeric:tabular-nums;min-width:31px;text-align:right}\n#listening footer{gap:9px}\n#listening #roomReset{width:auto;margin-left:auto;padding:0 2px;font-size:13px;color:var(--muted)}\n#listening footer [aria-pressed=true]{background:#f6d28c22;color:var(--sun);border-color:#efd29199}\n@media(max-width:374px){\n #listening article{padding:18px 15px}\n #listening footer{gap:5px}\n #listening :is(.glass,#roomReset){font-size:12px;letter-spacing:.02em;padding:0 10px}\n}\n@media(max-height:400px){\n #listening article{padding:15px 20px;gap:8px;max-height:100%;overflow:auto}\n #listening .glass{height:34px}#listening footer{padding-top:10px}\n}\n\n/* Narrow landscape phones have plenty of width but almost no spare height.\n   Keep the two control groups level with each other, away from the companions. */\n@media(min-width:540px) and (max-width:690px) and (max-height:538px){\n #walknav{left:var(--near);bottom:var(--base);transform:none}\n #optics{right:var(--far);transform:none}\n #here strong{max-width:78px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n #here .caret,#cruise svg{display:none}\n #here{padding-inline:4px}#optics button{min-width:32px}\n #actions{bottom:calc(var(--base) + 47px)}\n #companion{bottom:calc(var(--base) + 48px);min-height:45px;padding-block:4px}\n #list,#waypoints{bottom:calc(var(--base) + 47px);max-height:calc(100dvh - 90px)}\n #stick,:host(.meeting) #stick{bottom:calc(var(--base) + 57px)}\n #whoName{font-size:16px}\n}\n@media(min-width:540px) and (max-width:626px) and (max-height:538px){\n #walknav .compass,#way svg{display:none}\n #here strong{max-width:58px}\n #optics button,#walknav button{min-width:30px}\n #way,#cruise{padding-inline:5px}\n nav hr{margin-inline:2px}\n}\n\n@media(max-height:555px) and (min-width:540px) and (max-width:890px) {\n #skySpeech,#how,#cue,#progress,#nearby{\n  left:calc(50% + 123px + (var(--near) - var(--far)) / 2);\n  top:calc(var(--top) + 47px);bottom:auto;\n  max-width:min(465px,calc(100vw - var(--near) - var(--far) - 250px));\n }\n #skySpeech{letter-spacing:.025em;line-height:1.55}\n #progress,#nearby{min-width:0;font-size:12px}\n #via span{display:none}\n #options button{padding:0 10px;font-size:12px}\n}\n@media(max-height:555px) and (min-width:891px) {\n #skySpeech{max-width:min(470px,calc(100vw - var(--near) - var(--far) - 390px))}\n}\n</style><canvas id=\"pan\" tabindex=\"0\" aria-label=\"平视漫步，拖动环视，点地面或用 WASD 走动\"></canvas>\n<div id=\"shutter\"></div>\n<div class=\"trim\">\n  <header><h2 id=\"title\"></h2><p><i></i><span id=\"hour\"></span><b></b><span id=\"place\"></span></p></header>\n  <button id=\"stick\" aria-label=\"按住摇杆行走\"><i></i><b></b></button>\n  <nav class=\"glass\" id=\"walknav\" aria-label=\"沿途景点\">\n    <button id=\"backward\" title=\"上一处\" aria-label=\"上一处\"><svg viewBox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"/></svg></button>\n    <button id=\"here\" title=\"选择落脚点\" aria-haspopup=\"true\" aria-expanded=\"false\">\n      <svg viewBox=\"0 0 24 24\" class=\"compass\"><circle cx=\"12\" cy=\"12\" r=\"9.7\"/><g id=\"bearing\"><path d=\"m12 5 3 7h-6z\" fill=\"currentColor\"/><path d=\"m9 12 3 7 3-7\"/></g></svg>\n      <strong></strong><svg viewBox=\"0 0 24 24\" class=\"caret\"><path d=\"m5 15 7-7 7 7\"/></svg>\n    </button>\n    <button id=\"forward\" title=\"下一处\" aria-label=\"下一处\"><svg viewBox=\"0 0 24 24\"><path d=\"m9 5 7 7-7 7\"/></svg></button>\n    <hr>\n    <button id=\"cruise\" aria-label=\"自动漫游\" title=\"沿路慢慢走\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 19h14a3 3 0 0 0 0-6h-5M5 19a2 2 0 1 0 0 .1zm6-10a4 4 0 1 0-8 0c0 2 4 6 4 6s4-4 4-6ZM7 9h.1M16 4l5 3-5 3z\"/></svg><span>慢游</span></button>\n    <button id=\"way\" title=\"问路 · N\" aria-expanded=\"false\" aria-controls=\"waypoints\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v18M4 5h14l3 3-3 3H4zM20 14H6l-3 3 3 3h14z\"/></svg><span>问路</span></button>\n  </nav>\n  <div id=\"waypoints\" class=\"glass\" aria-label=\"步行带路\" hidden></div>\n  <div id=\"progress\" class=\"glass\" hidden><i></i><span id=\"walkTo\"></span><small id=\"remains\"></small><button id=\"stopWay\" aria-label=\"停止带路\">停下</button></div>\n  <div id=\"nearby\" class=\"glass\" hidden aria-live=\"polite\">\n    <div id=\"via\"></div><div id=\"options\"></div>\n    <button id=\"roadDismiss\" aria-label=\"留在这里\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  </div>\n  <div id=\"companion\" class=\"glass\" hidden>\n    <div><strong id=\"whoName\"></strong><small id=\"whoJob\"></small></div>\n    <button class=\"special\" id=\"meet\"><span id=\"meetLabel\">个人页</span><svg viewBox=\"0 0 24 24\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n    <button id=\"unfocus\" aria-label=\"结束近景\" title=\"继续漫步 · Esc\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  </div>\n  <div id=\"list\" class=\"glass\" hidden></div>\n  <nav id=\"actions\" aria-label=\"身边的事\">\n    <button id=\"encounter\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 4 .5-4H6a2 2 0 0 1-2-2zM8 8h8m-8 4h5\"/></svg><span></span></button>\n    <button id=\"stairs\" class=\"glass\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M3 20h6v-5h5v-5h6V4M4 11l6-6M4 5h6v6\"/></svg><span>下楼</span></button>\n    <button id=\"lotus\" class=\"special\" hidden title=\"放一盏莲灯 · L\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 18C8 14 7 9 12 3q7 9 0 15Zm-.5 0Q2 17 2 8q4 .2 7 4m3.5 6Q22 17 22 8q-4 .2-7 4M4 20q4 1 8 0t8 0\"/></svg><span>放莲灯</span><i></i></button>\n    <button id=\"boat\" class=\"glass\" hidden title=\"泛舟湖上 · B\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 14q2 4 5 4h10q3 0 5-4H2Zm10 0V2l-8 9h8m3-6 5 6h-5zM4 21h16\"/></svg><span>乘船</span></button>\n  </nav>\n  <nav id=\"optics\" class=\"glass\" aria-label=\"环境与留影\">\n    <button id=\"clock\"></button><button id=\"wet\"></button><button id=\"listen\"></button><button id=\"levels\" title=\"音乐和环境声\"></button><hr>\n    <button id=\"photo\" title=\"保存无界面照片 · O\" aria-label=\"留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"12.5\" r=\"3.6\"/></svg></button>\n    <button id=\"clean\" title=\"隐藏界面 · H\" aria-label=\"隐藏界面\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 12c6-10 14-10 20 0-6 10-14 10-20 0Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg></button>\n    <button id=\"manual\" aria-label=\"操作说明\" title=\"操作说明 · ?\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M9.2 9a3 3 0 1 1 4.8 2.4Q12 12.6 12 14m0 3h.1\"/></svg></button>\n  </nav>\n  <p id=\"how\" class=\"glass\"></p>\n  <p id=\"cue\" role=\"status\" hidden></p>\n  <div id=\"whose\" hidden></div>\n</div>\n<section id=\"learn\" class=\"glass\" aria-label=\"漫步说明\" hidden>\n <button id=\"ok\" aria-label=\"收起说明\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n <h3>一起走走</h3><p id=\"idea\"></p>\n <div><span>朝四周看</span>拖动，滚轮或双指变焦</div>\n <div><span>往前走</span>点地面、WASD 或摇杆</div>\n <div><span>选旅伴</span>点头像或按 C，最多两人</div>\n <div><span>同行手记</span>J 看回信、画烟花、分享邀请</div>\n <div><span>沿途活动</span>走进新场景，点金色按钮或按 E</div>\n <div><span>去出口</span>点问路或按 N 带路</div>\n <div><span>到达路口</span>步行可直穿，马车按 E 选</div>\n <div><span>走快一点</span>按住 Shift 行走</div>\n <div><span>换个地方</span>点景点名或左右箭头</div>\n <div><span>停下慢游</span>拖动画面或再点一次</div>\n <div><span>旅伴</span>P 个人页，C 选人，J 手记</div>\n <div><span>留影</span>K 合影，O 风景，H 隐藏界面</div>\n <div><span>回到俯瞰</span>右上角或 Esc</div>\n <small>R 下雨　 M 声音　 G 地图　 F 全屏</small>\n</section>\n<section id=\"reel\" hidden aria-label=\"星灯夜游\">\n  <div id=\"slug\"><div><i></i><span>星灯夜游</span><b></b><span id=\"part\"></span><i></i></div><h3 id=\"lyric\"></h3></div>\n  <div id=\"reelnav\" class=\"glass\">\n    <button id=\"reelhold\" title=\"暂停夜游\" aria-label=\"暂停夜游\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\"/></svg></button>\n    <button id=\"reelskip\" title=\"下一幕\" aria-label=\"下一幕\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5v14l11-7zM19 5v14\"/></svg></button>\n    <button id=\"reelsound\" aria-label=\"音乐\"></button>\n    <button id=\"reelshot\" title=\"留影 · P\" aria-label=\"留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z\"/></svg></button>\n    <button id=\"free\">自由漫步</button>\n  </div>\n  <div id=\"running\"><i></i></div>\n  <p id=\"pitchmark\" hidden></p>\n</section>\n<section id=\"overture\" aria-label=\"星灯夜游\" hidden>\n <div id=\"frontnav\">\n   <button id=\"frontsound\" class=\"glass\" type=\"button\" aria-label=\"原声\"></button>\n   <button id=\"frontmap\" class=\"glass\" type=\"button\" aria-label=\"马车地图\" title=\"马车地图 · G\">\n    <svg viewBox=\"0 0 24 24\"><path d=\"m2.8 5.9 6.2-3 6 2.5 6.2-2.6v15.4l-6.2 3-6-2.6-6.2 2.6zM9 3v15.6m6-13.3v15.8\"/></svg>地图\n   </button>\n </div>\n <div id=\"verse\">\n  <div id=\"lampmark\" aria-hidden=\"true\">\n   <i></i>\n   <svg viewBox=\"0 0 122 78\" stroke-width=\"1.24\">\n    <path d=\"M42 50a26 26 0 1 1 38 0\" opacity=\".74\" stroke-dasharray=\"1.35 3.4\"/>\n    <path d=\"M48.6 48.7A22 22 0 1 1 73.5 49M61 5V1M37 16l3 2M85 16l-3 2\" />\n    <path d=\"M65 14c-12 2-14 21 2 23 3 .4 6-.6 8-2.5-6.6 14-30.7 8.4-28-7.5 1.2-8.9 10-14.1 18-13Z\" fill=\"currentColor\" stroke=\"none\"/>\n    <path d=\"m69 18 1.55 5.22L76 25l-5.45 1.68L69 32l-1.65-5.32L62 25l5.35-1.78Z\" fill=\"currentColor\" stroke=\"none\"/>\n    <path d=\"M61 64C54 58 53 50 61 42c8 8 7 16 0 22ZM60 64C49 63 43 55 42 45q10 2 14 8M62 64q15-2 18-19-9 2-14 8M54 64q-19 1-23-11 8 0 14 4m23 7q19 1 23-11-8 0-14 4M18 64h20m46 0h20M40 69h42M54 74h14\"/>\n    <g fill=\"currentColor\" stroke=\"none\"><path d=\"m15 43 1.4 5.4L22 50l-5.6 1.4L15 57l-1.4-5.6L8 50l5.6-1.6Zm92 0 1.4 5.4L114 50l-5.6 1.4L107 57l-1.4-5.6L100 50l5.6-1.6Z\"/><circle cx=\"26\" cy=\"33\" r=\"1.46\"/><circle cx=\"96\" cy=\"33\" r=\"1.46\"/></g>\n   </svg><i></i>\n  </div>\n  <h1>星灯夜游</h1>\n  <p id=\"nights\">边境的村落<i></i>林间酒馆<i></i>木莲湖畔</p>\n  <div id=\"frontactions\">\n    <button id=\"embark\" title=\"开始夜游 · 回车\" aria-label=\"开始夜游，约九十秒\">\n     <svg viewBox=\"0 0 24 24\"><path d=\"M6 4v16l13.7-8z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n     <b>启程</b><span>约 90 秒</span>\n    </button>\n    <button id=\"ramble\" title=\"自由漫步 · Esc\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.7\"/><path d=\"m16.3 6.9-2.38 6.9L7 16.9l2.72-7.1zM12 12l4.3-5.1M13.92 13.8 9.72 9.8\"/></svg>自由漫步</button>\n  </div>\n </div>\n</section>\n<div id=\"friendsDock\" hidden>\n  <button class=\"glass\" id=\"pair\" aria-label=\"选择同行伙伴\" title=\"选择同行伙伴 · C\">\n    <span id=\"heads\"></span><span id=\"pairName\">邀同行</span>\n    <svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg>\n  </button>\n  <button class=\"glass\" id=\"albumBtn\" title=\"个人页 · P\">个人页</button>\n  <button class=\"glass\" id=\"keeps\" title=\"同行手记 · J\" aria-label=\"同行手记\">\n   <svg viewBox=\"0 0 24 24\"><path d=\"M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1ZM12 6v14M7 9l2 .4m-2 3 2 .4m6-3.4 2-.4m-2 3.8 2-.4\"/></svg>\n   <b id=\"sealCount\"></b>\n  </button>\n</div>\n<div id=\"skySpeech\" hidden><b></b><span></span></div>\n<div id=\"arrival\" hidden><i></i><span></span><i></i></div>\n<button id=\"together\" class=\"glass\" title=\"邀请对方同行\">邀同行</button>\n<button id=\"doScene\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M11 2c-1 6-3 8-9 9 6 1 8 3 9 9 1-6 3-8 9-9-6-1-8-3-9-9ZM19 2v5m-2.5-2.5h5M19 16v6m-3-3h6\"/></svg><span></span></button>\n<section id=\"buddies\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"选择旅伴\">\n <article>\n  <header><div><small id=\"partyHeading\">今夜同游</small><h2>选个旅伴</h2></div>\n    <div id=\"slots\"></div>\n    <button class=\"xBtn\" id=\"leaveParty\" aria-label=\"关闭旅伴册\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n  </header>\n  <div class=\"leftBook\">\n    <div class=\"findFriend\"><svg viewBox=\"0 0 24 24\"><circle cx=\"10\" cy=\"10\" r=\"6.5\"/><path d=\"m15 15 6 6\"/></svg><input type=\"search\" placeholder=\"搜名字或职业\" autocomplete=\"off\" id=\"findFriend\" aria-label=\"搜名字或职业\"><small id=\"friendTotal\"></small></div>\n    <div id=\"gallery\"></div>\n  </div>\n  <div class=\"rightBook\">\n    <button id=\"stand\" aria-label=\"让小人转身\"><span class=\"floor\"></span><canvas height=\"62\" width=\"74\" id=\"standee\"></canvas></button>\n    <div class=\"friendBio\"><div class=\"friendName\"><h3 id=\"friendName\"></h3><small id=\"friendJob\"></small></div>\n     <div id=\"wardrobe\"></div>\n     <p id=\"friendWords\"></p>\n    </div>\n    <div id=\"personActions\">\n     <button id=\"murmur\" class=\"glass\">聊聊</button>\n     <button id=\"albumLink\" class=\"glass\" hidden>个人页</button>\n     <button id=\"befriend\" class=\"special\"></button>\n    </div>\n  </div>\n  <footer><button id=\"unpair\">独自走走</button><button id=\"portraitTogether\" title=\"一起留影\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4l2-3h6l2 3h4v13H3z\"/><circle cx=\"12\" cy=\"13\" r=\"4.2\"/></svg>合影</button><button id=\"letsGo\" class=\"special\">一起走</button></footer>\n </article>\n</section>\n<section id=\"journal\" class=\"velvet\" hidden role=\"dialog\" aria-label=\"同行手记\" aria-modal=\"true\"><article>\n <header><div><small>星 灯 同 行</small><h2>同行手记</h2></div><button class=\"xBtn\" id=\"journalClose\" aria-label=\"合上手记\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <div id=\"journalList\"></div>\n <p id=\"journalLine\"></p>\n <input id=\"inviteLink\" type=\"text\" readonly aria-label=\"同行邀请链接\" hidden><div class=\"journalActions\"><button class=\"glass\" id=\"copyInvite\">复制邀请</button><button id=\"goPhoto\" class=\"special\">一起合影</button><button id=\"againWhale\" class=\"glass\">去看星鲸</button></div>\n</article></section>\n<section id=\"activity\" class=\"glass\" hidden role=\"dialog\" aria-label=\"沿途活动\"><header><span id=\"actMark\"></span><button id=\"stopGame\" class=\"xBtn\" aria-label=\"结束活动\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <h3 id=\"actName\"></h3><p id=\"actText\"></p><div id=\"choices\"></div><div id=\"actSteps\"></div></section>\n<div id=\"fireflies\" hidden></div>\n<section id=\"memo\" class=\"velvet\" hidden role=\"dialog\" aria-label=\"旅行明信片\" aria-modal=\"true\">\n  <article><div><canvas id=\"film\"></canvas></div><footer><button id=\"outFilm\" class=\"glass\">收起</button><button id=\"downloadFilm\" class=\"special\">存下合影</button><button id=\"shareFilm\" class=\"glass\" hidden>分享</button></footer></article>\n</section>\n<section id=\"beginStory\" hidden>\n <div id=\"introTop\"><span><i></i>朝圣者之道</span><div id=\"shortWays\">\n  <button class=\"glass\" id=\"resumeStop\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M3 5v6h6M4 10a8.5 8.5 0 1 1 .6 6M12 7v5l4 2\"/></svg><b>继续</b></button>\n  <button class=\"glass\" id=\"springStart\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 15q-2.6-2.7 0-5t0-5M12 13q-2.7-2.7 0-5t0-6M16 15q-2.7-2.7 0-5t0-5M5 12c-6 2-3 8 7 8s13-6 7-8\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"M2 5h20v14H2zM2 6l10 7L22 6\"/></svg><b>去浴场</b></button>\n  </div><button id=\"earlySound\" class=\"glass\" aria-label=\"开启声音\"></button></div>\n <div id=\"introType\">\n  <svg class=\"skySigil\" viewBox=\"0 0 200 48\"><path d=\"M5 33h57l10-6 12 6h8m16 0h8l12-6 10 6h57M66 33l6 5 6-5M122 33l6 5 6-5M100 3q-1 18-14 21 13 2 14 20 2-18 14-20-13-3-14-21Z\"/><path d=\"M88 11 126 38M111 11 74 38\" opacity=\".48\"/><circle cx=\"100\" cy=\"24\" r=\"16\" opacity=\".8\"/></svg>\n  <h1>星灯同行</h1><p>风铃响过三次，星鲸就会游回来。</p>\n  <div id=\"welcomePals\"></div>\n  <div class=\"startButtons\"><button id=\"setOut\" class=\"special\">一起出发 <svg viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></svg></button><button id=\"selectFirst\" class=\"glass\">挑选旅伴</button><button id=\"albumStart\" class=\"glass\">个人页</button></div>\n </div>\n <div id=\"introFoot\"><span>拖动环视</span><i></i><span id=\"introHow\">WASD 行走</span><i></i><span>点角色聊天</span></div>\n</section>\n<section id=\"album\" class=\"velvet\" role=\"dialog\" aria-label=\"个人页\" aria-modal=\"true\" hidden>\n <article>\n  <header>\n   <div class=\"albumHead\"><small>星 灯 同 行</small><h2>个人页</h2></div>\n   <div class=\"folioSwitch\" aria-label=\"选择册页\"><button id=\"allPages\" aria-pressed=\"true\">角色 <b>18</b></button><button id=\"alsoPages\" aria-pressed=\"false\">旧作 <b>3</b></button></div>\n   <button class=\"xBtn\" id=\"bookBack\" aria-label=\"合上个人页\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14M5 19 19 5\"/></svg></button>\n  </header>\n  <div id=\"folioGrid\"></div>\n  <footer><button id=\"lastPage\" hidden></button><span id=\"albumInfo\">选择肖像进入个人页</span><button id=\"allPals\" class=\"glass\">挑选旅伴</button></footer>\n </article>\n</section>\n<section id=\"spring\" role=\"dialog\" aria-modal=\"true\" aria-label=\"月泉浴场\" hidden>\n <article class=\"tub\">\n  <header><button id=\"changeBather\" title=\"换一位旅伴\"><i id=\"springFace\"></i><b id=\"springName\"></b><svg viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n   <div class=\"mistTitle\"><small id=\"springMark\"></small><p aria-live=\"polite\" id=\"springWhisper\"></p></div>\n   <button id=\"springBack\" class=\"xBtn\" aria-label=\"离开池畔\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n  </header>\n  <div id=\"brews\" aria-label=\"浴盐\"></div>\n  <div id=\"springChoice\"></div>\n  <div id=\"guests\" hidden><div id=\"guestFilter\"></div><div id=\"guestRoll\"></div></div>\n  <footer><div id=\"saltCaption\"></div><button class=\"special\" id=\"infuse\"></button></footer>\n </article>\n</section>\n<button id=\"pickPost\" class=\"special\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M2 5.5h20v13H2zM2 6l10 7L22 6\"/></svg><span></span></button>\n<section id=\"letters\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"漂流纸舟\"><article>\n <header><div><small>木 莲 湖</small><h2>漂流纸舟</h2></div><button id=\"letterClose\" class=\"xBtn\" aria-label=\"合上书信\"><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button></header>\n <div id=\"paperFold\"><div id=\"envelopes\"></div><section id=\"letterSheet\"><div id=\"waxSeal\"></div><div id=\"letterText\"></div></section></div>\n <footer><button class=\"glass\" id=\"writeAgain\">再寄一封</button><button id=\"inkDate\" class=\"glass\">看烟花</button><div></div><button class=\"glass\" id=\"respondent\">个人页</button><button class=\"special\" id=\"saveLetter\">保存信笺</button></footer>\n</article></section>\n<section id=\"wishLake\" hidden role=\"dialog\" aria-label=\"湖上烟花\" aria-modal=\"true\">\n  <header id=\"sparkTop\">\n   <div id=\"skyNames\"><span id=\"skyFaces\"></span><b></b></div>\n   <button class=\"glass\" id=\"keepInk\" hidden aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 3 3 6 6 .8-4.5 4.7 1.1 6.4-5.6-3.1-5.6 3.1 1.1-6.4L3 9.8 9 9Z\"/></svg><b>收藏</b></button>\n   <button class=\"glass\" id=\"inkAudio\" aria-label=\"原声\"></button>\n   <button class=\"glass\" id=\"inkOut\" aria-label=\"回到木莲湖\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n  </header>\n  <section id=\"draftDesk\" class=\"glass\">\n    <div class=\"pencil\">\n      <div class=\"sparkHead\"><em>木 莲 湖　 /　夜 航</em><h2>画一场烟花</h2><p id=\"inkHint\"></p></div>\n      <div id=\"inkPaint\" aria-label=\"烟花颜色\"></div>\n      <div id=\"inkTools\"><button id=\"inkUndo\">撤一笔</button><i></i><button id=\"inkClear\">清空</button></div>\n    </div>\n    <div id=\"inkBox\">\n     <div class=\"inkFrame\"><canvas id=\"skyPad\" width=\"1020\" height=\"610\" aria-label=\"在星空中画出想放的烟花\"></canvas>\n      <div id=\"skyPlaceholder\" hidden>在这里画一笔</div>\n     </div>\n    </div>\n    <div class=\"plate\">\n     <button id=\"nextSketch\"><svg viewBox=\"0 0 24 24\"><path d=\"M4.5 10a8.5 8.5 0 0 1 15.4-3M20 3v5h-5M19.5 14a8.5 8.5 0 0 1-15.4 3M4 21v-5h5\"/></svg>换个图案</button>\n     <button id=\"liftOff\" class=\"special\">放到天上<svg viewBox=\"0 0 24 24\"><path d=\"m4 12 16-8-6 16-3-6zM11 14l9-10\"/></svg></button>\n    </div>\n  </section>\n  <div id=\"inBottle\" class=\"glass\" hidden>\n    <svg viewBox=\"0 0 72 66\"><path d=\"m36 5 3 17 15 5-15 4-3 18-3-18-15-4 15-5ZM15 34l1 7 7 2-7 1-1 9-2-9-6-1 6-2ZM55 4l1 6 6 2-6 1-1 7-2-7-5-1 5-2ZM46 49l1 5 5 1-5 2-1 6-2-6-4-2 4-1Z\"/></svg>\n    <p>星 灯 同 行　·　木 莲 湖</p><h2>有人给你留了一场烟花</h2>\n    <button class=\"special\" id=\"lightGift\">一起看</button>\n  </div>\n  <div id=\"inkLine\" class=\"glass\" hidden aria-live=\"polite\"><b></b><span></span></div>\n  <div id=\"sparkBar\" class=\"glass\" hidden>\n    <button id=\"againInk\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 5v6h5M4 10a8.5 8.5 0 1 1 .6 6M11 9l5 3-5 3Z\"/></svg>再放一次</button>\n    <button id=\"editInk\">我来画</button>\n    <button id=\"stillInk\" title=\"存下烟花明信片\">留影</button>\n    <button id=\"sendInk\" class=\"special\">分享烟花</button>\n  </div>\n  <div id=\"sparkNews\" class=\"glass\" role=\"status\" hidden></div>\n  <div id=\"shareSketch\" class=\"glass\" hidden><label id=\"shareHint\" for=\"skyInvite\">复制链接，让朋友打开看</label><input id=\"skyInvite\" type=\"text\" readonly aria-label=\"烟花链接\"><button id=\"closeSketch\" aria-label=\"收起链接\">好</button></div>\n</section>\n<section id=\"skyBook\" class=\"velvet\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"烟花收藏\">\n <article>\n  <header><div><small>同 行 手 记</small><h2>烟花收藏</h2></div>\n  <button id=\"fromSkies\" class=\"glass\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 12H5m6-6-6 6 6 6\"/></svg>手记</button>\n  <button id=\"shelfOut\" class=\"xBtn\" aria-label=\"收起\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5 19 19M19 5 5 19\"/></svg></button></header>\n  <div id=\"skyShelf\"></div>\n  <div id=\"afterSky\">轻点一张，和那晚的旅伴再看一回。收藏保存在这台设备上。</div>\n </article>\n</section>\n<section id=\"listening\" class=\"velvet\" role=\"dialog\" aria-modal=\"true\" aria-label=\"声音\" hidden>\n <article>\n  <header>\n   <div><small id=\"acousticPlace\"></small><h2>声音</h2></div>\n   <button class=\"glass\" id=\"roomMute\"></button>\n   <button class=\"xBtn\" aria-label=\"收起声音设置\" id=\"soundBack\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6 18 18 M18 6 6 18\"/></svg></button>\n  </header>\n  <label>音乐<input type=\"range\" id=\"songLevel\" min=\"0\" max=\"100\" aria-label=\"音乐\"><output for=\"songLevel\"></output></label>\n  <label>环境<input type=\"range\" id=\"airLevel\" min=\"0\" max=\"100\" aria-label=\"环境\"><output for=\"airLevel\"></output></label>\n  <footer>\n   <button class=\"glass\" id=\"oneSound\" hidden></button>\n   <button class=\"glass\" id=\"rainSound\">只听雨声</button>\n   <button id=\"roomReset\">恢复默认</button>\n  </footer>\n </article>\n</section>\n","program":{"vert":"#version 300 es\nprecision highp float;\nlayout(location=0) in vec3 P;\nlayout(location=1) in vec2 ST;\nlayout(location=2) in vec4 tint;\nlayout(location=3) in vec3 offset;\nout vec4 m;\nout vec3 world;\nout vec2 uv;\nflat out int k;\nflat out float centerD;\nflat out vec2 anchor;\nuniform vec4 rot,eye,lens,light;\nuniform int pass;\nuniform vec3 origin;\nvoid main(){\n k=int(offset.z+.12);\n centerD=k==2?distance(P.xz,eye.xz):1000.;\n vec3 q=P;anchor=P.xz;\n if(k==8){\n  float f=offset.x;\n  q.z+=offset.y*f*(1.1+sin(5.*f+light.x*2.44+P.x*.043)+.52*sin(7.*f+light.x*3.5+P.z*.2));\n  q.y+=f*f*.58*sin(P.x*.174+light.x*2.55);\n }\n bool bill=k==1||k==2||k==6||k==4;\n if(bill){\n   float dx=offset.x+(k==1?.009*offset.y*sin(light.x*.49+P.x+P.z*.7):0.);\n   vec2 rt=rot.yx*vec2(1.,-1.);\n   if(k!=4){\n    vec2 v=eye.xz-q.xz;\n    if(dot(v,v)>.0001)rt=normalize(vec2(v.y,-v.x));\n   }\n   if(pass==2)rt=vec2(.54,.842);\n   q.xz+=dx*rt;\n   q.y+=offset.y;\n   if(k==4){\n    q.y-=offset.y*(1.-rot.w);\n    q.xz+=rot.xy*rot.z*offset.y;\n    q.xz+=rot.xy*1.75;\n   }\n }\n world=q;uv=ST;m=tint;\n if(pass==2){\n   vec2 p=(q.xz-origin.xz+q.y*vec2(.661,-.394))/origin.y;\n   gl_Position=vec4(p,-q.y/680.,1.);\n   return;\n }\n if(pass==1)q.y=eye.w*2.-q.y;\n vec3 d=q-eye.xyz;\n float depth=-dot(d.xz,rot.xy);\n float z=depth*rot.w+d.y*rot.z;\n float x=dot(d.xz,vec2(rot.y,-rot.x));\n float y=d.y*rot.w-depth*rot.z;\n gl_Position=vec4(x*lens.x,y*lens.y,z*lens.z-lens.w,z);\n}\n","frag":"#version 300 es\nprecision highp float;precision highp int;\nprecision highp sampler2DShadow;\nuniform highp sampler2D book,reflection;\nuniform highp sampler2DShadow shade;\nuniform vec4 light,eye,screen,moon,cabin;\nuniform vec3 origin,weather;\nuniform highp sampler3D irradiance;\nuniform vec4 fire[16];\nuniform vec3 glow[16];\nuniform int pass,which,album;\nuniform vec4 roadGate,roadState;\n\nin vec4 m;\nin vec3 world;\nin vec2 uv;\nflat in int k;\nflat in float centerD;\nflat in vec2 anchor;\nout vec4 result;\nfloat hash(vec2 p){\n vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+31.32);return fract((v.x+v.y)*v.z);\n}\nfloat noise(vec2 p){\n vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);\n return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);\n}\nfloat lit(){\n vec2 st=.5+.5*(world.xz-origin.xz+world.y*vec2(.661,-.394))/origin.y;\n float z=.5-world.y/1360.;\n float bias=min(.0045,.00054+1.68*max(abs(dFdx(z)),abs(dFdy(z))));\n float d=1.05/screen.w;\n vec3 p=vec3(st,z-bias);\n float s=texture(shade,p)*.34;\n s+=texture(shade,p+vec3(d,d*.34,0.))*.22;\n s+=texture(shade,p+vec3(-d*.37,-d,0.))*.22;\n s+=texture(shade,p+vec3(-d*.87,d*.77,0.))*.22;\n return mix(s,1.,smoothstep(.444,.50,max(abs(st.x-.5),abs(st.y-.5))));\n}\nvec3 lamp(vec3 p){\n vec3 sum=album==1?vec3(0.):texture(irradiance,(p+vec3(135.,63.,135.))/vec3(2088.,270.,2088.)).rgb;\n if(album==0&&(which!=4||world.y>45.0))return sum;\n for(int i=0;i<16;i++){\n  vec3 d=p-fire[i].xyz;\n  float a=max(0.,1.-dot(d,d)*fire[i].w);\n  sum+=a*a*glow[i];\n }\n return sum;\n}\nvec2 ripples(vec2 p,float t){\n vec2 b=p*.07;\n float a=sin(b.x*.68+b.y*1.7+t*.87+sin(b.y*.31-t*.68))+.53*cos(b.x*1.13-b.y*2.04+t*1.37);\n vec2 h=vec2(noise(b+vec2(t*.44,-t*.41)),noise(b.yx*vec2(2.1,.49)-t*.31))-.5;\n h+=.46*(noise(b*vec2(2.24,4.3)+t*.74)-.5);\n return h*vec2(.59,1.04)+a*vec2(.06,.16);\n}\nfloat ring(vec2 p,float t){\n vec2 grid=floor(p);float id=hash(grid),v=fract(id+t*1.71);\n vec2 c=.5+.55*(vec2(hash(grid.yx+5.),id)-.5);\n float r=length(fract(p)-c);\n return (1.-smoothstep(.01,.045,abs(r-v*.263)))*(1.-v)*(1.-v);\n}\n// 三层火舌沿炉膛前后分布。向上的热流拖长纹理，每一层分别在铁栏与木柴后测试深度。\nvec3 fireColor(vec3 point,float t,float fuel){\n float layer=clamp((584.4-point.x)/2.72,0.,2.);\n float heat=1.+.27*fuel;\n float h=(point.y-76.2)/((23.6-4.7*layer)*heat);\n float x=point.z-210.;\n vec2 flow=vec2(x*.32+.17*layer,point.y*.193-3.24*t+6.98*layer);\n float wind=sin(2.8*t-x*.83+h*6.2)*.38+.45*sin(x*.78-h*9.28+t*3.73);\n flow.x+=wind*(.13+.89*h)+.266*sin(t*1.66);\n float plume=noise(flow+40.)*.54+noise(flow*1.89-10.)*.28+noise(flow*4.31)*.133+noise(flow*9.46)*.047;\n float body=.54+.76*(plume-.5)-.147*abs(x)*.067;\n float bright=body-h+sin(x*1.312+t*.64)*.092+.077*cos(x*1.76-t*1.87)+.123*sin(4.27*t+x*.28);\n bright-=smoothstep(12.7,17.1,abs(x))*.79;\n if(bright<-.039||h>1.09)discard;\n vec3 flicker=mix(vec3(.824,.132,.018),vec3(1.,.494,.034),smoothstep(-.046,.196,bright));\n flicker=mix(flicker,vec3(1.,.86,.203),smoothstep(.066,.393,bright+.055*layer));\n flicker=mix(flicker,vec3(1.,.946,.665),smoothstep(.29,.68,bright+.033*layer));\n return flicker;\n}\n// The north window is a backlit landscape with independent cloud and star layers.\n// cabin.yzw carry the salt index, seconds since the infusion, and boat age.\nvec3 bathHue(){\n float a=cabin.y;\n if(a<.5)return vec3(.17,.89,.88);\n if(a<1.5)return vec3(1.,.43,.433);\n if(a<2.5)return vec3(.372,.974,.672);\n if(a<3.5)return vec3(1.,.783,.218);\n if(a<4.5)return vec3(.692,.423,1.);\n return vec3(1.,.885,.498);\n}\nfloat dapple(vec2 p,float t){\n p+=.48*vec2(sin(p.y+.32*t),cos(p.x*.96+.45*t));\n float a=sin(p.x*1.9+t*.61)+sin(p.y*1.8+.32*t)+cos((p.y-p.x)*1.43-.73*t);\n return exp2(-abs(a)*5.3);\n}\nvec3 lunette(vec3 w,float t){\n vec2 p=vec2(w.x-432.,w.y-103.)/81.;\n vec2 v=p+vec2(.036,-.19),m=p-vec2(0.,.123);\n float d=length(m);\n vec3 c=mix(vec3(.645,.526,.741),vec3(.035,.141,.338),smoothstep(-.6,.92,p.y));\n float cloud=noise(v*vec2(2.1,6.4)+vec2(.017*t,.001*t))*.48+noise(v*vec2(6.4,17.6)+.029*t)*.32;\n c=mix(c,vec3(.086,.569,.766),smoothstep(.235,.721,cloud)*.56);\n float ribbon=p.y+.202+.142*sin(p.x*2.81+.24*t)+.06*sin(p.x*6.19+.152*t);\n c+=vec3(.087,.44,.431)*exp(-pow(abs(ribbon),1.51)*6.)*(.5+.49*noise(v*vec2(41.,1.)+t*.067));\n vec2 cell=floor(v*20.7),z=fract(v*20.7)-.5;\n float id=hash(cell),lightStar=.45+.49*sin(id*912.+t*1.66);\n c+=vec3(.99,.939,.83)*smoothstep(.81,.94,id)*lightStar*(1.-smoothstep(.0,.161,length(z)));\n c+=vec3(.306,.473,.596)*exp(-d*2.48)+vec3(.21,.31,.23)*exp2(-abs(d-.512)*122.);\n c+=vec3(.26,.28,.18)*exp2(-abs(d-.54)*173.);\n float haze=exp(-abs(d-.324)*6.5);\n vec3 moonTone=mix(vec3(.923,.911,.849),vec3(.989,.811,.494),clamp(.22-p.y+.53*noise(m*18.)+.185*noise(m*43.),0.,1.));\n c+=haze*vec3(.138,.238,.212);\n c=mix(c,moonTone,1.-smoothstep(.321,.335,d));\n // Three ridges seen through the steam; the stars stay above the waterline.\n for(int i=0;i<3;i++){\n   float j=float(i);\n   float y=-.453-j*.16+.29*abs(p.x)+.145*sin(4.*p.x+j*73.)+.061*sin(10.1*p.x+j*34.)+.091*noise(vec2(24.*p.x,j*124.));\n   c=mix(c,mix(vec3(.228,.441,.588),vec3(.047,.183,.275),.49*j),1.-smoothstep(-.009,.003,p.y-y));\n }\n return c;\n}\nvec3 poolRoom(vec3 a,vec3 w,float t,int kind,vec3 lampLight,bool person){\n vec3 p=vec3(w.x-432.,w.y,206.-w.z);\n float y=max(0.,p.y),r=length(vec2(p.x,p.z-273.));\n float k=1.-smoothstep(85.,197.,r);\n float q=exp2(-abs(p.z-416.)*.013-abs(p.x)*.0045);\n float stem=exp2(-y*.024);\n vec3 hue=bathHue();\n vec3 ambient=mix(vec3(.526,.424,.431),vec3(.364,.546,.703),.418+.38*k);\n ambient+=vec3(.115,.17,.231)*q;\n ambient+=vec3(.096,.062,.042)*smoothstep(48.,169.,y);\n vec3 col=a*ambient;\n float flood=dapple((p.xz+vec2(1.14,.52)*p.y)*.064,t);\n col+=a*mix(vec3(.12,.612,.74),hue,.51)*(.35+.41*flood)*(.32+.94*stem)*k;\n col+=a*vec3(.014,.072,.143)*(.6+.31*flood)*q;\n if(kind==3){\n   float edge=exp2(-pow(abs(abs(p.x)-146.),2.)*.018);\n   float band=exp2(-pow(abs(p.x*.021),2.));\n   col*=.99-.33*edge;\n   col+=band*vec3(.079,.104,.112);\n   vec3 v=normalize(eye.xyz-w);\n   float gloss=pow(max(0.,1.-v.y),3.);\n   col+=gloss*(vec3(.069,.138,.149)*(.94+.1*flood)+lampLight*.11);\n }\n if(person)col=mix(col,a*vec3(.944,.867,.78),.64);\n return col;\n}\nvec3 mineral(vec2 st,float t,float edge,vec2 rip,vec3 mirror,float distanceToWater){\n vec2 p=vec2(st.x-432.,206.-st.y);\n vec2 v=p-vec2(0.,243.);\n float d=length(v);\n float age=cabin.z,inner=1.-smoothstep(0.,2.6,age);\n float wave=3.+age*65.;\n float front=1.-smoothstep(wave-25.,wave+25.,d);\n vec3 tint=mix(vec3(.161,.918,.948),bathHue(),front);\n float caustics=dapple(p*.145+rip*.6,t)*.47+dapple(p*.07+rip*.81,-t*.79)*.53;\n vec2 q=abs(fract((p+rip*4.8)*.137)-.5);\n float seam=smoothstep(.442,.5,max(q.x,q.y));\n float rim=1.-smoothstep(93.,106.,max(abs(p.x),1.21*abs(p.y-276.)));\n float day=1.-smoothstep(6.,68.,abs(p.x));\n float oil=(.411+.27*noise(p*.043+t*.139));\n vec3 shallow=mix(vec3(.018,.234,.303),tint*.78,oil);\n vec3 bed=mix(shallow*.83,shallow,smoothstep(.5,.88,rim))*(.808+caustics*.43-.161*seam);\n float fresnel=.315+.52*pow(1.-clamp(edge,0.,1.),2.);\n vec3 c=mix(bed,mirror*vec3(.89,.935,1.04),fresnel);\n float crest=smoothstep(.17,.752,rip.y+.27*rip.x);\n c+=vec3(.74,.975,1.)*crest*(.058+.23*day);\n c+=max(vec3(0.),mirror-.56)*vec3(.83,.69,.53)*(.7+crest);\n c+=tint*(.062+.076*caustics)*rim;\n float ringA=abs(d-wave+1.13*rip.y);\n c+=vec3(1.,.935,.81)*(exp2(-ringA*.51)+exp2(-abs(ringA-7.)*.54)*.41)*inner;\n vec2 a=vec2(abs(p.x)-83.,p.y-342.);\n float spray=length(a*vec2(.89,1.1));\n float ripples=sin(spray*2.13-t*6.7+.99*rip.y);\n c+=vec3(.42,.925,.89)*exp2(-spray*.155)*(.76+.36*ripples+.22*sin(t*4.4));\n return c;\n}\n\nvoid main(){\n if(pass==1&&(world.y<=eye.w+.021||k==7))discard;\n if(roadState.x>.1){\n  vec2 dd=(k==1?anchor:world.xz)-roadGate.xy;\n  float dp=dot(dd,roadGate.zw),u=abs(dot(dd,vec2(-roadGate.w,roadGate.z)));\n  bool room=roadState.y==3.||roadState.y==6.;\n  bool inside=room||roadState.y==5.&&which==0;\n  if(album==0){\n   float w=inside?(room?19.9:31.):roadState.x+7.+max(dp,0.)*.74;\n   if(roadState.y==6.&&dp>=59.94)discard;\n   if(dp>=-.03&&(u<w&&(!inside||world.y<73.0||dp>64.)||dp>22.&&roadState.z>23.&&(!inside||dp>63.)))discard;\n   if(roadState.z>99.&&dp>-22.&&u<roadState.z*3.)discard;\n  }else if(dp<-.3&&k!=2&&k!=4&&k!=5&&k!=10&&k!=15&&roadState.z<57.)discard;\n }\n if((roadState.y==6.||roadState.y==3.)&&album==1){\n  // Intersect the ray with the doorway. The vault can't bleed through the\n  // original facade even when the player looks in from across the court.\n  if(roadState.z<-.1&&k!=2&&k!=4&&k!=5){\n   float a=-roadState.z/max(.01,eye.z-world.z);\n   vec2 pt=mix(eye.xy,world.xy,a);\n   if(abs(pt.x-roadGate.x)>20.2||pt.y>72.3)discard;\n  }\n  if(k==19){result=vec4(lunette(world,light.x),1.);return;}\n }\n if(k==17&&album==0){result=vec4(fireColor(world,light.x,cabin.z),0.);return;}\n if(album==1&&k==17){\n   float t=light.x;\n   vec2 p=vec2((world.x+world.z+world.y*.31)*.24,world.y*.037+t*1.72);\n   float a=noise(p),b=noise(p*vec2(2.1,2.7));\n   vec3 water=mix(vec3(.023,.31,.43),vec3(.72,.984,1.),smoothstep(.21,.95,a*.66+b*.5));\n   result=vec4(water*vec3(.88-light.w*.46,.93-light.w*.21,1.),1.);return;\n }\n if(album==1&&k==18){\n   vec2 z=world.xz*.0037+vec2(.032,.015)*light.x;\n   float cloud=noise(z)+noise(2.67*z)*.5+.25*noise(z*5.3);\n   float range=smoothstep(303.,1900.,distance(eye.xz,world.xz));\n   vec3 low=mix(vec3(.404,.63,.76),vec3(.048,.115,.242),light.w)+light.z*vec3(.42,-.126,-.13);\n   vec3 fog=mix(low,weather,range)+smoothstep(.53,1.42,cloud)*vec3(.3,.26,.31)*(1.-.66*light.w);\n   result=vec4(fog,1.);return;\n }\n if(album==1&&k==16){result=vec4(m.rgb,1.);return;}\n vec2 dims=vec2(textureSize(book,0));\n vec2 px=uv*dims;\n vec2 fw=max(fwidth(px),vec2(.05)),b=floor(px+.5);\n float lod=clamp(log2(max(fw.x,fw.y))-.58,0.,1.65);\n vec2 texel=b+clamp((px-b)/min(vec2(1.),max(fw,vec2(.15))),vec2(-.50),vec2(.50));\n vec4 s=textureLod(book,texel/dims,lod);\n if(k==4){\n   float a=s.a*m.a*smoothstep(1.6,30.,length(world-eye.xyz));\n   a*=mix(.94,.69,float(which==2&&album==0));\n   result=vec4(m.rgb,a);return;\n }\n if(k==5||k==10){result=vec4(.041,.029,.067,s.a*m.a);return;}\n if(k==12){result=vec4(s.rgb*m.rgb,s.a*m.a);return;}\n if(s.a<.39)discard;\n if(k==2&&(album==1?centerD<14.:which==0&&centerD<21.))discard;\n float t=light.x,r=light.y,e=light.z,n=light.w,h=1.-e-n;\n vec3 ray=world-eye.xyz;\n float dist=length(ray);\n ray/=max(.01,dist);\n vec3 a=s.rgb*m.rgb;\n float vis=album==1?.955:lit();\n bool person=(k==2&&(which!=2||album==1))||(k==6&&which==2);\n if(k==1)vis=.44+.56*vis;\n if(person)vis=.76+.24*vis;\n vec3 direct=h*vec3(1.025,1.0,.919)+e*vec3(1.051,.78,.595)+n*vec3(.338,.505,.749);\n if(which==2&&album==0)direct=k==3?vec3(.784,.878,.969):k==1?vec3(.88,.98,1.07):vec3(.827,.81,.793);\n vec3 shadeCol=vec3(.584,.715,.89)+n*vec3(.047,.00,-.016);\n vec3 col=a*mix(direct,direct*shadeCol,(1.-vis)*(.82-.51*r));\n col=mix(col,col*vec3(.72,.842,.95)+vec3(.004,.02,.043),r*.88);\n vec3 illum=lamp(world)*(.955+.029*sin(t*3.37+world.z*.006)+.023*sin(t*5.03));\n illum*=.056+.479*e+.98*n+.066*r;\n if(album==1&&roadState.y==3.){col=a*vec3(.70,.49,.37);illum*=1.23;}\n if(album==1&&roadState.y==6.){col=poolRoom(a,world,t,k,illum,person);illum*=person?.067:.66;}\n if(album==1&&roadState.y==2.&&k==1)col+=a*vec3(.21,.03,.19);\n if(album==1&&person)col+=a*vec3(.24,.18,.11)*n;\n col+=min(illum,vec3(.924,.723,.623))*(a*.69+vec3(.19,.147,.089));\n if(k==14)col=mix(col,a*vec3(.613,.68,.801)+illum*.21,.338*n);\n if(k==15)col=mix(col,a*vec3(.924,.898,1.),.52*n+.14);\n if(k==11||k==13){\n   col=mix(col,a*(1.04+.34*n),clamp(.36+.61*n+.42*e,0.,.99));\n }\n if(person)col=mix(col,a*vec3(1.02,.993,.961),.135+.31*n);\n if(k==6&&which!=2)col=mix(col,a*vec3(1.1,1.04,.99),.79);\n if(which==2&&album==0&&k==0&&a.r>.68&&a.g>.4)col=max(col,a*vec3(1.09,1.036,.99));\n bool inside=cabin.x>.5&&world.z>134.&&world.y>62.;\n if(inside){\n  vec3 firePoint=world-vec3(577.,85.,210.);\n  vec3 tint=vec3(1.,.443,.137);\n  float pulse=.949+.077*sin(t*8.7)+.041*sin(t*12.3+world.z*.16);\n  float wood=pulse*(1.+cabin.z*.6)/(1.+.0028*dot(firePoint,firePoint));\n  vec3 wax1=world-vec3(503.,97.,159.);\n  vec3 wax2=world-vec3(557.,96.,162.);\n  float taper=cabin.w*(1./(1.+.0115*dot(wax1,wax1))+1./(1.+.014*dot(wax2,wax2)));\n  float cold=exp(-abs(world.z-143.)*.047)*smoothstep(61.,103.,world.y);\n  vec3 warm=wood*tint*1.786+taper*vec3(1.,.682,.323)*pulse*1.35;\n  float shine=1.0;\n  float indoors=.88+.075*smoothstep(66.,93.,world.y);\n  if(world.y<86.05&&world.z>148.&&world.z<172.&&world.x>491.&&world.x<569.)shine=.65+.35*smoothstep(81.,86.,world.y);\n  col=a*vec3(.637,.569,.518)*indoors+warm*(a*.746+vec3(.117,.079,.017))+cold*a*vec3(.073,.195,.282);\n  col+=illum*.37*(a+vec3(.154,.094,.025));\n  // 桌面短距离的接触阴影。杯底、托盘和书页会压暗各自遮住的木纹。\n  if(world.y>85.93&&world.y<86.25&&world.z>145.&&world.z<173.){\n    vec2 p=world.xz;\n    float a=length((p-vec2(526.,164.4))*vec2(.91,.99));\n    float b=length((p-vec2(515.31,157.68))*vec2(.961,.85));\n    vec2 edge=max(abs(p-vec2(540.8,164.76))-vec2(7.42,4.82),vec2(0.));\n    float shadow=.45*exp(-a*a*.045)+.61*exp(-b*b*.064)+.57*exp(-dot(edge,edge)*.57);\n    shadow+=.32*exp(-pow(length(p-vec2(550.2,154.1)),2.)*.032);\n    shine*=1.-clamp(shadow,.0,.84);\n  }\n  if(abs(world.y-86.51)<.04)shine*=.89-.46*exp2(-.146*pow(length(world.xz-vec2(526.,164.4)),2.));\n  if(abs(world.y-90.58)<.012&&length(world.xz-vec2(526.,164.4))<2.26){\n    vec2 uvTea=world.xz-vec2(526.1,164.4);\n    col*=.833+.081*cos(uvTea.y*.81+light.x*.63);\n    col+=vec3(.95,.726,.322)*smoothstep(.64,.91,cos(uvTea.x+light.x*.14))*exp(-pow(abs(length(uvTea)-1.81),2.)*87.)*.741;\n  }\n  col*=shine;\n  if(world.x>577.&&world.x<586.&&world.y>77.&&world.y<104.&&a.r>.751&&a.g>.28)\n    col=max(col,a*vec3(1.39,1.18,.89));\n  if(world.y>88.&&a.r>.87&&a.g>.626&&a.b<.55)col=max(col,a*1.14);\n }\n if(!inside&&(k==3||k==7)){\n  vec2 xz=world.xz;\n  float edge=clamp(-ray.y,0.,1.);\n  bool water=k==7;\n  if(cabin.x<.5&&pass==0&&(water||r>.002)&&abs(eye.w-world.y)<2.7){\n   vec2 st=gl_FragCoord.xy/screen.xy;\n   vec2 rip=ripples(xz,t);\n   float d=clamp(135./max(10.,dist),.19,1.27);\n   float peak=0.;\n   if(r>.018){\n    peak=ring(xz*.055,t)+ring((xz+vec2(7.75,11.))*.059,t+.47);\n    rip+=r*peak*.98;\n   }\n   vec2 delta=rip*vec2(.016,.049)*d;\n   vec3 mirror=textureLod(reflection,clamp(st+delta*(water?1.:.53),.001,.999),water?.45:1.25).rgb;\n   if(water){\n    float gloss=pow(1.-edge,2.43);\n    vec3 ink=h*vec3(.087,.405,.494)+e*vec3(.149,.23,.335)+n*vec3(.019,.113,.172);\n    vec3 bed=mix(ink,ink*vec3(.41,.65,.67),smoothstep(.13,.69,edge));\n    float shine=smoothstep(.46,.85,rip.y+.1*rip.x);\n    col=mix(bed+a*vec3(.104,.18,.22),mirror*vec3(.95,.99,1.05),.37+.49*gloss);\n    col+=vec3(.083,.18,.22)*shine*(1.-edge)*(.9-.48*n);\n    vec3 lampHit=max(vec3(0.),mirror-.51);\n    col+=lampHit*vec3(.79,.58,.44)*(.64+shine);\n    vec3 v=normalize(vec3(ray.x+rip.x*.23,-ray.y+rip.y*.29,ray.z+rip.x*.15));\n    float highlight=pow(max(0.,dot(v,moon.xyz)),625.);\n    // 月亮在波峰上跳成细长的亮片，波谷保持暗蓝。\n    float deviation=abs(dot(ray.xz,vec2(moon.z,-moon.x)))+.026*rip.x;\n    float path=exp2(-deviation*deviation*182.-pow(abs(edge-abs(moon.y)),2.)*12.)*smoothstep(.04,.72,dot(ray.xz,moon.xz));\n    float glimmer=path*smoothstep(.33,.79,rip.y+.38*rip.x)*(.48+.37*n);\n    col+=mix(vec3(1.,.658,.33),vec3(.64,.855,1.),n)*(highlight*(.419+.48*shine)+glimmer)*(1.-r);\n    if(album==1&&roadState.y==6.)col=mineral(xz,t,edge,rip,mirror,dist);\n   }else{\n    float puddle=noise(xz*.025)+.36*noise(xz*.088);\n    float damp=(.096+.52*smoothstep(.52,.98,puddle))*(1.-edge*.84);\n    col=mix(col*.93,mirror*r*.91+col*(1.-r),damp*r);\n    col+=max(vec3(0.),mirror-.38)*r*vec3(.189,.138,.096);\n   }\n   col+=vec3(.59,.77,.93)*peak*.53*r*min(1.,d*1.7);\n  }\n  if(k==3)col*=1.+.013*sin(xz.x*.06+xz.y*.079+t*.15)+.023*(hash(floor(xz*.6))-.5);\n }\n float faraway=smoothstep(77.,1250.,dist);\n float haze=1.-exp2(-max(0.,dist-88.)*(.00098+r*.00083)*(which==4&&album==0?.85:1.));\n float bank=.075*exp2(-.026*abs(world.y-10.))*(.7+.3*sin(world.x*.028+world.z*.009+t*.197))*smoothstep(100.,410.,dist);\n if(album==1&&roadState.y==6.)col=mix(col,vec3(.24,.39,.506),haze*.34+bank*.88);\n else col=mix(col,weather,min(.97,haze*.80+bank+faraway*.075));\n if(roadState.x>.1){\n   if(album==0)col=mix(col,weather,smoothstep(143.,332.,roadState.z));\n   else{\n    if(roadState.y==1.&&k==3){\n      float depth=dot(world.xz-roadGate.xy,roadGate.zw);\n      float rough=2.*noise(world.xz*.111)-1.;\n      float blend=smoothstep(1.,106.,depth+rough*12.);\n      col*=mix(vec3(.56,.48,.53)+vec3(.16)*h+.122*rough,vec3(1.),blend);\n    }\n    if(roadState.y==3.)col=mix(col,col*vec3(1.05,1.019,.975),.77);\n    if(k==11)col=max(col,a*(1.-smoothstep(125.,850.,dist)*.37));\n   }\n }\n vec3 hl=max(col-.72,vec3(0.));\n col=min(col,vec3(.72))+.32*(1.-exp(-hl*3.13));\n result=vec4(col,inside?0.:1.);\n}\n","sky":"#version 300 es\nprecision highp float;\nin vec2 v;\nout vec4 result;\nuniform highp sampler2D sky;\nuniform vec4 rot,light,lens,moon;\nuniform vec3 weather;\nuniform int pass;\nuniform float festival,skyShift;\nuniform int greeting;\nfloat hash(vec2 p){\n vec3 u=fract(p.xyx*vec3(.1031,.103,.0973));u+=dot(u,u.yzx+31.32);return fract((u.x+u.y)*u.z);\n}\nfloat noise(vec2 p){\n vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 a=floor(p);\n return mix(mix(hash(a),hash(a+vec2(1.,0)),f.x),mix(hash(a+vec2(0.,1)),hash(a+1.),f.x),f.y);\n}\nvec3 sheet(vec2 p,float u,float n){\n p.x=1.-abs(mod(p.x,2.)-1.);\n return texture(sky,(vec2(u,n)+clamp(p,.002,.998))*vec2(.5,.25)).rgb;\n}\nfloat stars(vec2 p,float t){\n vec2 id=floor(p);\n float s=hash(id);\n if(s>.176)return 0.;\n vec2 q=fract(p)-(.11+.78*vec2(hash(id+34.),hash(id+73.)));\n float size=.011+.033*hash(id+7.);\n float g=exp2(-dot(q,q)/(size*size));\n if(s<.0017)g+=.51*exp(-36.*min(abs(q.x),abs(q.y))-11.*length(q));\n return g*(.66+.34*cos(s*400.+t*(1.+4.*s)));\n}\nfloat shooting(vec2 p,float t){\n float id=floor(t/14.);\n float event=mod(t,14.)-1.8;\n if(event>1.21||event<0.)return 0.;\n vec2 pos=vec2((hash(vec2(id,9.))-.5)*1.26,.39+.29*hash(vec2(id,8.)));\n vec2 d=normalize(vec2(-1.,-.48));\n vec2 q=p-pos-.52*event*d;\n float x=dot(q,d),y=dot(q,vec2(-d.y,d.x));\n float f=exp(-abs(y)*720.)*smoothstep(-.232,0.,x)*(1.-smoothstep(.0,.004,x))*.75+exp2(-dot(q,q)*28400.)*.83;\n return f*smoothstep(0.,.27,event)*(1.-smoothstep(.58,1.21,event));\n}\n// 风从湖面拂过，两层薄光沿同一片天幕流动。倒影也沿用同一个方向。\nvec3 curtains(float az,float height,float t){\n float alpha=smoothstep(.085,.245,height)*(1.-smoothstep(.64,.94,height));\n if(alpha<=.002)return vec3(0.);\n vec3 aurora=vec3(0.);\n for(int j=0;j<2;j++){\n  float d=float(j),x=az+d*1.91+t*(.015+.011*d);\n  float ripple=sin(x*4.+.17*t+d*.7);\n  float lane=x+.13*ripple+.062*sin(x*8.-t*.258);\n  float fold=sin(12.*lane+.23*t);\n  float heel=.292+d*.125+.099*sin(x*3.-.73)+.045*fold+.013*sin(lane*19.-t*.37);\n  float y=height-heel;\n  float strand=lane*123.+5.5*height+2.1*sin(lane*15.-t*.29);\n  float ray=noise(vec2(strand,t*.22+d))+noise(vec2(strand*2.93,t*.37))*.52;\n  float fade=.45+.55*pow(.5+.5*sin(x*5.-.3*t),2.);\n  float cloth=smoothstep(-.036,.019,y)*exp(-max(0.,y)*(8.2-3.37*ray))*(.29+.39*ray);\n  float hem=exp2(-abs(y)*61.)*.32;\n  vec3 hue=mix(vec3(.076,.924,.673),vec3(.359,.229,.879),clamp(4.9*y+.34*d,0.,1.));\n  aurora+=hue*(cloth+hem)*fade*(.61-.19*d);\n }\n return aurora*alpha;\n}\nfloat shootingStar(vec2 p,float phase,float seed){\n if(phase<0.||phase>1.45)return 0.;\n float k=hash(vec2(seed,39.));\n float x=mod(p.x+1.04719755,2.0943951)-1.04719755;\n vec2 dirt=normalize(vec2(1.,.37+.48*k));\n vec2 center=vec2((hash(vec2(seed,14.))-.5)*.99,.405+.267*hash(vec2(seed,11.)));\n if(seed==0.)center=vec2(-.135,.444);\n vec2 at=vec2(x,p.y)-center+dirt*(phase-.54)*(.47+.09*k);\n float h=dot(at,dirt),v=abs(dot(at,vec2(dirt.y,-dirt.x)));\n float tail=exp(-v*909.)*smoothstep(.0,.319,.319-h)*(1.-smoothstep(.0,.006,-h));\n float spark=exp2(-dot(at,at)*38600.)+exp2(-dot(at,at)*2119.)*.188;\n return (.967*tail+spark)*smoothstep(.0,.212,phase)*(1.-smoothstep(.739,1.44,phase));\n}\nvoid main(){\n vec2 st=(v*2.-1.)/lens.xy;\n float z=rot.w-st.y*rot.z;\n vec3 ray=normalize(vec3(-rot.x*z+rot.y*st.x,rot.z+st.y*rot.w,-rot.y*z-rot.x*st.x));\n if(pass==1)ray.y*=-1.;\n float t=light.x,r=light.y,e=light.z,n=light.w,h=1.-e-n;\n float angle=atan(-ray.x,-ray.z)-skyShift;angle=atan(sin(angle),cos(angle));\n vec2 p=vec2(angle*.63661977+.45,ray.y);\n vec2 drift=vec2(p.x+t*.005,.79-.85*ray.y);\n vec2 ridge=vec2(p.x,.581-1.43*ray.y);\n vec3 clouds=sheet(drift,1.,0.)*h+sheet(drift,1.,1.)*e;\n vec3 vapor=sheet(drift,1.,3.);\n vec3 cosmos=sheet(vec2(p.x-.09+.0006*t,.82-.953*ray.y),1.,2.);\n float line=smoothstep(-.08,.51,ray.y);\n vec3 night=mix(vec3(.079,.181,.318),vec3(.022,.032,.113),line)+cosmos*vec3(.69,.78,.86);\n vec2 sh=vec2(p.x,ray.y*.638);\n float w=sh.y-.088*sin(3.7*p.x-.98)-.273;\n float star=stars(sh*47.,t)+.46*stars(sh*96.,t*.7);\n night+=vec3(.734,.891,1.)*star*smoothstep(.02,.24,ray.y);\n float band=noise(sh*10.)*.6+noise(sh*24.)*.26+noise(sh*64.)*.14;\n night+=vec3(.135,.109,.197)*exp2(-w*w*87.)*smoothstep(.24,.82,band);\n night+=shooting(vec2(angle+moon.w,ray.y),t)*vec3(.80,.891,1.);\n if((greeting>0||(festival>0.&&festival<31.))&&ray.y>.063){\n  float rise=greeting>0?.856:smoothstep(.2,4.13,festival)*(1.-smoothstep(14.81,30.94,festival));\n  night+=curtains(angle+moon.w,ray.y,festival)*rise;\n  float elapse=(greeting>0?mod(festival,22.):festival)/.697;\n  for(int i=0;i<3;i++){\n   float j=floor(elapse)-float(i);\n   if(j<0.||j>18.)continue;\n   float phase=(elapse-j)*.697;\n   vec3 hue=mod(j,3.)<1.?vec3(.98,.84,.632):vec3(.716,.903,1.);\n   night+=hue*shootingStar(vec2(angle+moon.w,ray.y),phase,j);\n  }\n }\n vec3 color=clouds+night*n;\n vec3 ridgeColor=sheet(ridge,0.,0.)*h+sheet(ridge,0.,1.)*e+sheet(ridge,0.,2.)*n*vec3(.83,1.24,1.82);\n float hill=1.-smoothstep(.075,.157,ray.y);\n color=mix(color,ridgeColor,hill);\n vec3 storm=mix(vapor,sheet(ridge,0.,3.)*.94,hill);\n // 雨中放灯时云层露出一角，水面与雨声照旧。\n float opening=festival<31.?smoothstep(.0,2.3,festival)*(1.-smoothstep(14.,31.,festival)):0.;\n float cloudCover=r*(1.-.924*opening*smoothstep(.086,.227,ray.y));\n color=mix(color,storm*(h*vec3(.91,.98,1.06)+e*vec3(.924,.75,.71)+n*vec3(.14,.239,.41)),cloudCover*.912);\n // 光源方向固定在世界坐标，月面和倒影沿用同一条射线。\n vec3 delta=ray-moon.xyz;\n float d=length(delta);\n vec3 origin=vec3(-rot.x*rot.w,rot.z,-rot.y*rot.w);if(pass==1)origin.y*=-1.;\n float q=dot(delta,origin)/max(.44,dot(moon.xyz,origin));\n if(d<.44)d=sqrt(d*d+q*q);\n vec3 hot=mix(vec3(1.,.637,.239),vec3(.39,.669,.99),n);\n float brighten=(1.-.958*cloudCover)*smoothstep(.024,.161,ray.y);\n color+=hot*(.157*exp(-d*4.2)+.41*exp(-d*13.)+.73*exp(-abs(d-.048)*75.))*brighten;\n float disc=1.-smoothstep(.046,.0486,d);\n // 月海和环形山。用局部月面坐标，环视时保持纹理跟随月亮。\n if(disc>.0){\n   vec3 axis=normalize(vec3(moon.z,0.,-moon.x));\n   vec2 disk=vec2(dot(ray,axis),dot(ray,cross(moon.xyz,axis)))/.0486;\n   float z=sqrt(max(.0,1.-dot(disk,disk)));\n   vec2 coord=disk*(1.2-.21*z);\n   float earth=noise(coord*3.1+51.)+.52*noise(coord*7.7)+.27*noise(coord*24.6+15.);\n   float maria=smoothstep(.823,1.286,earth+coord.x*.22);\n   float detail=.033*noise(coord*26.)+.014*noise(coord*52.);\n   vec2 c=coord*4.1;vec2 cell=floor(c);\n   float r=length(fract(c)-.5),rim=(.07+.21*hash(cell));\n   float craters=(smoothstep(-.06,.02,r-rim)-smoothstep(.027,.105,r-rim))*.065-.028*(1.-smoothstep(.0,rim,r));\n   vec3 pearl=mix(vec3(1.,.963,.75),vec3(.774,.866,.893)+vec3(craters-detail)-maria*vec3(.168,.12,.077)+.074*(1.-z),n);\n   color=mix(color,pearl,disc*brighten);\n }\n color=mix(weather,color,smoothstep(-.076,.06,ray.y));\n result=vec4(color,1.);\n}\n","post":"#version 300 es\nprecision highp float;\nuniform highp sampler2D viewMap;\nuniform vec4 light,screen,cabin,lens,eye,rot;\nin vec2 v;\nout vec4 result;\nfloat hash(vec2 p){\n vec3 h=fract(p.xyx*vec3(.1031,.1371,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);\n}\nfloat rainLayer(float f,float t){\n vec2 p=(v-.5)*vec2(screen.x/screen.y,1.);\n p.x-=p.y*(.13+.022*cos(t*.42));\n p.y+=t*(1.48+f*.57);\n vec2 w=p*vec2(142.,12.)/f;\n vec2 id=floor(w);float speed=hash(vec2(id.x,8.32));\n w.y+=t*(.4+10.*speed);id=floor(w);\n float n=hash(id);\n vec2 d=abs(fract(w)-vec2(.18+.64*n,.5));\n float a=smoothstep(.807,.972,n);\n return a*(1.-smoothstep(.0,.102,d.x))*(1.-smoothstep(.011,.19+.17*speed,d.y));\n}\n// 水珠锚在实际的玻璃上。推动木窗时连同折射的光点一起滑走。\nvec3 droplets(vec2 plane,float time,float density){\n vec2 z=plane*vec2(.472,.251)*density,cell=floor(z);\n float lane=hash(vec2(cell.x,38.13));\n z.y+=time*(.41+1.34*lane)*density;\n cell=floor(z);float seed=hash(cell);\n vec2 u=fract(z)-vec2(.51+.29*sin(seed*661.+cell.y),.43+.18*lane);\n u.x+=.028*sin(13.1*u.y+lane*100.);\n u.y*=1.71;\n float radius=.013+.064*pow(hash(cell-184.38),2.);\n u/=radius;\n float d=length(u),bead=(1.-smoothstep(.68,1.02,d))*smoothstep(.278,.7,seed);\n float stem=(1.-smoothstep(.036,.277,abs(u.x)))*smoothstep(.14,.78,u.y)*(1.-smoothstep(.85,7.,u.y))*step(.87,seed);\n return vec3(u*vec2(.63,.97)*bead,bead*.65+stem*.46);\n}\nvec3 wetWindow(vec3 col,float rain,float t){\n vec2 st=(v*2.-1.)/lens.xy;\n float z=rot.w-st.y*rot.z;\n vec3 ray=vec3(-rot.x*z+rot.y*st.x,rot.z+st.y*rot.w,-rot.y*z-rot.x*st.x);\n if(ray.z>=-.0001||textureLod(viewMap,v,0.).a<.98)return col;\n vec3 meet=eye.xyz+ray*((145.35-eye.z)/ray.z);\n if(meet.y<84.||meet.y>131.||abs(meet.x-530.)>54.)return col;\n float x=meet.x-530.;\n float movement=24.*cabin.y*float(meet.y<117.7);\n bool glass=abs(x)>movement;\n float drop=rainLayer(.73,t)*.61+rainLayer(.41,t+77.)*.46;\n col+=drop*rain*vec3(.55,.77,.93);\n if(!glass)return col;\n vec2 pane=vec2(x-sign(x)*movement,meet.y);\n vec3 lightSpot=vec3(1.,.627,.266)*cabin.w*(.023+.004*sin(t*3.6));\n col+=vec3(.028,.049,.077)+lightSpot*exp(-.16*abs(meet.y-96.));\n if(rain<.01)return col;\n vec3 smear=droplets(pane,t*.56,1.)+droplets(pane+7.,t*.144,1.518)*.83;\n vec2 tiny=pane*vec2(1.33,1.04);vec2 id=floor(tiny);\n vec2 q=fract(tiny)-vec2(.25+.5*hash(id),.25+.5*hash(id+19.8));\n float sparkle=(1.-smoothstep(.015,.067,length(q)))*smoothstep(.58,.97,hash(id-111.));\n vec2 uv=clamp(v+smear.xy*vec2(.028,.057),.001,.999);\n vec3 ref=textureLod(viewMap,uv,1.28).rgb;\n vec3 water=ref*.78+vec3(.163,.216,.282)*(.51+max(.0,-smear.y)*2.17);\n float condensation=.085+.052*cos(pane.x*1.62+pane.y*.06);\n vec3 mist=mix(col,textureLod(viewMap,v,2.17).rgb+vec3(.02,.04,.058),condensation*rain);\n return mix(mist,water,clamp(smear.z*1.46*rain,0.,1.))+sparkle*rain*vec3(.159,.23,.31);\n}\nvoid main(){\n float t=light.x,r=light.y,n=light.w;\n vec3 c=textureLod(viewMap,v,0.).rgb;\n vec3 s=textureLod(viewMap,v,2.11).rgb;\n vec3 g=textureLod(viewMap,v,3.83).rgb;\n vec3 w=textureLod(viewMap,v,5.26).rgb;\n vec3 bloom=.18*s+.46*g+.36*w;\n float hot=max(max(bloom.r,bloom.b*.82),bloom.g);\n c+=bloom*smoothstep(.34-.16*n,.98,hot)*(.036+.071*light.z+.127*n);\n c+=max(vec3(0.),s-.67)*.073;\n float gray=dot(c,vec3(.21,.69,.10));\n c=mix(vec3(gray),c,1.066);\n c=(c-.36)*(1.054+n*.012)+.368+vec3(.004,.009,.02)*n;\n vec2 q=(v-.5);\n c*=1.-.387*pow(max(.0,1.84*dot(q,q)),1.46);\n if(cabin.x>.5)c=wetWindow(c,r,t);\n else if(r>.001){\n   float rain=rainLayer(1.04,t)+.57*rainLayer(.581,t+59.)+.617*rainLayer(1.68,t-17.);\n   c=mix(c,vec3(.85,.922,.984),min(1.,rain*r*.365));\n }\n c+=vec3((hash(gl_FragCoord.xy)-.5)*.0045);\n result=vec4(c,1.);\n}\n"},"sky":"assets/cf187dd9b2c53570976.webp","step":"assets/61d3d7e2db950c5daff.mp3"}}
;
function makeTrip(place){return localPassage(place,{"HALL":{"name":"训练场","label":"训练学院 · 广场","file":"hall.html?v=moon-317a","picture":"assets/b0740e13c5cc3c680a4.webp"},"FARM":{"name":"欧卡涅的庄园","label":"石阶下的南牧场","file":"farm.html?v=moon-317a","picture":"assets/33c7b573cc5389fd176.webp"},"INN":{"name":"林间酒馆","label":"森林深处的灯火","file":"inn.html?v=moon-317a","picture":"assets/dfd1d98398b4faa940b.webp"},"EDGE":{"name":"边境的村落","label":"石墙内的山脚小镇","file":"edge.html?v=moon-317a","picture":"assets/2a407c70c0efc1f38eb.webp"},"LAKE":{"name":"木莲湖畔","label":"水中有一轮月亮","file":"lake.html?v=moon-317a","picture":"assets/9cef274746b243592ef.webp"}},"<style>:host{all:initial;--fg:#fff4d9;--gold:#f0cc8a;--body:\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft Yahei\",system-ui,sans-serif;--head:\"Songti SC\",STSong,\"Noto Serif CJK SC\",serif;position:fixed;inset:0;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:19;font:14px/1.5 var(--body);color:var(--fg);-webkit-tap-highlight-color:transparent;--inset:max(22px,max(env(safe-area-inset-right),var(--outer-right,0px)))}\n:host([hidden]),[hidden]{display:none!important}*{box-sizing:border-box}\nbutton{border:0;background:transparent;font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;letter-spacing:.055em;transition:opacity .2s,background-color .2s;touch-action:manipulation}\nbutton:focus-visible{outline:2px solid #ffd692;outline-offset:4px}\nbutton>svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none;pointer-events:none}\n#map,#hover{border:1px solid #fff1be45;background:linear-gradient(145deg,#25312df2,#111d1cdb);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);text-shadow:0 1px 4px #080d07;box-shadow:0 3px 18px #16140733,inset 0 1px 0 #ffffef08;pointer-events:auto}\n#map{position:absolute;right:var(--inset);top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));height:42px;gap:8px;padding:0 16px;border-radius:30px;font-size:13px}\n#map svg{width:17px;color:#ffe4a8}\n#hover{position:absolute;border-radius:10px;padding:6px 11px;font-size:12px;letter-spacing:.08em;pointer-events:none}\n#map:active{transform:scale(.96)}\n:host(.quiet) #map{opacity:.64}\n#road,#pass{position:absolute;inset:0;display:grid;place-items:center;pointer-events:auto}\n#road{padding:18px;background:radial-gradient(ellipse at 50% 48%,#29281635,#051718b5),#0817157a;backdrop-filter:blur(11px);-webkit-backdrop-filter:blur(11px);animation:show .26s both}\n@keyframes show{0%{opacity:0}100%{opacity:1}}\n@keyframes unfold{from{transform:translateY(9px) scale(.974);opacity:0}to{transform:none;opacity:1}}\n#pass{background:#101c19;opacity:0;transition:opacity .44s ease-in-out;z-index:3}\n#pass:not(.go){pointer-events:none}#pass.go{opacity:1}#pass span{color:#ffde9f;font:500 18px var(--head);letter-spacing:.23em}\n#pass span:before,#pass span:after{content:\"\";display:inline-block;position:relative;top:-.16em;transform:rotate(45deg);width:5px;height:5px;margin:0 14px;background:#dbb778}\n@media(hover:hover){#leave:hover,#map:hover,:host(.quiet) #map:hover{background-color:#7b5c39;opacity:1;color:#ffdf9e}.station:not(:disabled):hover .picture{transform:translateY(-5px);box-shadow:0 14px 21px #020b0954,0 0 0 1px #fbe6aa}.station:not(:disabled):hover img,.station:focus-visible img{transform:scale(1.066)}.station:not(:disabled):hover em,.station:focus-visible em{background:#ffdfa2;color:#47301b}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n#trail{position:absolute;top:max(23px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:calc(var(--inset) + 95px);padding:0 16px;height:42px;gap:8px;font-size:13px;border-radius:30px;background:linear-gradient(135deg,#263a32ee,#122124ea);box-shadow:0 3px 18px #16140733,inset 0 1px 0 #ffffef08;pointer-events:auto;border:1px solid #fce4a552;color:#ffebbf;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}\n#trail svg{color:#ffda8c;width:17px}\n#trail:active{transform:scale(.96)}\n#map,#trail{transition:opacity .51s,background .2s}\n:host(.quiet) #trail{opacity:.7}\n:host(.faint) #map,:host(.faint) #trail{opacity:.45}\n:host(.bare) #map,:host(.bare) #trail{opacity:0;pointer-events:none}\n@media(hover:hover){:host(:not(.bare)) #trail:hover,:host(:not(.bare)) #map:hover{opacity:1;color:#ffdb96;background:#4c4633}}\n@media(max-width:700px){\n #map{top:max(17px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:max(16px,max(env(safe-area-inset-right),var(--outer-right,0px)));padding:0 13px;height:37px;font-size:12px}\n #trail{top:max(17px,max(env(safe-area-inset-top),var(--outer-top,0px)));right:calc(max(16px,max(env(safe-area-inset-right),var(--outer-right,0px))) + 84px);height:37px;font-size:12px;padding:0 13px}\n}\n@media(max-width:360px) and (orientation:portrait){#map,#trail{gap:5px;padding-inline:10px}#trail{right:85px}#scroll{padding-inline:15px}}\n@media(max-height:550px){#map,#trail{height:36px;top:max(12px,max(env(safe-area-inset-top),var(--outer-top,0px)));font-size:12px}#map{right:max(12px,max(env(safe-area-inset-right),var(--outer-right,0px)))}#trail{right:calc(max(12px,max(env(safe-area-inset-right),var(--outer-right,0px))) + 92px)}}\n:host(.companions) :is(#trail,#map,#hover),:host(.starStart) :is(#trail,#map,#hover),:host(.inGame) :is(#trail,#map,#hover){display:none!important}\n/* Travel board. Each room belongs to the courtyard; walks are grouped by their two end points. */\n#road{padding:max(14px,max(env(safe-area-inset-top),var(--outer-top,0px))) max(14px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(14px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(14px,max(env(safe-area-inset-left),var(--outer-left,0px)));background:#04142392;overscroll-behavior:contain}\n#scroll{--g:clamp(9px,1.1vw,15px);--row:clamp(92px,18vh,186px);--last:clamp(83px,14.5vh,160px);--round:16px;width:min(1050px,100%);max-height:100%;overflow-y:auto;scrollbar-width:thin;overscroll-behavior:contain;touch-action:pan-y;border-radius:28px;position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:stretch;background:radial-gradient(ellipse at 18% -15%,#37536388,transparent 61%),linear-gradient(135deg,#152f39f5,#102332fc 68%,#152d37fa);box-shadow:0 27px 100px #0008,inset 0 0 70px #3c635819;padding:24px 32px 28px;border:1px solid #ebc88268;animation:unfold .31s ease-out both}\n#mapHead{display:flex;align-items:center;gap:16px;flex:none;order:-1;width:100%;margin:0 0 17px}\n#mapHead .crest{width:43px;flex:none;color:var(--gold);order:-3}\n#mapHead .crest svg{display:block}\n#rtitle{font:600 28px/1.4 var(--head);margin:0;letter-spacing:.144em;white-space:nowrap;order:-2}\n#rsubtitle{margin:0 auto 0 0;font-size:12px;letter-spacing:.07em;line-height:1.6;color:#e4ddc8d1;padding-left:17px;border-left:1px solid #f6d49758;order:-1}\n#evening{white-space:nowrap;gap:10px;letter-spacing:.045em;padding:0 16px;height:38px;border:1px solid #dfb86468;background:linear-gradient(128deg,#fdc16f12,#8055240a);color:#f4d7ab;flex-shrink:0;font-size:12px;border-radius:40px}\n#evening .nighticon{width:20px;height:20px;color:#ffda82}\n#evening b{font:600 15px/1.4 var(--head);letter-spacing:.11em;color:#ffdda1}\n#evening span{padding-left:10px;border-left:1px solid #ffe3b946;line-height:1.3}\n#evening small{opacity:.84;font-size:11px}\n#evening .play{width:14px;height:14px;fill:#ffcd7d;stroke:#ffcd7d}\n#evening:hover{border-color:#ffc470cd;background-color:#e4b85816}\n#leave{order:3;border:1px solid #efddb54d;background:#051f1538;border-radius:50%;width:36px;height:36px;color:#f2deba;flex:none}\n#leave:hover{background:#f0be7133}\n#routeList{display:grid;grid-template-columns:1fr 1.23fr;gap:19px clamp(18px,2.3vw,30px);width:100%;flex:none;margin:0;padding:0;min-width:0}\n#routeList section{min-width:0}\n#routeList h3{display:flex;align-items:center;gap:10px;letter-spacing:.154em;font:600 15px/1.34 var(--head);color:#f1d59b;margin:0 0 11px 1px;white-space:nowrap}\n#routeList h3 i{background:#d8b16b;width:6px;height:6px;transform:rotate(45deg);border-radius:1px;box-shadow:0 0 6px #ffc86d47;margin-left:1px}\n#routeList h3:after{height:1px;background:linear-gradient(to right,#fee2ac47,#fee2ac10);content:'';flex:1;margin-left:5px}\n#academyPlaces,#insidePlaces,#alltrails,#furtherPlaces{display:grid;grid-auto-rows:var(--row);gap:var(--g);grid-template-columns:repeat(2,minmax(0,1fr))}\n#academyPlaces{grid-template-columns:1fr;grid-auto-rows:calc(var(--row) * 1.08)}\n#insidePlaces{margin-top:var(--g);grid-auto-rows:calc(var(--row) * .92)}\n#connecting{grid-column:1/-1}#alltrails{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:var(--last)}\n.wayTile{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;overflow:hidden;min-height:0;min-width:0;border-radius:var(--round);letter-spacing:.06em;--radius:var(--round);color:#fff9df;background:#112335}\n.wayTile:before,.wayTile:after{content:\"\";position:absolute;inset:0;pointer-events:none;border-radius:inherit}\n.wayTile:before{background:linear-gradient(180deg,transparent 4%,#050d201a 24%,#070b1a47 52%,#020b18ee),linear-gradient(50deg,#11243283,transparent 59%);z-index:-1}\n.wayTile:after{box-shadow:inset 0 0 0 1px #ffe7b647;transition:box-shadow .22s}\n.wayTile .vista,.wayTile .vista img{display:block;position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none;z-index:-2}\n.wayTile .vista img{object-fit:cover;object-position:50% 51%;transition:transform .4s ease}\n.wayTile[data-stop=HALL] .vista img{object-position:50% 49%}\n.wayTile .placeLabel{display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin:0 15px 12px;line-height:1.28;text-shadow:0 2px 8px #08131b}\n.wayTile .placeLabel strong{font:600 clamp(16px,1.75vw,20px)/1.39 var(--head);letter-spacing:.116em;white-space:nowrap}\n.wayTile .placeLabel small{color:#f1dfbf;font-size:11.5px;font-weight:430;letter-spacing:.072em;line-height:1.52;white-space:nowrap}\n.wayTile em{display:flex;align-items:center;gap:5px;position:absolute;right:10px;top:9px;font:550 11px/1 var(--body);padding:6px 9px;border-radius:16px;color:#ffe8b2;background:#122130b3;box-shadow:inset 0 0 0 1px #edcb7e61;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}\n.wayTile em:empty{display:none}\n.wayTile.current:after{box-shadow:inset 0 0 0 2px #f7d893,inset 0 0 18px #f6be4c29}\n.wayTile.current em{background:#f7d893;color:#3e2e20}\n.wayTile.current em:before{content:'';width:4px;height:4px;background:currentColor;transform:rotate(45deg)}\n.wayTile:active{transform:scale(.986)}\n@media(hover:hover){.wayTile:hover .vista img{transform:scale(1.07)}.wayTile:hover:after{box-shadow:inset 0 0 0 2px #ffe6ba}}\n@media(max-width:834px){#rsubtitle{font-size:11px}#evening span{display:none}#scroll{padding:19px 21px 22px}.wayTile .placeLabel{margin:0 12px 10px}}\n@media(min-width:701px) and (max-height:670px){\n #scroll{--row:17vh;--last:15vh;--round:13px;padding:16px 25px 18px}#rtitle{font-size:23px}#mapHead{margin-bottom:12px}\n #routeList{row-gap:15px}#routeList h3{margin-bottom:8px;font-size:14px}#evening{height:34px}\n .wayTile .placeLabel{margin:0 12px 8px}.wayTile .placeLabel strong{font-size:17px}\n}\n@media(max-width:700px) and (orientation:portrait){\n #road{padding-inline:max(8px,max(env(safe-area-inset-left),var(--outer-left,0px))) max(8px,max(env(safe-area-inset-right),var(--outer-right,0px)))}\n #scroll{max-width:492px;padding:15px 14px 18px;--g:8px;--row:clamp(78px,10.9dvh,120px);--last:clamp(74px,9.9dvh,112px);--round:12px;border-radius:21px}\n #mapHead{gap:9px;margin-bottom:14px}#mapHead .crest{display:none}#rtitle{font-size:22px;margin-right:auto}\n #rsubtitle{display:none}#evening{gap:6px;padding-inline:10px;height:33px}#evening b{font-size:13px}\n #evening .nighticon{width:16px}#evening .play{width:11px}#evening small{display:none}#leave{width:32px;height:32px}\n #routeList{grid-template-columns:1fr;gap:14px}\n #routeList h3{font-size:14px;letter-spacing:.116em;gap:8px;margin:0 0 7px 2px}\n #academy{display:grid;grid-template-columns:.92fr 1fr;gap:0 var(--g);align-items:stretch}\n #academy h3{grid-column:1/-1}\n #insidePlaces{grid-template-columns:1fr;grid-auto-rows:calc(var(--row) * .806);margin:0}\n #academyPlaces{grid-auto-rows:1fr}\n #alltrails{grid-template-columns:repeat(2,minmax(0,1fr))}\n .wayTile .placeLabel{margin:0 10px 7px;gap:1px}\n .wayTile .placeLabel strong{font-size:16px;letter-spacing:.07em}\n .wayTile .placeLabel small{font-size:11px;letter-spacing:.02em}\n .wayTile em{right:6px;top:6px;font-size:10px;padding:4px 7px}\n .wayTile:before{background:linear-gradient(177deg,#07162908 12%,#0915244f 48%,#030b18e3)}\n .annex .placeLabel{flex-direction:row;align-items:baseline;gap:7px;white-space:nowrap}\n .annex .placeLabel small{font-size:10px}\n}\n@media(max-width:700px) and (max-height:710px) and (orientation:portrait){\n #scroll{--row:clamp(64px,10.8dvh,76px);--last:clamp(62px,10.2dvh,73px);--g:6px;padding-block:10px}\n #routeList{gap:10px}#mapHead{margin-bottom:8px}#routeList h3{margin-bottom:5px;line-height:1.12;font-size:13px}\n .wayTile .placeLabel{gap:0;margin-bottom:5px}.wayTile .placeLabel small{font-size:10px}.wayTile em{top:4px;right:4px}\n}\n@media(max-width:372px) and (orientation:portrait){\n #scroll{padding-inline:11px;--g:7px}\n .wayTile .placeLabel{margin-inline:9px}\n .wayTile .placeLabel strong{font-size:14px}\n #mapHead{gap:7px}#rtitle{font-size:19px}\n}\n@media(orientation:landscape) and (max-height:500px){\n #road{padding:max(6px,max(env(safe-area-inset-top),var(--outer-top,0px))) max(10px,max(env(safe-area-inset-right),var(--outer-right,0px))) max(6px,max(env(safe-area-inset-bottom),var(--outer-bottom,0px))) max(10px,max(env(safe-area-inset-left),var(--outer-left,0px)))}\n #scroll{padding:10px 17px 14px;--row:clamp(54px,20.6dvh,97px);--last:clamp(51px,18.9dvh,89px);--round:10px;--g:7px;max-width:913px;border-radius:17px}\n #mapHead{gap:12px;margin-bottom:7px}#mapHead .crest{width:31px}#rtitle{font-size:18px}\n #rsubtitle{font-size:11px;padding-left:11px;letter-spacing:.02em}\n #evening{height:29px;gap:6px;padding-inline:12px}#evening b{font-size:13px}\n #evening .nighticon{width:15px;height:15px}#evening .play{width:12px}#evening span{display:none}\n #leave{height:30px;width:30px}\n #routeList{gap:10px 16px;grid-template-columns:1fr 1.15fr}#routeList h3{font-size:12px;gap:7px;line-height:1.3;margin:0 0 6px 1px;letter-spacing:.1em}\n .wayTile .placeLabel{margin:0 10px 6px;gap:0}\n .wayTile .placeLabel strong{font-size:14px;letter-spacing:.04em}\n .wayTile .placeLabel small{font-size:10px;line-height:1.3;letter-spacing:.01em}\n .wayTile em{right:5px;top:5px;font-size:10px;padding:4px 6px}\n .wayTile:before{background:linear-gradient(178deg,#07162904 6%,#09152457 42%,#030b18ec)}\n}\n@media(orientation:landscape) and (max-height:369px){\n #scroll{padding:7px 12px 9px;--row:19.5dvh;--last:18dvh;--g:6px}\n #mapHead{margin-bottom:5px}#routeList{row-gap:8px}#routeList h3{margin-bottom:5px}\n #rsubtitle{letter-spacing:0}#evening small{display:none}\n .wayTile .placeLabel{margin:0 7px 5px}\n .wayTile .placeLabel strong{font-size:13px}\n #mapHead .crest{display:none}\n}\n@media(orientation:landscape) and (max-width:658px){#rsubtitle{display:none}#rtitle{margin-right:auto}}\n\n</style><button id=\"trail\" title=\"平视漫步 · V\" aria-label=\"平视漫步\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M5 20h14\"/></svg><span>漫步</span></button>\n<button id=\"map\" title=\"马车地图 · G\" aria-label=\"马车地图\" aria-haspopup=\"dialog\" hidden>\n <svg viewBox=\"0 0 24 24\"><path d=\"m2.8 5.9 6.2-3 6 2.5 6.2-2.6v15.4l-6.2 3-6-2.6-6.2 2.6zM9 3v15.6m6-13.3v15.8\"/></svg>\n <span>地图</span>\n</button>\n<div id=\"hover\" hidden>马车地图</div>\n<div id=\"road\" hidden>\n <section id=\"scroll\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"rtitle\">\n  <div id=\"mapHead\">\n  <button id=\"leave\" aria-label=\"收起地图\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></svg></button>\n  <div class=\"crest\"><i></i><svg viewBox=\"0 0 60 33\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\">\n  <circle cx=\"11\" cy=\"25\" r=\"5.5\"/><circle cx=\"28\" cy=\"25\" r=\"4\"/><path d=\"M16 25h8M5 20h30l9-5M7 19V9q1-6 10-6t11 6v10m-20-7h19m-10-8v14M38 18q-4-7 5-7h5l4-8h2l4 6-3 2-2-2-1 8-4 2-2 7m-8-10-3 9m8-8-2 9m10-10 3 8M40 11q-7-3-8 4\"/></g></svg><i></i></div>\n  <h2 id=\"rtitle\">旅行地图</h2>\n  <p class=\"sub\" id=\"rsubtitle\"></p>\n  </div>\n  <div id=\"routeList\">\n   <section id=\"academy\" aria-label=\"训练场及场内设施\">\n    <h3><i></i>训练场</h3>\n    <div id=\"academyPlaces\"></div>\n    <div id=\"insidePlaces\" aria-label=\"训练场内\"></div>\n   </section>\n   <section id=\"country\"><h3><i></i>城镇与湖畔</h3><div id=\"furtherPlaces\"></div></section>\n   <section id=\"connecting\"><h3><i></i>沿途风景</h3><div id=\"alltrails\"></div></section>\n  </div>\n  <button type=\"button\" id=\"evening\" aria-label=\"星灯夜游\" title=\"从村里的黄昏，走到酒馆的雨夜与木莲湖的星光\">\n   <svg viewBox=\"0 0 32 32\" class=\"nighticon\"><path d=\"M18.8 4A12.2 12.2 0 1 0 28 19.4 11.2 11.2 0 0 1 18.8 4Z\"/><path d=\"m23.9 5 1.2 4.1 4 1.1-4 1.1-1.2 4-1-4-4-1.1 4-1.1Z\"/></svg>\n   <b>星灯夜游</b><span>村落 · 酒馆 · 湖畔</span><small>约 90 秒</small><svg viewBox=\"0 0 24 24\" class=\"play\"><path d=\"M6 4v16l13-8z\"/></svg>\n  </button>\n </section>\n</div>\n<div id=\"pass\" hidden aria-live=\"polite\"><span></span></div>\n","assets/672009ce111a7b13ab5.mp3")}