## 如何安装

```
npm install
npm run dev
```

## 项目结构

```
├── Experience/                    # Three.js 3D体验核心模块
│   ├── Experience.js             # 主体验类，管理所有子模块
│   ├── Camera.js                 # 相机控制（透视相机和正交相机）
│   ├── Renderer.js               # WebGL渲染器配置
│   ├── Preloader.js              # 预加载器，处理加载动画和页面过渡
│   ├── Theme.js                  # 主题切换控制（明暗模式）
│   ├── Utils/                    # 工具类文件夹
│   │   ├── Sizes.js             # 屏幕尺寸和设备检测
│   │   ├── Time.js              # 时间管理和动画循环
│   │   ├── Resources.js         # 资源加载器（3D模型、纹理等）
│   │   ├── assets.js            # 资源配置文件
│   │   └── covertDivsToSpans.js # DOM元素转换工具
│   └── World/                    # 3D世界相关
│       ├── World.js             # 世界管理器
│       ├── Room.js              # 3D房间模型控制
│       ├── Floor.js             # 地板/地面
│       ├── Controls.js          # 滚动控制和GSAP动画
│       └── Environment.js       # 环境光照设置
├── public/                       # 静态资源文件夹
│   ├── draco/                   # Draco 3D压缩库文件
│   │   ├── README.md            # Draco使用说明
│   │   ├── draco_decoder.js     # JS解码器
│   │   ├── draco_decoder.wasm   # WebAssembly解码器
│   │   └── draco_wasm_wrapper.js # WASM包装器
│   ├── models/                  # 3D模型文件
│   │   └── Finale Version 16.glb # 主要的房间3D模型
│   ├── textures/                # 纹理贴图
│   │   └── kda.mp4             # 屏幕视频纹理
│   └── social/                  # 社交媒体资源
│       └── screenshot.png       # 网站截图
├── index.html                    # 主HTML文件，包含页面结构
├── main.js                      # 入口JavaScript文件
├── style.css                    # 主样式文件（包含响应式设计）
├── package.json                 # 项目依赖和脚本配置
├── package-lock.json            # 依赖版本锁定文件
├── favicon.svg                  # 网站图标
├── LICENSE.md                   # MIT开源协议
├── .gitignore                   # Git忽略文件配置
└── README.md                    # 项目说明文档
```

## 核心技术栈

- **Three.js** - 3D图形渲染
- **GSAP** - 动画库和滚动触发器
- **Vite** - 构建工具
- **ASScroll** - 平滑滚动
- **Draco** - 3D模型压缩

## 主要功能

1. **3D场景渲染** - 使用Three.js渲染交互式3D房间
2. **滚动动画** - 基于GSAP ScrollTrigger的滚动触发动画
3. **响应式设计** - 适配桌面端和移动端
4. **主题切换** - 明暗模式切换
5. **预加载** - 3D资源预加载和过渡动画
6. **平滑滚动** - 使用ASScroll实现平滑滚动体验

## GSAP + Three.js 动画工作原理

### 概述
本项目通过 GSAP 直接操作 Three.js 对象属性来实现 3D 模型动画，这是一种高效且灵活的动画实现方式。

### 工作流程

#### 1. GLB 模型加载和解析
```javascript
// GLB 文件被 Three.js 解析为场景图层次结构
Room (Group)
├── Chair (Mesh) - name: "chair"
├── Desk (Mesh) - name: "desk"  
├── Lamp (Mesh) - name: "lamp"
├── Mailbox (Mesh) - name: "Mailbox"
└── ... 其他物件
```

#### 2. 通过名称查找物件
```javascript
// 在 Controls.js 和 Preloader.js 中的实现方式
this.room.children.forEach((child) => {
    if (child.name === "chair") {
        // child 现在是椅子的 Three.js Mesh 对象
        // 可以直接操作它的属性
    }
});
```

#### 3. GSAP 直接操作 Three.js 属性
```javascript
// 椅子缩放动画
GSAP.to(child.scale, {
    x: 1, y: 1, z: 1,
    ease: "back.out(2.2)",
    duration: 0.5,
});

// 椅子旋转动画
GSAP.to(child.rotation, {
    y: 4 * Math.PI + Math.PI / 4, // 旋转 2 圈 + 45度
    ease: "power2.out",
    duration: 1,
});
```

#### 4. 完整数据流
```
1. 3D建模软件 → 导出GLB文件（物件命名）
2. Three.js GLTFLoader → 加载GLB，创建Mesh对象
3. JavaScript代码 → 通过name属性找到特定物件
4. GSAP → 直接操作Mesh的scale、rotation、position属性
5. Three.js渲染器 → 每帧读取更新后的属性值并渲染
```

### 关键优势

- **无缝集成** - GSAP 不需要了解 Three.js 内部机制
- **高性能** - GSAP 的补间引擎 + Three.js 的渲染优化
- **灵活控制** - 可同时动画化多个属性（位置、旋转、缩放、材质等）
- **时间轴管理** - 利用 GSAP Timeline 编排复杂动画序列

### 实际应用示例

#### 滚动触发的房间动画
```javascript
// 在 Controls.js 中
GSAP.to(this.room.position, {
    x: 1,
    z: () => this.sizes.height * 0.0032,
});

GSAP.to(this.room.scale, {
    x: 0.4, y: 0.4, z: 0.4,
});
```

#### Contact Me 前的小物件动画
```javascript
// 在 Preloader.js 中的 Mini Platform Animations
this.room.children.forEach((child) => {
    if (child.name === "Mailbox") {
        GSAP.to(child.scale, {
            x: 1, y: 1, z: 1,
            duration: 0.3,
        });
    }
    // ... 其他物件动画
});
```

这种设计模式让 3D 动画的实现变得直观且易于维护，是现代 Web 3D 开发的最佳实践之一。

## Three.js GLB 模型加载和处理详细流程

### 1. GLB 模型加载 (Resources.js)

#### 加载器设置
```javascript
setLoaders() {
    this.loaders = {};
    this.loaders.gltfLoader = new GLTFLoader();
    this.loaders.dracoLoader = new DRACOLoader();
    this.loaders.dracoLoader.setDecoderPath("/draco/");
    this.loaders.gltfLoader.setDRACOLoader(this.loaders.dracoLoader);
}
```

#### GLB 文件加载
```javascript
startLoading() {
    for (const asset of this.assets) {
        if (asset.type === "glbModel") {
            this.loaders.gltfLoader.load(asset.path, (file) => {
                this.singleAssetLoaded(asset, file);
            });
        }
    }
}
```

### 2. GLB 模型处理和设置 (Room.js)

#### 模型初始化
```javascript
constructor() {
    // 获取加载完成的房间模型
    this.room = this.resources.items.room;
    this.actualRoom = this.room.scene;  // GLB的场景对象
    this.roomChildren = {};             // 存储子物件的引用
    
    this.setModel();  // 设置模型
}
```

#### 模型设置和物件处理
```javascript
setModel() {
    // 遍历 GLB 模型中的所有子物件
    this.actualRoom.children.forEach((child) => {
        // 设置阴影
        child.castShadow = true;
        child.receiveShadow = true;

        // 处理组对象
        if (child instanceof THREE.Group) {
            child.children.forEach((groupchild) => {
                groupchild.castShadow = true;
                groupchild.receiveShadow = true;
            });
        }

        // 特殊物件的材质处理
        if (child.name === "Aquarium") {
            child.children[0].material = new THREE.MeshPhysicalMaterial();
            child.children[0].material.roughness = 0;
            child.children[0].material.color.set(0x549dd2);
            child.children[0].material.ior = 3;
            child.children[0].material.transmission = 1;
            // ... 更多材质设置
        }

        if (child.name === "Computer") {
            // 给电脑屏幕应用视频纹理
            child.children[1].material = new THREE.MeshBasicMaterial({
                map: this.resources.items.screen,
            });
        }

        // 初始化所有物件为隐藏状态（scale为0）
        child.scale.set(0, 0, 0);
        
        // 特殊处理立方体
        if (child.name === "Cube") {
            child.position.set(0, -1, 0);
            child.rotation.y = Math.PI / 4;
        }

        // 将子物件存储到 roomChildren 对象中，供 GSAP 动画使用
        this.roomChildren[child.name.toLowerCase()] = child;
    });

    // 添加光源
    const rectLight = new THREE.RectAreaLight(0xffffff, intensity, width, height);
    rectLight.position.set(7.68244, 7, 0.5);
    this.actualRoom.add(rectLight);
    this.roomChildren["rectLight"] = rectLight;

    // 将整个房间添加到场景中
    this.scene.add(this.actualRoom);
    this.actualRoom.scale.set(0.11, 0.11, 0.11);
}
```

#### 动画系统设置
```javascript
setAnimation() {
    // 设置 Three.js 动画混合器
    this.mixer = new THREE.AnimationMixer(this.actualRoom);
    this.swim = this.mixer.clipAction(this.room.animations[0]);
    this.swim.play();
}

update() {
    // 更新动画
    this.mixer.update(this.time.delta * 0.0009);
}
```

### 3. 完整的 GLB 处理流程

```
1. 资源配置 (assets.js)
   ↓
2. GLTFLoader 加载 GLB 文件 (Resources.js)
   ↓
3. Draco 解压缩（如果使用压缩）
   ↓
4. Three.js 解析为场景图结构
   ↓
5. 遍历所有子物件 (Room.js)
   ↓
6. 设置材质、阴影、初始状态
   ↓
7. 存储物件引用到 roomChildren
   ↓
8. 添加到 Three.js 场景
   ↓
9. GSAP 通过引用操作物件动画
```

### 4. 关键技术要点

- **Draco 压缩**：减小 GLB 文件大小，提高加载速度
- **材质处理**：针对特定物件设置特殊材质（如水族箱的透明效果）
- **纹理映射**：将视频纹理应用到电脑屏幕
- **阴影系统**：为所有物件启用阴影投射和接收
- **引用管理**：通过 roomChildren 对象管理所有子物件的引用
- **动画混合器**：处理 GLB 文件中的内置动画（如鱼游泳动画）

这个流程确保了 GLB 模型的高效加载、正确渲染和灵活的动画控制。


