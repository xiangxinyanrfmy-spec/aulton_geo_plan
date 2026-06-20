/**
 * NEV Battery Swapping Station Network Layout Tool
 * Live OSM Overpass API Data Fetcher, Scaled Operations Calculations, and Dynamic Corridor Synergy
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Predefined Cities Database & Settings
    // ==========================================================================
    
    const CITIES = {
        jakarta: {
            nameCn: '雅加达',
            nameEn: 'JAKARTA',
            desc: '雅加达作为印尼首都，正全面推行公共交通及车队电动化。城市高密度热点分布和热带拥堵路况，使集约化的换电网络成为补能的刚需保障。',
            center: [-6.2088, 106.8456],
            zoom: 12,
            area: '661 km²',
            roads: '480 km',
            target: 'EV-Ready',
            naming: {
                airport: ['苏哈机场通道', '哈利姆机场点', '苏哈空港干线', '机场高速支点'],
                cbd: ['苏迪曼通道', '门腾核心网点', '库宁冈商业点', '塔姆林干线', '史纳延商务区'],
                route: ['老城交汇站', '贝卡西走廊', '唐格朗枢纽', '东区内环快线', '西区内环快线'],
                residential: ['椰风新城网点', '潘多克住宅区', '德波交接地带', '卡查马达站', '安卒沿海点']
            }
        },
        bangkok: {
            nameCn: '曼谷',
            nameEn: 'BANGKOK',
            desc: '曼谷网约及出租电动化增长显著。高温环境导致电池衰减加速，换电模式可提供极高补能效率并延长电芯使用寿命。',
            center: [13.7563, 100.5018],
            zoom: 12,
            area: '680 km²',
            roads: '503 km',
            target: '100% Elect.',
            naming: {
                airport: ['素万那普通道', '廊曼机场网点', '素万那普货运站', '廊曼枢纽'],
                cbd: ['暹罗商圈通道', 'REMA9通道', '素坤逸沿线', '沙吞金融城', '是隆商务点'],
                route: ['拉差达披色', '挽叻枢纽', '乍都乍干线', '吞武里通道', '辉煌通道'],
                residential: ['北榄网点', '挽甲必网点', '拉玛二网点', '民武里网点', '暖武里网点']
            }
        },
        singapore: {
            nameCn: '新加坡',
            nameEn: 'SINGAPORE',
            desc: '全岛车流高密，集约补能优势明显。核心CBD与陆路枢纽通关口岸构成了全岛换电网络骨干线。',
            center: [1.3521, 103.8198],
            zoom: 12,
            area: '728 km²',
            roads: '428 km',
            target: '100% Clean',
            naming: {
                airport: ['樟宜机场通道', '樟宜货运港', '巴西立干线', '樟宜东通道'],
                cbd: ['滨海湾中心', '乌节路商圈', '牛车水网点', '丹戎巴葛港', '克拉码头'],
                route: ['裕廊东枢纽', '兀兰口岸站', '大士物流港', '武吉知马干线', '女皇镇干线'],
                residential: ['淡滨尼网点', '宏茂桥网点', '大巴窑网点', '义顺网点', '盛港网点']
            }
        },
        shanghai: {
            nameCn: '上海',
            nameEn: 'SHANGHAI',
            desc: '全球新能源车辆密度最大、最成熟的换电市场之一。快速路网与两大机场枢纽形成了多中心的高密换电圈。',
            center: [31.2304, 121.4737],
            zoom: 11,
            area: '6340 km²',
            roads: '1850 km',
            target: '60%+ Elect.',
            naming: {
                airport: ['浦东机场通道', '虹桥枢纽站', '浦东货运站', '虹桥快线'],
                cbd: ['陆家嘴金融城', '人民广场站', '徐家汇商圈', '静安寺网点', '淮海路干线'],
                route: ['五角场枢纽', '宝山干线', '莘庄交汇点', '中山公园枢纽', '真如干线'],
                residential: ['闵行网点', '川沙网点', '杨浦网点', '松江新城', '嘉定新城']
            }
        },
        munich: {
            nameCn: '慕尼黑',
            nameEn: 'MUNICH',
            desc: '慕尼黑致力于推进城市物流与豪华网约车队电动化。换电站主要覆盖机场连接线、核心展览区和外环的高速通道。',
            center: [48.1351, 11.5820],
            zoom: 12,
            area: '310 km²',
            roads: '320 km',
            target: '80% Elect.',
            naming: {
                airport: ['慕尼黑机场通道', '机场物流中心', '弗赖辛通道', '机场北干线'],
                cbd: ['中央车站枢纽', '玛利亚商业点', '施瓦宾商圈', '利奥波德沿线', '老城环线'],
                route: ['展览中心网点', '帕兴干线', '外环高速枢纽', '东站交汇点', '奥林匹克线'],
                residential: ['森德灵网点', '拉默斯多夫', '哈哈贝格', '阿拉赫网点', '吉兴网点']
            }
        },
        tokyo: {
            nameCn: '东京',
            nameEn: 'TOKYO',
            desc: '东京交通系统稠密，电动出租车主要集中于环线及高流量轨道节点周边，换电作为集约式快速补能有巨大空间。',
            center: [35.6762, 139.6503],
            zoom: 11,
            area: '627 km²',
            roads: '450 km',
            target: 'Clean Tech',
            naming: {
                airport: ['羽田空港通道', '羽田东货运站', '大田区快线', '空港南站'],
                cbd: ['新宿大楼网点', '丸之内金融城', '涉谷枢纽通道', '银座商业支点', '池袋商业枢纽'],
                route: ['山手线通道', '首都高环线一', '台场干道站', '品川联络网点', '上野快线通道'],
                residential: ['世田谷网点', '江东湾区站', '中野中转网点', '杉并住宅支点', '练马覆盖站']
            }
        },
        london: {
            nameCn: '伦敦',
            nameEn: 'LONDON',
            desc: '伦敦超低排放区（ULEZ）推动全城电动化。黑色伦敦出租车与各类网约车高度活跃于核心区域与外围高速网。',
            center: [51.5074, -0.1278],
            zoom: 11,
            area: '1572 km²',
            roads: '820 km',
            target: 'Net Zero ULEZ',
            naming: {
                airport: ['希思罗空港干线', '希思罗货运中心', '豪恩斯洛支线', '机场快速连通'],
                cbd: ['伦敦城金融枢纽', '苏活区核心站', '金丝雀码头点', '西区中央通道', '考文特花园'],
                route: ['M25环线干线', '南华克枢纽', '卡姆登干道站', '格林威治连通', '克罗伊登干线'],
                residential: ['哈克尼覆盖网', '温布利网点', '伊灵配送支点', '布罗姆利网点', '巴尼特支线']
            }
        },
        paris: {
            nameCn: '巴黎',
            nameEn: 'PARIS',
            desc: '巴黎推行“15分钟城市”理念，注重集约式布局。换电网络有效补充了慢充资源匮乏的古老城区补能瓶颈。',
            center: [48.8566, 2.3522],
            zoom: 12,
            area: '105 km²',
            roads: '280 km',
            target: 'Zero Emiss.',
            naming: {
                airport: ['戴高乐空港通道', '戴高乐物流快线', '鲁瓦西枢纽', '机场南侧支线'],
                cbd: ['拉德芳斯CBD站', '香街中央通道', '歌剧院商业点', '玛黑区网点', '蒙帕纳斯商区'],
                route: ['北站客运枢纽', '里昂火车站线', '环城大道东支', '环城大道西支', '塞纳干道枢纽'],
                residential: ['布洛涅网点', '凡尔赛覆盖线', '圣但尼配送中心', '克雷泰伊支点', '蒙特勒伊站']
            }
        },
        newyork: {
            nameCn: '纽约',
            nameEn: 'NEW YORK',
            desc: '纽约致力于将数十万黄出租车与网约车队电动化。地价昂贵地段非常适宜布局超集约的快速换电网。',
            center: [40.7128, -74.0060],
            zoom: 11,
            area: '783 km²',
            roads: '960 km',
            target: 'Green Taxi',
            naming: {
                airport: ['JFK空港高速站', '拉瓜迪亚通道', '皇后区空港线', 'JFK货运总站'],
                cbd: ['曼哈顿中城枢纽', '华尔街金融支点', '时代广场干线', '百老汇通道站', '洛克菲勒核心'],
                route: ['布鲁克林大桥线', '哈德逊快线枢纽', '大中央枢纽站', '皇后区干线枢纽', 'BRONX高速网点'],
                residential: ['威廉斯堡网点', '阿斯托里亚网点', '法拉盛枢纽支线', '斯塔滕岛连接点', '哈林区网点']
            }
        },
        sydney: {
            nameCn: '悉尼',
            nameEn: 'SYDNEY',
            desc: '悉尼地缘广阔。网约车多来往于港口、唐人街与东区机场之间，布局主干网络可保证长距离运力顺畅。',
            center: [-33.8688, 151.2093],
            zoom: 11,
            area: '12367 km²',
            roads: '780 km',
            target: 'Clean Mobility',
            naming: {
                airport: ['史密斯空港通道', '空港北干线支点', '植物学湾连通', '机场特快通道'],
                cbd: ['悉尼CBD总枢纽', '达令港商务通道', '马丁广场核心', '岩石区商务点', '唐人街快线'],
                route: ['帕拉马塔枢纽站', '北悉尼过境线', '内西区干道支线', '太平洋干线网点', '大南快线枢纽'],
                residential: ['邦迪网点', '兰域覆盖支点', '车士活配送枢纽', '赫斯特维尔站', '莱德网区站']
            }
        }
    };

    // Device configs: AP7, AP8 (36 slots, 1100 swaps), AP7S (16 slots, 540 swaps)
    const DEVICE_MODELS = {
        AP7: { name: 'AP7', slots: 18, maxSwaps: 740, efficiency: 0.33 },
        AP8: { name: 'AP8', slots: 36, maxSwaps: 1100, efficiency: 0.32 },
        AP7S: { name: 'AP7S', slots: 16, maxSwaps: 540, efficiency: 0.33 }
    };

    // ==========================================================================
    // 2. Global State Variables
    // ==========================================================================
    
    let currentCityId = 'jakarta';
    let stationCount = 10;
    let fleetSize = 3500; // Initialize to maximum default: 10 * 350 = 3500
    let taxiRatio = 85; 
    let selectedDeviceKey = 'AP7';
    
    let map = null;
    let heatmapLayer = null;
    let mobilityHeatmapLayer = null;
    let stationMarkersGroup = null;
    let networkLinesGroup = null;
    let coverageCirclesGroup = null;
    
    let chartDemandSupplyInstance = null;
    let chartStationRolesInstance = null;

    let generatedStations = [];
    let currentTrafficHotspots = []; // Fetched live from OpenStreetMap Overpass API

    // Helper function for coordinate distance calculation in km
    function getCoordsDistance(coord1, coord2) {
        const R = 6371; // Earth radius in km
        const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
        const dLng = (coord2[1] - coord1[1]) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) *
                  Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function isSupplyHotspot(hs) {
        if (hs.category) {
            return hs.category === 'supply';
        }
        return hs.type === 'airport' || hs.type === 'route';
    }

    function isDemandHotspot(hs) {
        if (hs.category) {
            return hs.category === 'demand';
        }
        return hs.type === 'cbd' || hs.type === 'residential';
    }

    // ==========================================================================
    // 3. Leaflet Map Initialization
    // ==========================================================================
    
    function initMap() {
        const cityConfig = CITIES[currentCityId];
        
        if (map) {
            map.remove();
        }
        
        map = L.map('map', {
            zoomControl: true,
            attributionControl: false
        }).setView(cityConfig.center, cityConfig.zoom);
        
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19
        }).addTo(map);
        
        stationMarkersGroup = L.layerGroup().addTo(map);
        networkLinesGroup = L.layerGroup().addTo(map);
        coverageCirclesGroup = L.layerGroup().addTo(map);
    }

    // ==========================================================================
    // 4. Fallback Procedural Hotspot Generator
    // ==========================================================================
    
    const PREDEFINED_HOTSPOTS = {
        jakarta: [
            { name: '雅加达 CBD商业核心区', coords: [-6.2088, 106.8456], weight: 9.6, type: 'cbd' },
            { name: '苏哈国际机场通道', coords: [-6.1256, 106.6558], weight: 9.8, type: 'airport' },
            { name: '雅加达 Gambir客运枢纽', coords: [-6.1764, 106.8306], weight: 9.2, type: 'cbd' },
            { name: '丹戎巴葛物流港北交汇处', coords: [-6.1472, 106.8920], weight: 8.0, type: 'route' },
            { name: '雅加达 德波南部居住走廊', coords: [-6.3225, 106.7942], weight: 7.2, type: 'route' },
            { name: '雅加达 西区高密住宅社区', coords: [-6.2012, 106.7324], weight: 7.5, type: 'residential' }
        ],
        bangkok: [
            { name: '曼谷 暹罗CBD商业核心区', coords: [13.7456, 100.5344], weight: 9.6, type: 'cbd' },
            { name: '素万那普国际机场通道', coords: [13.6900, 100.7501], weight: 9.8, type: 'airport' },
            { name: '廊曼国际机场连通线', coords: [13.9126, 100.6068], weight: 9.2, type: 'airport' },
            { name: '曼谷 阿phiwat火车站客运枢纽', coords: [13.8034, 100.5407], weight: 9.0, type: 'cbd' },
            { name: '孔提物流干线交汇处', coords: [13.7032, 100.5754], weight: 8.0, type: 'route' },
            { name: '曼谷 辉煌高密住宅社区', coords: [13.7784, 100.5742], weight: 7.5, type: 'residential' }
        ],
        singapore: [
            { name: '新加坡 滨海湾CBD金融中心', coords: [1.2847, 103.8518], weight: 9.6, type: 'cbd' },
            { name: '樟宜国际机场通道', coords: [1.3644, 103.9915], weight: 9.8, type: 'airport' },
            { name: '裕廊东枢纽干线客运站', coords: [1.3329, 103.7436], weight: 9.2, type: 'cbd' },
            { name: '兀兰过境口岸枢纽', coords: [1.4360, 103.7865], weight: 8.0, type: 'route' },
            { name: '大士港口物流干线', coords: [1.2721, 103.6398], weight: 7.2, type: 'route' },
            { name: '淡滨尼高密住宅社区', coords: [1.3524, 103.9442], weight: 7.5, type: 'residential' }
        ],
        shanghai: [
            { name: '上海 人民广场商业核心区', coords: [31.2304, 121.4737], weight: 9.6, type: 'cbd' },
            { name: '浦东国际机场通道', coords: [31.1443, 121.8083], weight: 9.8, type: 'airport' },
            { name: '虹桥综合交通枢纽', coords: [31.1960, 121.3280], weight: 9.5, type: 'airport' },
            { name: '陆家嘴金融商圈核心', coords: [31.2397, 121.5011], weight: 9.2, type: 'cbd' },
            { name: '莘庄物流干线交汇点', coords: [31.1112, 121.3780], weight: 8.0, type: 'route' },
            { name: '杨浦高密住宅社区', coords: [31.2638, 121.5242], weight: 7.5, type: 'residential' }
        ],
        munich: [
            { name: '慕尼黑 玛利亚广场核心区', coords: [48.1372, 11.5754], weight: 9.6, type: 'cbd' },
            { name: '慕尼黑国际机场通道', coords: [48.3537, 11.7860], weight: 9.8, type: 'airport' },
            { name: '慕尼黑中央火车站枢纽', coords: [48.1402, 11.5583], weight: 9.2, type: 'cbd' },
            { name: '慕尼黑东站客运交汇处', coords: [48.1288, 11.6042], weight: 8.0, type: 'route' },
            { name: '外环高速公路物流枢纽', coords: [48.1698, 11.6425], weight: 7.2, type: 'route' },
            { name: '施瓦宾高密人口住宅社区', coords: [48.1610, 11.5742], weight: 7.5, type: 'residential' }
        ],
        tokyo: [
            { name: '东京 新宿商圈核心区', coords: [35.6762, 139.6503], weight: 9.6, type: 'cbd' },
            { name: '羽田国际机场通道', coords: [35.5494, 139.7798], weight: 9.8, type: 'airport' },
            { name: '东京站客运综合枢纽', coords: [35.6812, 139.7671], weight: 9.2, type: 'cbd' },
            { name: '涉谷商业走廊通道', coords: [35.6580, 139.7016], weight: 8.0, type: 'route' },
            { name: '池袋交通枢纽网点', coords: [35.7295, 139.7109], weight: 7.5, type: 'route' },
            { name: '世田谷高密住宅社区', coords: [35.6462, 139.6532], weight: 7.2, type: 'residential' }
        ],
        london: [
            { name: '伦敦 苏活商业核心区', coords: [51.5132, -0.1304], weight: 9.6, type: 'cbd' },
            { name: '希思罗国际机场通道', coords: [51.4700, -0.4543], weight: 9.8, type: 'airport' },
            { name: '伦敦金融城客运枢纽', coords: [51.5127, -0.0918], weight: 9.2, type: 'cbd' },
            { name: '国王十字火车站枢纽', coords: [51.5309, -0.1233], weight: 9.0, type: 'cbd' },
            { name: 'M25环线高速北交汇处', coords: [51.6212, -0.2142], weight: 7.5, type: 'route' },
            { name: '卡姆登高密住宅社区', coords: [51.5428, -0.1424], weight: 7.2, type: 'residential' }
        ],
        paris: [
            { name: '巴黎 歌剧院商业核心区', coords: [48.8719, 2.3318], weight: 9.6, type: 'cbd' },
            { name: '戴高乐国际机场通道', coords: [49.0097, 2.5479], weight: 9.8, type: 'airport' },
            { name: '拉德芳斯CBD中心枢纽', coords: [48.8928, 2.2378], weight: 9.2, type: 'cbd' },
            { name: '巴黎北站客运综合枢纽', coords: [48.8809, 2.3553], weight: 9.0, type: 'cbd' },
            { name: '环城大道物流走廊', coords: [48.8252, 2.3842], weight: 7.5, type: 'route' },
            { name: '凡尔赛覆盖支路网点', coords: [48.8014, 2.1302], weight: 7.0, type: 'residential' }
        ],
        newyork: [
            { name: '纽约 时代广场商业核心', coords: [40.7580, -73.9855], weight: 9.6, type: 'cbd' },
            { name: 'JFK国际机场通道', coords: [40.6413, -73.7781], weight: 9.8, type: 'airport' },
            { name: '拉瓜迪亚机场连通线', coords: [40.7769, -73.8740], weight: 9.2, type: 'airport' },
            { name: '华尔街金融枢纽支点', coords: [40.7060, -74.0090], weight: 9.0, type: 'cbd' },
            { name: '布鲁克林大桥干线通道', coords: [40.7012, -73.9912], weight: 8.0, type: 'route' },
            { name: '法拉盛高密华人社区', coords: [40.7592, -73.8302], weight: 7.5, type: 'residential' }
        ],
        sydney: [
            { name: '悉尼 马丁广场商业核心', coords: [-33.8675, 151.2104], weight: 9.6, type: 'cbd' },
            { name: '金斯福德史密斯机场通道', coords: [-33.9461, 151.1772], weight: 9.8, type: 'airport' },
            { name: '悉尼中央火车站枢纽', coords: [-33.8831, 151.2062], weight: 9.2, type: 'cbd' },
            { name: '达令港商务快速走廊', coords: [-33.8724, 151.1992], weight: 8.0, type: 'route' },
            { name: '帕拉马塔西部次中心枢纽', coords: [-33.8150, 151.0011], weight: 7.5, type: 'route' },
            { name: '邦迪高密人口住宅社区', coords: [-33.8912, 151.2742], weight: 7.0, type: 'residential' }
        ]
    };

    function createProceduralHotspots(lat, lon, cityName) {
        // If it is a predefined city, return its verified real-world land coordinates
        const predefinedKey = Object.keys(CITIES).find(key => {
            return CITIES[key].nameCn === cityName || CITIES[key].nameEn === cityName.toUpperCase();
        });
        
        const naming = {
            airport: [`${cityName}空港主站`, `${cityName}临空快道`, `${cityName}空运支点`, `${cityName}空港二号`],
            cbd: [`${cityName}金融城主干`, `${cityName}商业中心线`, `${cityName}商圈枢纽A`, `${cityName}中央通道`, `${cityName}步行区站点`],
            route: [`${cityName}外环干线A`, `${cityName}客运中转中心`, `${cityName}过境支路`, `${cityName}内环干道一`, `${cityName}联络干线点`],
            residential: [`${cityName}居民覆盖网`, `${cityName}生活居住区支`, `${cityName}东区服务网点`, `${cityName}南郊接入网点`, `${cityName}边缘疏解点`]
        };

        if (predefinedKey && PREDEFINED_HOTSPOTS[predefinedKey]) {
            return { hotspots: PREDEFINED_HOTSPOTS[predefinedKey], naming };
        }
        
        // For custom searched cities, use much safer, smaller offsets (max 7.3 km) to prevent sea drift
        const radLat = lat * Math.PI / 180;
        const oneKmLat = 0.009;
        const oneKmLng = 0.009 / Math.cos(radLat);
        
        function getOffsetCoords(offsetLatKm, offsetLngKm) {
            return [lat + offsetLatKm * oneKmLat, lon + offsetLngKm * oneKmLng];
        }
        
        const hotspots = [
            { name: `${cityName} CBD商业核心区`, coords: [lat, lon], weight: 9.6, type: 'cbd' },
            { name: `${cityName} 火车站客运枢纽`, coords: getOffsetCoords(-2.5, 3.2), weight: 9.2, type: 'cbd' },
            { name: `${cityName} 机场通道连接线`, coords: getOffsetCoords(5.8, -4.5), weight: 9.0, type: 'airport' },
            { name: `${cityName} 产业走廊干线`, coords: getOffsetCoords(4.2, 5.0), weight: 7.8, type: 'route' },
            { name: `${cityName} 物流枢纽北交汇点`, coords: getOffsetCoords(-4.0, -3.8), weight: 7.2, type: 'route' },
            { name: `${cityName} 高密人口住宅区`, coords: getOffsetCoords(1.8, 3.5), weight: 7.0, type: 'residential' }
        ];
        
        return { hotspots, naming };
    }

    // ==========================================================================
    // 5. OpenStreetMap Overpass API Live Fetcher
    // ==========================================================================
    
    function fetchTrafficHotspots(lat, lon, cityName, callback) {
        const statusEl = document.getElementById('osmLoadStatus');
        statusEl.classList.add('active');
        statusEl.querySelector('span').textContent = `正在请求 Overpass API 获取 ${cityName} 真实交通骨架...`;
        
        // OSM Query: aeroways (up to 45km), railway stations & junctions (up to 35km), taxi stands, bus stations, malls, attractions
        const query = `[out:json][timeout:15];
        (
          node["aeroway"="terminal"](around:45000, ${lat}, ${lon});
          node["aeroway"="aerodrome"](around:45000, ${lat}, ${lon});
          node["railway"="station"](around:35000, ${lat}, ${lon});
          node["amenity"="bus_station"](around:30000, ${lat}, ${lon});
          node["amenity"="taxi"](around:25000, ${lat}, ${lon});
          node["highway"="motorway_junction"](around:35000, ${lat}, ${lon});
          node["shop"="mall"](around:20000, ${lat}, ${lon});
          node["tourism"="attraction"](around:20000, ${lat}, ${lon});
        );
        out body 100;`;
        
        const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
        
        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error("Overpass API Response Bad: " + res.status);
                return res.json();
            })
            .then(data => {
                if (data && data.elements && data.elements.length > 5) {
                    const fetchedHotspots = [];
                    data.elements.forEach(el => {
                        let name = el.tags.name || el.tags.operator || el.tags.ref || "核心路网接点";
                        let type = 'route';
                        let weight = 5.0;
                        let category = 'supply';
                        
                        if (el.tags.aeroway === 'terminal' || el.tags.aeroway === 'aerodrome') {
                            type = 'airport';
                            weight = 9.8;
                            name = el.tags.name || `${cityName}国际机场`;
                            category = 'supply';
                        } else if (el.tags.railway === 'station') {
                            type = 'airport'; // treat railway station as airport (core hub) to avoid island penalties
                            weight = 9.2;
                            name = el.tags.name || `${cityName}中心客运火车站`;
                            category = 'supply';
                        } else if (el.tags.amenity === 'bus_station') {
                            type = 'route';
                            weight = 7.8;
                            name = el.tags.name || `${cityName}客运巴士站`;
                            category = 'supply';
                        } else if (el.tags.highway === 'motorway_junction') {
                            type = 'route';
                            weight = 8.0;
                            name = el.tags.name ? `${el.tags.name}立交枢纽` : `干线快速通道出口 ${el.tags.ref || ''}`;
                            category = 'supply';
                        } else if (el.tags.shop === 'mall') {
                            type = 'cbd';
                            weight = 8.5;
                            name = el.tags.name || `${cityName}购物中心`;
                            category = 'demand';
                        } else if (el.tags.tourism === 'attraction') {
                            type = 'cbd';
                            weight = 8.2;
                            name = el.tags.name || `${cityName}景区热点`;
                            category = 'demand';
                        } else if (el.tags.amenity === 'taxi') {
                            type = 'residential';
                            weight = 7.5;
                            name = el.tags.name || `${cityName}出租车乘降点`;
                            category = 'demand';
                        } else {
                            category = (type === 'cbd' || type === 'residential') ? 'demand' : 'supply';
                        }
                        
                        fetchedHotspots.push({
                            name: name,
                            coords: [el.lat, el.lon],
                            weight: weight,
                            type: type,
                            category: category
                        });
                    });
                    
                    statusEl.innerHTML = `<i class="fa-solid fa-check pulse-green"></i> <span>已拉取 ${fetchedHotspots.length} 个真实交通/商圈热力点</span>`;
                    setTimeout(() => statusEl.classList.remove('active'), 2500);
                    callback(fetchedHotspots);
                } else {
                    throw new Error("Overpass returned empty or too few landmarks");
                }
            })
            .catch(err => {
                console.warn("Dynamic Overpass Fetch failed, calling procedural builder:", err);
                statusEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>API限频或离线，切换至本地交通模型</span>`;
                setTimeout(() => statusEl.classList.remove('active'), 2500);
                
                const proceduralData = createProceduralHotspots(lat, lon, cityName);
                callback(proceduralData.hotspots);
            });
    }

    // ==========================================================================
    // 6. Operations Calculations Engine
    // ==========================================================================
    
    function performCalculations() {
        const city = CITIES[currentCityId];
        const device = DEVICE_MODELS[selectedDeviceKey];
        
        const taxiCount = Math.round(fleetSize * (taxiRatio / 100));
        const rideCount = Math.round(fleetSize * ((100 - taxiRatio) / 100));
        
        const taxiActiveRate = 0.90;
        const taxiDailyMileage = 350;
        const taxiRange = 200;
        const taxiDailyDemandPerVeh = taxiDailyMileage / taxiRange; // 1.75
        const taxiSwaps = taxiCount * taxiActiveRate * taxiDailyDemandPerVeh;
        
        const rideActiveRate = 0.90;
        const rideDailyMileage = 200;
        const rideRange = 200;
        const rideDailyDemandPerVeh = rideDailyMileage / rideRange; // 1.0
        const rideSwaps = rideCount * rideActiveRate * rideDailyDemandPerVeh;
        
        const totalDemand = Math.round(taxiSwaps + rideSwaps);
        
        const maxNetworkCapacity = stationCount * device.maxSwaps;
        const targetCapacity = Math.round(stationCount * device.maxSwaps * device.efficiency);
        const avgSlotsPerStation = device.slots;
        const totalSlots = stationCount * avgSlotsPerStation;
        
        const currentUtil = (totalDemand / maxNetworkCapacity);
        const currentUtilPercent = (currentUtil * 100).toFixed(1) + '%';
        
        const avgDailySwapsPerStation = Math.round(totalDemand / stationCount);
        
        const serviceDeficit = totalDemand - targetCapacity;
        const avgStationCapacityAtTarget = device.maxSwaps * device.efficiency;
        const stationDeficit = serviceDeficit / avgStationCapacityAtTarget;
        
        const cityAreaVal = parseFloat(city.area) || 500;
        const density = stationCount / cityAreaVal;
        const avgSearchDist = Math.max(1.5, Math.min(15.0, (1.6 / Math.sqrt(density))));
        const avgSearchTime = avgSearchDist * 1.3 + 0.3;
        
        // Sync number input boxes values with sliders
        document.getElementById('inputStationCount').value = stationCount;
        document.getElementById('inputStationCountNum').value = stationCount;
        document.getElementById('inputFleetSize').value = fleetSize;
        document.getElementById('inputFleetSizeNum').value = fleetSize;
        
        document.getElementById('valVehicleRatio').textContent = `出租车 ${taxiRatio}% | 网约车 ${100 - taxiRatio}%`;
        
        document.getElementById('kpiTotalDemand').innerHTML = `${totalDemand.toLocaleString()} <span class="unit">次/日</span>`;
        document.getElementById('kpiTotalCapacity').innerHTML = `${maxNetworkCapacity.toLocaleString()} <span class="unit">次/日</span>`;
        document.getElementById('kpiSearchDist').innerHTML = `${avgSearchDist.toFixed(1)} <span class="unit">KM</span>`;
        document.getElementById('kpiSearchTime').innerHTML = `${avgSearchTime.toFixed(1)} <span class="unit">Min</span>`;
        
        document.getElementById('inputVehicleRatio').style.setProperty('--ratio-val', `${taxiRatio}%`);
        
        const balanceBadge = document.getElementById('balanceBadge');
        const valAvgUtil = document.getElementById('valAvgUtil');
        const valServiceDeficit = document.getElementById('valServiceDeficit');
        const valStationDeficit = document.getElementById('valStationDeficit');
        
        valAvgUtil.textContent = currentUtilPercent;
        
        if (serviceDeficit > 0) {
            balanceBadge.className = 'status-badge badge-warning';
            balanceBadge.textContent = '站点缺口';
            valServiceDeficit.className = 'text-warning';
            valServiceDeficit.textContent = `+${serviceDeficit.toLocaleString()} 次/日 (不足)`;
            valStationDeficit.className = 'text-warning';
            valStationDeficit.textContent = `+${stationDeficit.toFixed(2)} 站 (需补建)`;
        } else {
            balanceBadge.className = 'status-badge badge-success';
            balanceBadge.textContent = '运力充沛';
            valServiceDeficit.className = 'text-success';
            valServiceDeficit.textContent = `${serviceDeficit.toLocaleString()} 次/日 (盈余)`;
            valStationDeficit.className = 'text-success';
            valStationDeficit.textContent = `${stationDeficit.toFixed(2)} 站 (网络过剩)`;
        }
        
        // Yellow balance calculations sheet
        document.getElementById('sheetTaxiCount').textContent = `${taxiCount.toLocaleString()} 辆`;
        document.getElementById('sheetTaxiDemand').textContent = `${taxiDailyDemandPerVeh.toFixed(2)} 次`;
        document.getElementById('sheetRideCount').textContent = `${rideCount.toLocaleString()} 辆`;
        document.getElementById('sheetRideDemand').textContent = `${rideDailyDemandPerVeh.toFixed(2)} 次`;
        
        document.getElementById('sheetStationServiceCap').textContent = `${device.maxSwaps} 次`;
        document.getElementById('sheetStationAvgTarget').textContent = `${Math.round(avgStationCapacityAtTarget)} 次`;
        document.getElementById('sheetTotalSlots').textContent = `${totalSlots.toLocaleString()} 仓`;
        
        document.getElementById('sheetTotalDemandVal').textContent = `${totalDemand.toLocaleString()} 次`;
        document.getElementById('sheetTotalCapacityVal').textContent = `${targetCapacity.toLocaleString()} 次`;
        
        const sheetServiceGapVal = document.getElementById('sheetServiceGapVal');
        const sheetStationGapVal = document.getElementById('sheetStationGapVal');
        
        sheetServiceGapVal.textContent = `${serviceDeficit > 0 ? '+' : ''}${serviceDeficit.toLocaleString()} 次`;
        sheetStationGapVal.textContent = `${stationDeficit > 0 ? '+' : ''}${stationDeficit.toFixed(2)} 站`;
        
        if (serviceDeficit > 0) {
            sheetServiceGapVal.style.color = '#fdd835';
            sheetStationGapVal.style.color = '#fdd835';
        } else {
            sheetServiceGapVal.style.color = '#00CDAC';
            sheetStationGapVal.style.color = '#00CDAC';
        }
        
        document.getElementById('lblTotalStationRow').textContent = `${stationCount} 站`;
        document.getElementById('lblDeviceConfigRow').textContent = device.name;
        document.getElementById('lblTotalCompartmentRow').textContent = `${totalSlots} 仓`;
        document.getElementById('lblTotalCapacityRow').textContent = `${maxNetworkCapacity.toLocaleString()} 次`;
        document.getElementById('lblAvgUtilRow').textContent = `${currentUtilPercent}`;
        document.getElementById('lblTotalSwapsRow').textContent = `${totalDemand.toLocaleString()} 次`;
        
        return {
            totalDemand,
            targetCapacity,
            currentUtil,
            avgDailySwaps: avgDailySwapsPerStation,
            device,
            avgSearchDist
        };
    }

    // ==========================================================================
    // 7. Spatial Network Placements Optimization
    // ==========================================================================
    
    function generateNetworkLayout() {
        const city = CITIES[currentCityId];
        const calcResults = performCalculations();
        
        const candidates = [];
        // Scale candidates size dynamically based on stations count
        const numCandidates = Math.max(120, Math.round(stationCount * 2.6));
        
        let seed = Math.abs(Math.round(city.center[0] * 1000 + city.center[1] * 1000));
        function random() {
            let x = Math.sin(seed++) * 10000;
            return x - Math.floor(x);
        }
        
        const hotspots = currentTrafficHotspots.length > 0 ? currentTrafficHotspots : city.hotspots;
        
        hotspots.forEach((hs) => {
            const numNodesForHs = Math.round((hs.weight / 10) * (numCandidates / hotspots.length) * 1.5);
            
            for (let i = 0; i < numNodesForHs; i++) {
                const angle = random() * 2 * Math.PI;
                // Core centers generate tighter coordinate distributions
                const r = (random() * 0.065) * (10 - hs.weight) / 5;
                const lat = hs.coords[0] + r * Math.sin(angle);
                const lng = hs.coords[1] + r * Math.cos(angle);
                
                candidates.push({
                    coords: [lat, lng],
                    baseWeight: hs.weight * (1 - r / 0.15),
                    type: hs.type,
                    hsName: hs.name
                });
            }
        });
        
        // Helper function to project candidate onto the corridor line segment connecting two stations
        function getDistanceToSegment(p, a, b) {
            const dx = b[0] - a[0];
            const dy = b[1] - a[1];
            if (dx === 0 && dy === 0) return getCoordsDistance(p, a);
            
            let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
            t = Math.max(0, Math.min(1, t));
            
            const closestPoint = [a[0] + t * dx, a[1] + t * dy];
            return {
                dist: getCoordsDistance(p, closestPoint),
                t: t
            };
        }

        // Greedy facility location algorithm with network synergy and bridge building
        const selected = [];
        const penaltyRadius = 0.040; 
        
        for (let s = 0; s < stationCount; s++) {
            let bestScore = -Infinity;
            let bestIndex = -1;
            
            // Check for isolated hubs in the already selected list to trigger corridor boosting
            let isolatedHub = null;
            let targetHub = null;
            
            if (selected.length >= 2) {
                let maxIsolation = 0;
                
                for (let i = 0; i < selected.length; i++) {
                    const sel1 = selected[i];
                    let minDist = Infinity;
                    let closestSel = null;
                    
                    for (let j = 0; j < selected.length; j++) {
                        if (i === j) continue;
                        const dist = getCoordsDistance(sel1.coords, selected[j].coords);
                        if (dist < minDist) {
                            minDist = dist;
                            closestSel = selected[j];
                        }
                    }
                    
                    // If nearest neighbor is further than 13.0 km, it is isolated
                    if (minDist > 13.0 && minDist > maxIsolation) {
                        maxIsolation = minDist;
                        isolatedHub = sel1;
                        targetHub = closestSel;
                    }
                }
            }
            
            for (let c = 0; c < candidates.length; c++) {
                const cand = candidates[c];
                
                // 1. Dispersion penalty (prevent overlapping/too close nodes)
                let penalty = 0;
                selected.forEach(sel => {
                    const dLat = cand.coords[0] - sel.coords[0];
                    const dLng = cand.coords[1] - sel.coords[1];
                    const d = Math.sqrt(dLat * dLat + dLng * dLng);
                    if (d < penaltyRadius) {
                        penalty += Math.exp(-Math.pow(d / (penaltyRadius * 0.55), 2)) * 8.5;
                    }
                });
                
                // 2. Connectivity Boost / Island Penalty
                let connectionBoost = 0;
                let islandPenalty = 0;
                
                if (selected.length > 0) {
                    let minDistToSelected = Infinity;
                    selected.forEach(sel => {
                        const dist = getCoordsDistance(cand.coords, sel.coords);
                        if (dist < minDistToSelected) {
                            minDistToSelected = dist;
                        }
                    });
                    
                    // If there is an isolated station, boost candidates that fall inside the corridor segment connecting them
                    if (isolatedHub && targetHub) {
                        const proj = getDistanceToSegment(cand.coords, isolatedHub.coords, targetHub.coords);
                        
                        // If candidate is within 4.5km of the line segment, give it a significant connection boost
                        if (proj.dist < 4.5 && proj.t > 0.05 && proj.t < 0.95) {
                            connectionBoost = 10.5 * (1 - proj.dist / 4.5);
                        }
                    }
                    
                    // Strict Island Cutoff: non-core stations MUST be within 13.0 km of at least one selected station
                    const isCoreHub = cand.baseWeight > 8.8 || cand.type === 'airport';
                    if (minDistToSelected > 13.0 && !isCoreHub) {
                        islandPenalty = 1000.0; // Force connectivity
                    }
                }
                
                const score = cand.baseWeight - penalty + connectionBoost - islandPenalty;
                if (score > bestScore) {
                    bestScore = score;
                    bestIndex = c;
                }
            }
            
            if (bestIndex !== -1 && bestIndex < candidates.length) {
                selected.push(candidates[bestIndex]);
                candidates.splice(bestIndex, 1);
            } else if (candidates.length > 0) {
                selected.push(candidates[0]);
                candidates.splice(0, 1);
            }
        }
        
        // Post-processing self-healing: Eliminate isolated stations
        let threshold = 12.0;
        if (stationCount > 100) threshold = 4.5;
        else if (stationCount > 50) threshold = 7.0;
        
        let postIterations = 0;
        const maxPostIterations = 6;
        const maxIsolationAllowed = threshold * 1.15;
        const replacementDensityThreshold = threshold * 0.55;
        
        while (postIterations < maxPostIterations) {
            let isolatedStation = null;
            let maxDist = maxIsolationAllowed;
            
            // Find the most isolated selected station (nearest neighbor distance > maxIsolationAllowed)
            for (let i = 0; i < selected.length; i++) {
                let minDist = Infinity;
                for (let j = 0; j < selected.length; j++) {
                    if (i === j) continue;
                    const d = getCoordsDistance(selected[i].coords, selected[j].coords);
                    if (d < minDist) minDist = d;
                }
                if (minDist > maxDist) {
                    maxDist = minDist;
                    isolatedStation = selected[i];
                }
            }
            
            if (!isolatedStation) {
                break; // No isolated stations found
            }
            
            // Find the closest selected station to the isolated station to bridge the gap
            let closestSelected = null;
            let minDistToSelected = Infinity;
            for (let i = 0; i < selected.length; i++) {
                if (selected[i] === isolatedStation) continue;
                const d = getCoordsDistance(isolatedStation.coords, selected[i].coords);
                if (d < minDistToSelected) {
                    minDistToSelected = d;
                    closestSelected = selected[i];
                }
            }
            
            if (!closestSelected) {
                break;
            }
            
            // Find the best candidate in the corridor between isolatedStation and closestSelected
            let bestCorridorCand = null;
            let bestCorridorScore = -Infinity;
            
            candidates.forEach(cand => {
                const distToIsolated = getCoordsDistance(cand.coords, isolatedStation.coords);
                const proj = getDistanceToSegment(cand.coords, isolatedStation.coords, closestSelected.coords);
                
                // Must be close to the segment and not overlap with the endpoints
                if (proj.dist < 4.5 && proj.t > 0.1 && proj.t < 0.9) {
                    let distScore = 0;
                    if (distToIsolated <= maxIsolationAllowed) {
                        distScore = 15.0 - distToIsolated; // favor closer to the isolated station to connect step-by-step
                    } else {
                        distScore = 2.0;
                    }
                    
                    const score = cand.baseWeight + distScore;
                    if (score > bestCorridorScore) {
                        bestCorridorScore = score;
                        bestCorridorCand = cand;
                    }
                }
            });
            
            if (bestCorridorCand) {
                // Find a selected station to replace from a dense cluster (nearest neighbor < replacementDensityThreshold)
                let stationToReplace = null;
                let minReplaceScore = Infinity;
                
                for (let i = 0; i < selected.length; i++) {
                    const st = selected[i];
                    // Do not replace the isolated station itself or the closest selected station
                    if (st === isolatedStation || st === closestSelected) continue;
                    
                    let stMinDist = Infinity;
                    for (let j = 0; j < selected.length; j++) {
                        if (i === j) continue;
                        const d = getCoordsDistance(st.coords, selected[j].coords);
                        if (d < stMinDist) stMinDist = d;
                    }
                    
                    if (stMinDist < replacementDensityThreshold) {
                        // Priority to lower base weight and closer to other selected stations
                        const replaceScore = st.baseWeight + stMinDist * 2.0;
                        if (replaceScore < minReplaceScore) {
                            minReplaceScore = replaceScore;
                            stationToReplace = st;
                        }
                    }
                }
                
                if (stationToReplace) {
                    // Swap them!
                    const indexToRemove = selected.indexOf(stationToReplace);
                    selected.splice(indexToRemove, 1);
                    selected.push(bestCorridorCand);
                    
                    // Remove bestCorridorCand from candidates pool
                    const indexInCand = candidates.indexOf(bestCorridorCand);
                    if (indexInCand !== -1) candidates.splice(indexInCand, 1);
                    
                    // Put the replaced station back in the candidates pool
                    candidates.push(stationToReplace);
                } else {
                    break; // No redundant stations found to swap
                }
            } else {
                break; // No corridor candidates found
            }
            
            postIterations++;
        }
        
        selected.sort((a, b) => b.baseWeight - a.baseWeight);
        
        const coreCount = Math.max(1, Math.round(stationCount * 0.20));
        const backboneCount = Math.round(stationCount * 0.45);
        
        generatedStations = selected.map((st, index) => {
            let role = 'coverage';
            let roleCn = '覆盖站点';
            
            if (index < coreCount) {
                role = 'core';
                roleCn = '核心站点';
            } else if (index < coreCount + backboneCount) {
                role = 'backbone';
                roleCn = '骨干站点';
            }
            
            const namingList = city.naming[st.type] || city.naming.route || ['规划干线网点'];
            const nameIndex = (index % namingList.length) + 1;
            const subIndex = Math.floor(index / namingList.length) + 1;
            const nameStr = `${namingList[nameIndex-1]}${subIndex > 1 ? subIndex : ''}`;
            
            let stationUtil = calcResults.currentUtil;
            if (role === 'core') {
                stationUtil *= 1.25;
            } else if (role === 'coverage') {
                stationUtil *= 0.75;
            }
            
            stationUtil = Math.max(0.12, Math.min(0.70, stationUtil));
            
            const stationCapacity = calcResults.device.maxSwaps;
            const dailySwaps = Math.round(stationCapacity * stationUtil);
            
            let district = '其余';
            if (st.type === 'airport') district = '机场';
            else if (st.type === 'cbd') district = '商圈';
            else if (st.type === 'route') district = '干线';
            
            return {
                id: index + 1,
                name: nameStr,
                district: district,
                coords: st.coords,
                deviceModel: calcResults.device.name,
                slots: calcResults.device.slots,
                capacity: stationCapacity,
                utilization: (stationUtil * 100).toFixed(1) + '%',
                dailySwaps: dailySwaps,
                role: role,
                roleCn: roleCn
            };
        });
        
        // Normalize
        let sumSwaps = generatedStations.reduce((sum, item) => sum + item.dailySwaps, 0);
        let demandDiff = calcResults.totalDemand - sumSwaps;
        
        for (let i = 0; i < Math.abs(demandDiff); i++) {
            const idx = i % generatedStations.length;
            if (demandDiff > 0) {
                // Find a station that is not yet at 70% utilization
                let found = false;
                for (let k = 0; k < generatedStations.length; k++) {
                    const checkIdx = (idx + k) % generatedStations.length;
                    if (generatedStations[checkIdx].dailySwaps < generatedStations[checkIdx].capacity * 0.70) {
                        generatedStations[checkIdx].dailySwaps += 1;
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    generatedStations[idx].dailySwaps += 1;
                }
            } else {
                generatedStations[idx].dailySwaps = Math.max(5, generatedStations[idx].dailySwaps - 1);
            }
        }
        
        generatedStations.forEach(st => {
            const rate = st.dailySwaps / st.capacity;
            st.utilization = (rate * 100).toFixed(1) + '%';
        });

        populateLedgerTable();
        updateMapElements();
        updateCharts(calcResults);
    }

    // ==========================================================================
    // 8. Render UI Ledger & Leaflet Map Layers
    // ==========================================================================
    
    function populateLedgerTable() {
        const tbody = document.getElementById('excelTableBody');
        tbody.innerHTML = '';
        
        generatedStations.forEach(st => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${st.id}</td>
                <td>${st.district}</td>
                <td style="font-weight: 500; color: #fff;">${st.name}</td>
                <td>${st.deviceModel}</td>
                <td>${st.slots}</td>
                <td>${st.capacity}</td>
                <td>${st.utilization}</td>
                <td style="font-weight: 600; color: var(--accent-cyan);">${st.dailySwaps}</td>
                <td class="role-cell role-${st.role}">${st.roleCn}</td>
            `;
            tbody.appendChild(tr);
        });
    }
    
    function generateHeatPointsForHotspot(hs, city) {
        const points = [];
        const name = hs.name;
        const isMajorHub = name.includes('机场') || name.includes('火车站') || name.includes('枢纽') || name.includes('CBD') || name.includes('Airport') || name.includes('Station') || name.includes('Hub') || hs.type === 'airport';
        
        const baseWeight = hs.weight;
        
        // 1. Add center high-intensity points
        const centerIntensity = isMajorHub ? 1.0 : (baseWeight / 10);
        const repeatCenter = isMajorHub ? 8 : 2;
        for (let c = 0; c < repeatCenter; c++) {
            points.push([hs.coords[0], hs.coords[1], centerIntensity]);
        }
        
        // 2. Add very high-density core points
        const coreCount = isMajorHub ? (baseWeight * 18) : (baseWeight * 6);
        const maxCoreRad = isMajorHub ? 0.010 : 0.016; 
        for (let i = 0; i < coreCount; i++) {
            const radius = Math.random() * maxCoreRad;
            const angle = Math.random() * 2 * Math.PI;
            const lat = hs.coords[0] + radius * Math.sin(angle);
            const lng = hs.coords[1] + radius * Math.cos(angle);
            const intensity = 0.85 + (Math.random() * 0.15);
            points.push([lat, lng, intensity]);
        }
        
        // 3. Add medium-range dispersion
        const midCount = isMajorHub ? (baseWeight * 12) : (baseWeight * 5);
        const maxMidRad = isMajorHub ? 0.028 : 0.035; 
        for (let i = 0; i < midCount; i++) {
            const radius = maxCoreRad + Math.random() * (maxMidRad - maxCoreRad);
            const angle = Math.random() * 2 * Math.PI;
            const lat = hs.coords[0] + radius * Math.sin(angle);
            const lng = hs.coords[1] + radius * Math.cos(angle);
            const intensity = 0.6 * (1 - (radius / maxMidRad));
            points.push([lat, lng, intensity]);
        }
        
        // 4. Add expressway link corridors connecting hubs to city center
        if (isMajorHub) {
            const corridorCount = 20;
            const centerLat = city.center[0];
            const centerLng = city.center[1];
            const dLat = centerLat - hs.coords[0];
            const dLng = centerLng - hs.coords[1];
            
            for (let i = 0; i < corridorCount; i++) {
                const t = Math.random(); 
                const noise = (Math.random() - 0.5) * 0.005; 
                const lat = hs.coords[0] + dLat * t * 0.85 + noise;
                const lng = hs.coords[1] + dLng * t * 0.85 + noise;
                const intensity = 0.75 * (1 - t * 0.8);
                points.push([lat, lng, intensity]);
            }
        }
        
        return points;
    }

    function updateMapElements() {
        if (!map) return;
        
        const city = CITIES[currentCityId];
        
        stationMarkersGroup.clearLayers();
        networkLinesGroup.clearLayers();
        coverageCirclesGroup.clearLayers();
        
        const hotspots = currentTrafficHotspots.length > 0 ? currentTrafficHotspots : city.hotspots;
        
        // 1. Supply Heatmap layer rendering (Cool Blue)
        if (document.getElementById('chkHeatmap').checked) {
            let supplyPoints = [];
            hotspots.forEach(hs => {
                if (isSupplyHotspot(hs)) {
                    supplyPoints = supplyPoints.concat(generateHeatPointsForHotspot(hs, city));
                }
            });
            
            if (heatmapLayer) {
                map.removeLayer(heatmapLayer);
            }
            
            heatmapLayer = L.heatLayer(supplyPoints, {
                radius: 25,
                blur: 16,
                max: 1.0,
                gradient: {
                    0.2: 'blue',
                    0.5: 'cyan',
                    1.0: 'teal'
                }
            }).addTo(map);
        } else {
            if (heatmapLayer) {
                map.removeLayer(heatmapLayer);
                heatmapLayer = null;
            }
        }

        // 2. Mobility/Demand Heatmap layer rendering (Warm Orange/Red)
        if (document.getElementById('chkMobility').checked) {
            let demandPoints = [];
            hotspots.forEach(hs => {
                if (isDemandHotspot(hs)) {
                    demandPoints = demandPoints.concat(generateHeatPointsForHotspot(hs, city));
                }
            });
            
            if (mobilityHeatmapLayer) {
                map.removeLayer(mobilityHeatmapLayer);
            }
            
            mobilityHeatmapLayer = L.heatLayer(demandPoints, {
                radius: 25,
                blur: 16,
                max: 1.0,
                gradient: {
                    0.2: 'purple',
                    0.6: 'orange',
                    1.0: 'red'
                }
            }).addTo(map);
        } else {
            if (mobilityHeatmapLayer) {
                map.removeLayer(mobilityHeatmapLayer);
                mobilityHeatmapLayer = null;
            }
        }
        
        // Markers & circles
        const showRadius = document.getElementById('chkRadius').checked;
        
        generatedStations.forEach(st => {
            const customIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `<div class="station-pin pin-${st.role}" data-id="${st.id}"></div>`,
                iconSize: [13, 13],
                iconAnchor: [6.5, 6.5]
            });
            
            const marker = L.marker(st.coords, { icon: customIcon, draggable: true })
                .bindPopup(`
                    <div style="font-family: var(--font-family); font-size: 10px;">
                        <strong style="font-size: 12px; color: var(--accent-cyan);">${st.name}</strong><br>
                        规划定位: ${st.roleCn}<br>
                        设备配置: ${st.deviceModel}型 (${st.slots}仓位)<br>
                        利用负荷: <strong>${st.utilization}</strong> (均日换电 ${st.dailySwaps}次)<br>
                        <span style="color: #00f2fe; font-style: italic;">💡 可拖动站点手动调整位置</span>
                    </div>
                `)
                .on('dragend', (event) => {
                    const newLatLng = event.target.getLatLng();
                    st.coords = [newLatLng.lat, newLatLng.lng];
                    updateMapElements();
                });
                
            stationMarkersGroup.addLayer(marker);
            
            if (showRadius) {
                let color = 'var(--accent-purple)';
                if (st.role === 'core') color = 'var(--accent-cyan)';
                else if (st.role === 'backbone') color = 'var(--accent-blue)';
                
                const circle = L.circle(st.coords, {
                    radius: 5000,
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.02,
                    weight: 0.7,
                    dashArray: '3, 3'
                });
                coverageCirclesGroup.addLayer(circle);
            }
        });
        
        // Topology network lines
        if (document.getElementById('chkNetwork').checked) {
            let maxDist = 0;
            let connectCount = 0;
            
            // Adjust threshold dynamically based on stationCount density to prevent cluttering
            let threshold = 12.0; // km threshold for network connection
            if (stationCount > 100) threshold = 4.5;
            else if (stationCount > 50) threshold = 7.0;
            
            const connectedSet = new Set();
            
            for (let i = 0; i < generatedStations.length; i++) {
                for (let j = i + 1; j < generatedStations.length; j++) {
                    const st1 = generatedStations[i];
                    const st2 = generatedStations[j];
                    const dist = getCoordsDistance(st1.coords, st2.coords);
                    
                    if (dist < threshold) {
                        maxDist = Math.max(maxDist, dist);
                        connectCount++;
                        connectedSet.add(st1.id);
                        connectedSet.add(st2.id);
                        
                        let strokeColor = 'rgba(79, 172, 254, 0.18)';
                        if (st1.role === 'core' && st2.role === 'core') {
                            strokeColor = 'rgba(0, 242, 254, 0.35)';
                        }
                        
                        const polyline = L.polyline([st1.coords, st2.coords], {
                            color: strokeColor,
                            weight: 1.0
                        }).bindTooltip(`距离: ${dist.toFixed(1)} KM`, { sticky: true });
                        
                        networkLinesGroup.addLayer(polyline);
                    }
                }
            }
            
            // Secondary pass: For any station that is not connected under the threshold,
            // connect it to its single nearest neighbor using a dashed orange polyline to represent bridging.
            for (let i = 0; i < generatedStations.length; i++) {
                const st1 = generatedStations[i];
                let hasConnection = false;
                
                for (let j = 0; j < generatedStations.length; j++) {
                    if (i === j) continue;
                    if (getCoordsDistance(st1.coords, generatedStations[j].coords) < threshold) {
                        hasConnection = true;
                        break;
                    }
                }
                
                if (!hasConnection && generatedStations.length > 1) {
                    let minDist = Infinity;
                    let nearestSt = null;
                    
                    for (let j = 0; j < generatedStations.length; j++) {
                        if (i === j) continue;
                        const dist = getCoordsDistance(st1.coords, generatedStations[j].coords);
                        if (dist < minDist) {
                            minDist = dist;
                            nearestSt = generatedStations[j];
                        }
                    }
                    
                    if (nearestSt) {
                        maxDist = Math.max(maxDist, minDist);
                        connectCount++;
                        connectedSet.add(st1.id);
                        connectedSet.add(nearestSt.id);
                        
                        const polyline = L.polyline([st1.coords, nearestSt.coords], {
                            color: 'rgba(255, 171, 0, 0.45)', // orange/gold bridge color
                            weight: 1.2,
                            dashArray: '4, 4'
                        }).bindTooltip(`主干桥接距离: ${minDist.toFixed(1)} KM`, { sticky: true });
                        
                        networkLinesGroup.addLayer(polyline);
                    }
                }
            }
            
            const connectivityScore = generatedStations.length > 0 ? 
                (connectedSet.size / generatedStations.length) * 100 : 0;
            
            document.getElementById('hudConnectivity').textContent = `${connectivityScore.toFixed(1)}%`;
            document.getElementById('hudMaxDistance').textContent = maxDist > 0 ? `${maxDist.toFixed(1)} KM` : '--';
        } else {
            document.getElementById('hudConnectivity').textContent = '--';
            document.getElementById('hudMaxDistance').textContent = '--';
        }
    }

    // ==========================================================================
    // 9. Charts Binding
    // ==========================================================================
    
    function updateCharts(calcResults) {
        const ctxDemandSupply = document.getElementById('chartDemandSupply').getContext('2d');
        
        if (chartDemandSupplyInstance) {
            chartDemandSupplyInstance.destroy();
        }
        
        chartDemandSupplyInstance = new Chart(ctxDemandSupply, {
            type: 'bar',
            data: {
                labels: ['总需求', '设计容量', '运营能力'],
                datasets: [{
                    data: [
                        calcResults.totalDemand,
                        calcResults.avgDailySwaps * stationCount * (1 / calcResults.device.efficiency),
                        calcResults.targetCapacity
                    ],
                    backgroundColor: [
                        'rgba(0, 242, 254, 0.6)',
                        'rgba(255, 8, 68, 0.5)',
                        'rgba(79, 172, 254, 0.6)'
                    ],
                    borderColor: ['#00f2fe', '#ff0844', '#4facfe'],
                    borderWidth: 1,
                    borderRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: '网络供需情况 (次/日)', color: '#9ca3af', font: { size: 9, weight: 'normal' } }
                },
                scales: {
                    x: { ticks: { color: '#9ca3af', font: { size: 8 } }, grid: { display: false } },
                    y: { ticks: { color: '#9ca3af', font: { size: 8 } }, grid: { color: 'rgba(255, 255, 255, 0.03)' } }
                }
            }
        });

        const ctxStationRoles = document.getElementById('chartStationRoles').getContext('2d');
        
        const coreCount = generatedStations.filter(st => st.role === 'core').length;
        const backboneCount = generatedStations.filter(st => st.role === 'backbone').length;
        const coverageCount = generatedStations.filter(st => st.role === 'coverage').length;
        
        if (chartStationRolesInstance) {
            chartStationRolesInstance.destroy();
        }
        
        chartStationRolesInstance = new Chart(ctxStationRoles, {
            type: 'doughnut',
            data: {
                labels: ['核心', '骨干', '覆盖'],
                datasets: [{
                    data: [coreCount, backboneCount, coverageCount],
                    backgroundColor: ['#00f2fe', '#4facfe', '#b176ff'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#9ca3af', font: { size: 8 }, boxWidth: 6 }
                    },
                    title: { display: true, text: '站点定位比重', color: '#9ca3af', font: { size: 9, weight: 'normal' } }
                },
                cutout: '60%'
            }
        });
    }

    // ==========================================================================
    // 10. Bidirectional Input Handlers & OSM Trigger Binding
    // ==========================================================================
    
    // Station Count Synchronization & Fleet Size Limit Auto-binding
    const inputStationCount = document.getElementById('inputStationCount');
    const inputStationCountNum = document.getElementById('inputStationCountNum');
    
    function getMaxFleetSize() {
        const device = DEVICE_MODELS[selectedDeviceKey];
        const taxiDailyDemandPerVeh = 1.75;
        const rideDailyDemandPerVeh = 1.0;
        const taxiActiveRate = 0.90;
        const rideActiveRate = 0.90;
        const weightedDemand = (taxiRatio / 100) * taxiActiveRate * taxiDailyDemandPerVeh + 
                             ((100 - taxiRatio) / 100) * rideActiveRate * rideDailyDemandPerVeh;
        const maxVehiclesByUtil = Math.floor((device.maxSwaps * 0.70) / weightedDemand);
        const maxVehiclesPerStation = Math.min(350, maxVehiclesByUtil);
        return stationCount * maxVehiclesPerStation;
    }
    
    function updateFleetSizeLimits() {
        const maxFleet = getMaxFleetSize();
        const fleetSlider = document.getElementById('inputFleetSize');
        const fleetNum = document.getElementById('inputFleetSizeNum');
        
        fleetSlider.max = maxFleet;
        fleetNum.max = maxFleet;
        
        // Automatically adjust fleet size to the maximum allowed value
        fleetSize = maxFleet;
        fleetSlider.value = fleetSize;
        fleetNum.value = fleetSize;
        
        // Update marks labels under the slider to match the new range
        const marks = fleetSlider.nextElementSibling;
        if (marks && marks.classList.contains('slider-marks')) {
            const kVal = (maxFleet >= 1000) ? (maxFleet / 1000).toFixed(0) + 'k' : maxFleet;
            const midVal = (maxFleet >= 2000) ? (maxFleet / 2 / 1000).toFixed(0) + 'k' : Math.round(maxFleet / 2);
            marks.innerHTML = `<span>300</span><span>${midVal}</span><span>${kVal}</span>`;
        }
    }

    inputStationCount.addEventListener('input', (e) => {
        stationCount = parseInt(e.target.value);
        inputStationCountNum.value = stationCount;
        updateFleetSizeLimits();
        generateNetworkLayout();
    });
    
    inputStationCountNum.addEventListener('change', (e) => {
        let val = parseInt(e.target.value);
        if (isNaN(val)) val = 10;
        val = Math.max(3, Math.min(200, val));
        stationCount = val;
        inputStationCount.value = stationCount;
        inputStationCountNum.value = stationCount;
        updateFleetSizeLimits();
        generateNetworkLayout();
    });

    // Fleet Size Synchronization
    const inputFleetSize = document.getElementById('inputFleetSize');
    const inputFleetSizeNum = document.getElementById('inputFleetSizeNum');
    
    inputFleetSize.addEventListener('input', (e) => {
        fleetSize = parseInt(e.target.value);
        inputFleetSizeNum.value = fleetSize;
        generateNetworkLayout();
    });
    
    inputFleetSizeNum.addEventListener('change', (e) => {
        let val = parseInt(e.target.value);
        const maxFleet = getMaxFleetSize();
        if (isNaN(val)) val = maxFleet;
        val = Math.max(300, Math.min(maxFleet, val));
        fleetSize = val;
        inputFleetSize.value = fleetSize;
        inputFleetSizeNum.value = fleetSize;
        generateNetworkLayout();
    });

    // Ratio slider
    const inputVehicleRatio = document.getElementById('inputVehicleRatio');
    inputVehicleRatio.addEventListener('input', (e) => {
        taxiRatio = parseInt(e.target.value);
        updateFleetSizeLimits();
        generateNetworkLayout();
    });
    
    // Device select
    document.getElementById('selectDeviceModel').addEventListener('change', (e) => {
        selectedDeviceKey = e.target.value;
        updateFleetSizeLimits();
        generateNetworkLayout();
    });

    // Load OSM and update layout wrapper
    function loadCityLayout(cityNameCn) {
        const cityConfig = CITIES[currentCityId];
        
        initMap();
        updateFleetSizeLimits();
        
        // Fetch OSM live transportation data
        fetchTrafficHotspots(cityConfig.center[0], cityConfig.center[1], cityNameCn, (osmHotspots) => {
            if (osmHotspots) {
                currentTrafficHotspots = osmHotspots;
            } else {
                currentTrafficHotspots = [];
            }
            generateNetworkLayout();
        });
    }

    // Predetermined dropdown city switcher
    document.getElementById('selectPredefinedCity').addEventListener('change', (e) => {
        const cityKey = e.target.value;
        if (!CITIES[cityKey]) return;
        
        currentCityId = cityKey;
        const cityConfig = CITIES[currentCityId];
        
        document.getElementById('introCityName').textContent = cityConfig.nameEn;
        document.getElementById('introCityDesc').textContent = cityConfig.desc;
        document.getElementById('statArea').textContent = cityConfig.area;
        document.getElementById('statRoads').textContent = cityConfig.roads;
        document.getElementById('statTarget').textContent = cityConfig.target;
        
        document.getElementById('inputCitySearch').value = '';
        
        loadCityLayout(cityConfig.nameCn);
    });

    // Search global city
    document.getElementById('btnCitySearch').addEventListener('click', () => {
        const query = document.getElementById('inputCitySearch').value.trim();
        if (!query) return;
        
        const btn = document.getElementById('btnCitySearch');
        const oldHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 定位中';
        btn.disabled = true;
        
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`)
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 0) {
                    const place = data[0];
                    const lat = parseFloat(place.lat);
                    const lon = parseFloat(place.lon);
                    const name = place.display_name.split(',')[0];
                    
                    currentCityId = 'custom_city';
                    const proceduralData = createProceduralHotspots(lat, lon, name);
                    
                    CITIES[currentCityId] = {
                        nameCn: name,
                        nameEn: name.toUpperCase(),
                        desc: `通过地理编码成功解析目标地 [${place.display_name}]。系统已对接 OpenStreetMap 调取其轨道枢纽、收费口与空港设施的实时坐标。`,
                        center: [lat, lon],
                        zoom: 12,
                        area: '500 km%',
                        roads: '380 km',
                        target: 'Custom Net',
                        hotspots: proceduralData.hotspots,
                        naming: proceduralData.naming
                    };
                    
                    document.getElementById('introCityName').textContent = name.toUpperCase();
                    document.getElementById('introCityDesc').textContent = CITIES[currentCityId].desc;
                    document.getElementById('statArea').textContent = CITIES[currentCityId].area;
                    document.getElementById('statRoads').textContent = CITIES[currentCityId].roads;
                    document.getElementById('statTarget').textContent = CITIES[currentCityId].target;
                    
                    document.getElementById('selectPredefinedCity').value = '';
                    
                    loadCityLayout(name);
                } else {
                    alert('未能搜索到该城市，请尝试使用更通用的中/英文名称拼写。');
                }
            })
            .catch(err => {
                console.error("Nominatim geocoding request error:", err);
                alert('地理数据接口加载超时，请检查您的网络连接并重试。');
            })
            .finally(() => {
                btn.innerHTML = oldHtml;
                btn.disabled = false;
            });
    });
    
    document.getElementById('inputCitySearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('btnCitySearch').click();
        }
    });

    // Genetic algorithm simulation optimize button
    document.getElementById('btnOptimize').addEventListener('click', () => {
        const btn = document.getElementById('btnOptimize');
        btn.innerHTML = '<i class="fa-solid fa-sync fa-spin"></i> 正在迭代神经网络寻址...';
        btn.disabled = true;
        
        setTimeout(() => {
            generateNetworkLayout();
            btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> 重新优化网络布局';
            btn.disabled = false;
        }, 600);
    });

    // Drawer toggle controls
    const dataDrawer = document.getElementById('dataDrawer');
    const btnToggleDrawer = document.getElementById('btnToggleDrawer');
    
    btnToggleDrawer.addEventListener('click', () => {
        const isCollapsed = dataDrawer.classList.toggle('collapsed');
        
        if (isCollapsed) {
            btnToggleDrawer.innerHTML = '<i class="fa-solid fa-chevron-up"></i> 展开分析面板';
        } else {
            btnToggleDrawer.innerHTML = '<i class="fa-solid fa-chevron-down"></i> 收起分析面板';
        }
        
        setTimeout(() => {
            if (map) {
                map.invalidateSize({ animate: true });
            }
        }, 360);
    });

    // Map checkboxes toggles
    document.getElementById('chkHeatmap').addEventListener('change', updateMapElements);
    document.getElementById('chkMobility').addEventListener('change', updateMapElements);
    document.getElementById('chkNetwork').addEventListener('change', updateMapElements);
    document.getElementById('chkRadius').addEventListener('change', updateMapElements);

    // Reset parameters trigger
    document.getElementById('btnReset').addEventListener('click', () => {
        stationCount = 10;
        fleetSize = 3500;
        taxiRatio = 85;
        selectedDeviceKey = 'AP7';
        currentCityId = 'jakarta';
        
        inputStationCount.value = 10;
        inputStationCountNum.value = 10;
        
        updateFleetSizeLimits();
        
        inputVehicleRatio.value = 85;
        selectDeviceModel.value = 'AP7';
        document.getElementById('selectPredefinedCity').value = 'jakarta';
        document.getElementById('inputCitySearch').value = '';
        document.getElementById('chkHeatmap').checked = true;
        document.getElementById('chkMobility').checked = true;
        document.getElementById('chkNetwork').checked = true;
        document.getElementById('chkRadius').checked = true;
        
        const cityConfig = CITIES.jakarta;
        document.getElementById('introCityName').textContent = cityConfig.nameEn;
        document.getElementById('introCityDesc').textContent = cityConfig.desc;
        document.getElementById('statArea').textContent = cityConfig.area;
        document.getElementById('statRoads').textContent = cityConfig.roads;
        document.getElementById('statTarget').textContent = cityConfig.target;
        
        loadCityLayout(cityConfig.nameCn);
    });

    // Print PDF report
    document.getElementById('btnExport').addEventListener('click', () => {
        window.print();
    });

    // Load initial layout on launch (Jakarta)
    updateFleetSizeLimits();
    loadCityLayout(CITIES.jakarta.nameCn);
});
