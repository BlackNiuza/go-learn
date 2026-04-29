
## 1. Architecture Design
```mermaid
graph TB
    subgraph Frontend[前端层]
        A[React组件]
        B[动画系统]
        C[响应式布局]
        D[路由管理]
    end
    
    subgraph Assets[资源层]
        E[图片资源]
        F[字体资源]
    end
    
    A --&gt; B
    A --&gt; C
    A --&gt; D
    A --&gt; E
    A --&gt; F
```

## 2. Technology Description
- **前端**: React@18 + TypeScript + tailwindcss@3 + Vite
- **初始化工具**: vite-init
- **后端**: 无（纯前端项目）
- **动画**: CSS transitions + Framer Motion
- **图标**: lucide-react

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | PPT主页面，展示所有幻灯片 |

## 4. 核心组件结构

### 4.1 主要组件
| Component | Purpose |
|-----------|---------|
| App | 根组件，管理状态和路由 |
| SlideDeck | 幻灯片容器组件 |
| Slide | 单个幻灯片组件 |
| Navigation | 导航控制组件 |
| SlideCover | 封面幻灯片 |
| SlideIntro | 作品介绍幻灯片 |
| SlideCharacters | 角色介绍幻灯片 |
| SlideGundams | 机体展示幻灯片 |
| SlideStory | 剧情概要幻灯片 |
| SlideThemes | 主题理念幻灯片 |
| SlideMusic | 音乐声优幻灯片 |
| SlideEnding | 结语幻灯片 |

## 5. 状态管理
使用React useState和useEffect管理当前幻灯片状态：
- currentSlide: 当前页码
- totalSlides: 总页数
- isAnimating: 动画状态

## 6. 技术实现要点
1. **幻灯片切换**: 使用CSS transform和opacity实现淡入淡出+滑动效果
2. **键盘导航**: 监听keydown事件处理左右箭头键
3. **响应式设计**: 使用Tailwind响应式断点适配不同屏幕
4. **动画效果**: 使用CSS @keyframes和transition实现平滑过渡
5. **粒子背景**: 使用Canvas实现动态粒子效果
