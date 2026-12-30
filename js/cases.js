/* The project pages: every image, video and note, in chapters. Each item is one stop on the map.
   t = title, i = image, v = video, d = description. */
window.CASES = {
  "escape": {
    "title": "Virtual Escape",
    "links": [
      {
        "n": "itch.io",
        "href": "https://alwaysbehappy.itch.io/virtual-escape",
        "t": {
          "en": "Play it",
          "zh": "试玩",
          "jp": "遊ぶ",
          "hant": "試玩"
        }
      },
      {
        "n": "GitHub",
        "href": "https://github.com/AlwaysBeHappy0420/VirtualEscape_FYP2025",
        "t": {
          "en": "Source code",
          "zh": "源代码",
          "jp": "ソースコード",
          "hant": "原始碼"
        }
      }
    ],
    "lead": {
      "en": [
        "Virtual Escape is a 2D puzzle-platformer, where players use corpses to solve puzzles.",
        "This project was my Final Year Project (FYP) completed within 12 weeks.",
        "My role in this project was the sole Game Programmer."
      ],
      "zh": [
        "Virtual Escape 是一款2D解谜平台游戏，玩家必须利用尸体来解开谜题。",
        "该项目是我在 12周内完成的 Final Year Project（FYP）。",
        "我在项目中担任唯一的游戏程序员。"
      ],
      "jp": [
        "Virtual Escape は2Dパズルプラットフォーマーゲームです。プレイヤーは死体使ってパズルを解くのです。",
        "このプロジェクトは、12週間で完成させた私の Final Year Project（FYP）です。",
        "私は唯一のゲームプログラマーとして、",
        "コードベース全体の設計・実装・最適化を担当しました。"
      ],
      "hant": [
        "Virtual Escape 是一款2D解謎平台遊戲，玩家必須利用屍體來解開謎題。",
        "該專案是我在 12 週內完成的 Final Year Project（FYP）。",
        "我在專案中擔任唯一的遊戲程式設計師。"
      ]
    },
    "tasks": {
      "en": [
        "Responsible for managing the project",
        "Responsible for developing the whole codebase",
        "Created all User Interface(UI) including Dialogue, PauseMenu, etc.",
        "Visual Effects Design: Lighting, PostProcessing, ParticleSystem, etc.",
        "Code-based Cutscene & Animation",
        "Others: SaveSystem, EventSystem, CameraMovement in Math, etc."
      ],
      "zh": [
        "负责项目管理",
        "负责整个代码架构的开发",
        "制作所有用户界面(UI)，包括对话系统、暂停菜单等",
        "视觉效果设计：光照、后处理、粒子系统等",
        "基于代码的过场动画与角色动画",
        "其他：存档系统、事件系统、基于数学的摄像机控制等"
      ],
      "jp": [
        "プロジェクト管理全般",
        "コードベース全体の設計・開発",
        "ユーザーインターフェース(UI) の作成",
        "ビジュアルエフェクト設計：ライティング、ポストプロセッシング等",
        "コードによるカットシーン・アニメーション",
        "その他：セーブシステム、イベントシステム、カメラ制御等"
      ],
      "hant": [
        "負責專案管理",
        "負責整個程式碼架構的開發",
        "製作所有使用者介面(UI)，包括對話系統、暫停選單等",
        "視覺效果設計：光照、後處理、粒子系統等",
        "基於程式碼的過場動畫與角色動畫",
        "其他：存檔系統、事件系統、基於數學的攝影機控制等"
      ]
    },
    "note": {
      "en": "This project codebase follows Singleton, Abstract Factory, Observer, Dependency Injection etc. It follows principles like SOLID, MVP etc. as well. Due to Time Constraints, some parts have been hard-coded to meet the deadline. Improvements can be made if I have had more time.",
      "zh": "本项目的代码架构采用了 Singleton、Abstract Factory、Observer、Dependency Injection 等设计模式。同时也遵循了 SOLID 原则、MVP 架构等软件设计理念。由于时间限制，部分内容为了赶进度而采用了硬编码方式实现。如果有更多时间，该项目仍有进一步优化与改进的空间。",
      "jp": "本プロジェクトでは、Singleton、Abstract Factory、Observer、Dependency Injectionなどのデザインパターンを適用しています。さらに、SOLID原則、MVPアーキテクチャなどのソフトウェア設計原則に従い、保守性・拡張性の高いコードを構築しました。限られた開発期間の中で、一部は進捗優先でハードコーディングしていますが、時間があればさらなる改善・最適化が可能です。",
      "hant": "本專案的程式碼架構採用了 Singleton、Abstract Factory、Observer、Dependency Injection 等設計模式。同時也遵循了 SOLID 原則、MVP 架構等軟體設計理念。由於時間限制，部分內容為了趕進度而採用了硬編碼方式實現。如果有更多時間，該專案仍有進一步優化與改進的空間。"
    },
    "cover": {
      "v": "media/ve_Gameplay.mp4",
      "d": {
        "en": "This shows the core gameplay of the project, where the player uses corpses to solve puzzles. The game takes many references from Persona 5 Royal, especially in the UI design.",
        "zh": "这里展示了项目的核心玩法，玩家需要利用尸体来解谜。本游戏在很多方面参考了《女神异闻录5 皇家版》，尤其是在 UI 设计上。",
        "jp": "これはプロジェクトのコアゲームプレイを示しています。プレイヤーは遺体を使ってパズルを解きます。ゲームは特にUIデザインにおいて『ペルソナ5 ロイヤル』から多くの要素を参考にしています。",
        "hant": "這裡展示了專案的核心玩法，玩家需要利用屍體來解謎。本遊戲在很多方面參考了《女神異聞錄5 皇家版》，尤其是在 UI 設計上。"
      }
    },
    "chapters": [
      {
        "name": {
          "en": "Play",
          "zh": "玩法",
          "jp": "遊び",
          "hant": "玩法"
        },
        "items": [
          {
            "t": {
              "en": "Things that react",
              "zh": "会反应的物件",
              "jp": "反応するオブジェクト",
              "hant": "會反應的物件"
            },
            "v": "media/ve_TriggerObject.mp4",
            "d": {
              "en": "TriggerObjects are part of the core system. Instead of using Unity’s OnTriggerEnter directly, TriggerObjects provide a more flexible approach, since they inherit from an abstract class and are easier to manage and track.",
              "zh": "TriggerObjects 是核心系统的一部分。相比直接使用 Unity 的 OnTriggerEnter，TriggerObjects 提供了更灵活的方式，因为它们继承自Abstract Class，更易于管理和追踪。",
              "jp": "TriggerObjects はコアシステムの一部です。 Unity の OnTriggerEnter を直接使用する代わりに、TriggerObjects はより柔軟な方法を提供します。抽象クラスを継承しているため、管理や追跡が容易です。",
              "hant": "TriggerObjects 是核心系統的一部分。相比直接使用 Unity 的 OnTriggerEnter，TriggerObjects 提供了更靈活的方式，因為它們繼承自Abstract Class，更易於管理和追蹤。"
            }
          },
          {
            "t": {
              "en": "The camera finds its view",
              "zh": "镜头自己找视角",
              "jp": "カメラが画角を探す",
              "hant": "鏡頭自己找視角"
            },
            "v": "media/ve_CameraMovement.mp4",
            "d": {
              "en": "Camera movement is handled by adjusting the camera’s size and position. By calculating relative positions, the camera finds a suitable view for each level.",
              "zh": "镜头移动通过调整摄像机的大小和位置来实现。通过计算相对位置，摄像机会为当前关卡找到合适的视角。",
              "jp": "カメラの移動は、カメラのサイズと位置を調整することで実現されます。相対位置を計算することで、各レベルに適した視点をカメラが見つけます。",
              "hant": "鏡頭移動透過調整攝影機的大小和位置來實現。透過計算相對位置，攝影機會為當前關卡找到合適的視角。"
            }
          },
          {
            "t": {
              "en": "Cutscenes, written in code",
              "zh": "用代码写过场",
              "jp": "コードで書くカットシーン",
              "hant": "用程式碼寫過場"
            },
            "v": "media/ve_WalkInCutscene.mp4",
            "d": {
              "en": "Cutscenes are implemented through code. By using a predefined linked-list sequence system for each level, many events can be set up before the gameplay starts.",
              "zh": "过场动画通过代码实现。通过为每个关卡使用预先定义的链表式序列系统，可以在游戏开始前设置大量事件。",
              "jp": "カットシーンはコードで実装されています。各レベルに対して事前定義されたリンクリスト式Sequenceを使用することで、ゲーム開始前に多くのイベントを設定できます。",
              "hant": "過場動畫透過程式碼實現。透過為每個關卡使用預先定義的連結串列式序列系統，可以在遊戲開始前設定大量事件。"
            }
          }
        ]
      },
      {
        "name": {
          "en": "Levels",
          "zh": "关卡",
          "jp": "レベル",
          "hant": "關卡"
        },
        "items": [
          {
            "t": {
              "en": "Level 1",
              "zh": "第一关",
              "jp": "レベル1",
              "hant": "第一關"
            },
            "i": "media/ve_level1.webp",
            "d": {
              "en": "The layout I designed for Level 1.",
              "zh": "我为第一关设计的关卡布局。",
              "jp": "私が設計したレベル1のレイアウト。",
              "hant": "我為第一關設計的關卡布局。"
            }
          },
          {
            "t": {
              "en": "Level 2",
              "zh": "第二关",
              "jp": "レベル2",
              "hant": "第二關"
            },
            "i": "media/ve_level2.webp",
            "d": {
              "en": "The layout I designed for Level 2.",
              "zh": "我为第二关设计的关卡布局。",
              "jp": "私が設計したレベル2のレイアウト。",
              "hant": "我為第二關設計的關卡布局。"
            }
          },
          {
            "t": {
              "en": "Level 3",
              "zh": "第三关",
              "jp": "レベル3",
              "hant": "第三關"
            },
            "i": "media/ve_level3.webp",
            "d": {
              "en": "The layout I designed for Level 3. There are more levels, but they can’t all be shown here.",
              "zh": "我为第三关设计的关卡布局。还有更多关卡，但无法全部在这里展示。",
              "jp": "私が設計したレベル3のレイアウト。他にも多くのレベルがありますが、ここではすべて表示できません。",
              "hant": "我為第三關設計的關卡布局。還有更多關卡，但無法全部在這裡展示。"
            }
          }
        ]
      },
      {
        "name": {
          "en": "UI",
          "zh": "UI",
          "jp": "UI",
          "hant": "UI"
        },
        "items": [
          {
            "t": {
              "en": "Main menu",
              "zh": "主菜单",
              "jp": "メインメニュー",
              "hant": "主選單"
            },
            "i": "media/ve_MainMenu.webp",
            "d": {
              "en": "This is the game’s main menu, featuring buttons with different functions. By placing it in a 3D space with environmental lighting and post-processing effects, it achieves a stronger visual result.",
              "zh": "这是游戏的主菜单，包含具有不同功能的按钮。通过将其放置在 3D 空间中，并结合环境光与后期处理效果，可以获得更好的视觉表现。",
              "jp": "これはゲームのメインメニューで、さまざまな機能を持つボタンが配置されています。 3D空間に配置し、環境光やポストプロセス効果を加えることで、より良いビジュアル結果を得られます。",
              "hant": "這是遊戲的主選單，包含具有不同功能的按鈕。透過將其放置在 3D 空間中，並結合環境光與後期處理效果，可以獲得更好的視覺表現。"
            }
          },
          {
            "t": {
              "en": "Level select",
              "zh": "选关",
              "jp": "ステージ選択",
              "hant": "選關"
            },
            "i": "media/ve_LevelSelection.webp",
            "d": {
              "en": "The level selection panel allows players to save their progress. This is stored in a static class, which avoids the time needed to connect to a server.",
              "zh": "关卡选择面板允许玩家保存游戏进度。这些数据存储在一个静态类中，从而避免连接服务器所花费的时间。",
              "jp": "レベル選択パネルは、プレイヤーが進行状況を保存できるようにします。これはStaticクラスに保存され、サーバーへ接続せずに時間を節約できます。",
              "hant": "關卡選擇面板允許玩家儲存遊戲進度。這些資料儲存在一個靜態類中，從而避免連線伺服器所花費的時間。"
            }
          },
          {
            "t": {
              "en": "Settings",
              "zh": "设置",
              "jp": "設定",
              "hant": "設定"
            },
            "i": "media/ve_Settings.webp",
            "d": {
              "en": "These are the game settings. More options are available and will be introduced later. The settings data is stored using ScriptableObjects to keep runtime records.",
              "zh": "这些是游戏的设置选项。之后还会加入更多内容。设置数据使用 ScriptableObject 进行存储，以便在运行时记录。",
              "jp": "これはゲームの設定です。さらに多くのオプションがあり、後で紹介されます。設定データは ScriptableObject を使って保存され、ランタイムで記録されます。",
              "hant": "這些是遊戲的設定選項。之後還會加入更多內容。設定資料使用 ScriptableObject 進行儲存，以便在執行時記錄。"
            }
          },
          {
            "t": {
              "en": "More options",
              "zh": "更多选项",
              "jp": "詳細オプション",
              "hant": "更多選項"
            },
            "i": "media/ve_MoreOptions.webp",
            "d": {
              "en": "Players have more control over the game, such as changing key bindings. Text speed can also be adjusted since this game focuses heavily on UI. There are also some smaller options for players to customize.",
              "zh": "玩家可以对游戏进行更多控制，例如修改按键绑定。由于本游戏同样注重 UI，文本显示速度也可以调整。此外，还有一些细节选项供玩家自行决定。",
              "jp": "プレイヤーはキー設定の変更など、ゲームをより細かく制御できます。 UIに重点を置いたゲームのため、テキスト速度も調整可能です。その他、プレイヤーが選択できる細かい設定もあります。",
              "hant": "玩家可以對遊戲進行更多控制，例如修改按鍵繫結。由於本遊戲同樣注重 UI，文字顯示速度也可以調整。此外，還有一些細節選項供玩家自行決定。"
            }
          },
          {
            "t": {
              "en": "Pause menu",
              "zh": "暂停菜单",
              "jp": "ポーズメニュー",
              "hant": "暫停選單"
            },
            "v": "media/ve_PauseMenu.mp4",
            "d": {
              "en": "The pause menu is created using animations when the player presses the pause button.",
              "zh": "当玩家按下暂停键时，暂停菜单会通过动画形式呈现。",
              "jp": "Pausedメニューは、Escボタンを押したときにアニメーションで表示されます。",
              "hant": "當玩家按下暫停鍵時，暫停選單會透過動畫形式呈現。"
            }
          }
        ]
      },
      {
        "name": {
          "en": "Code",
          "zh": "代码",
          "jp": "コード",
          "hant": "程式碼"
        },
        "items": [
          {
            "t": {
              "en": "GameSceneManager",
              "zh": "GameSceneManager",
              "jp": "GameSceneManager",
              "hant": "GameSceneManager"
            },
            "i": "media/ve_GameSceneManager.webp",
            "d": {
              "en": "All scripts go through the GameSceneManager. Whenever one script needs to call another, it does so through the GameSceneManager. At the same time, all functions follow a rule of only updating when the player provides input. The Update function is avoided, as it often consumes unnecessary memory.",
              "zh": "所有脚本都需要通过 GameSceneManager。当一个脚本需要调用另一个脚本时，必须先通过 GameSceneManager。同时，所有函数都遵循只有在玩家输入时才更新的原则。尽量避免使用 Update 函数，因为它通常会消耗不必要的内存。",
              "jp": "すべてのスクリプトは GameSceneManager を経由します。スクリプトが他のスクリプトを呼び出す場合、必ず GameSceneManager 経由で行います。同時に、すべての関数はプレイヤー入力があった場合のみ更新されるルールに従います。多くの場合、不要なメモリを消費するため、Update 関数の使用は避けております。",
              "hant": "所有腳本都需要透過 GameSceneManager。當一個腳本需要呼叫另一個腳本時，必須先透過 GameSceneManager。同時，所有函式都遵循只有在玩家輸入時才更新的原則。儘量避免使用 Update 函式，因為它通常會消耗不必要的記憶體。"
            }
          },
          {
            "t": {
              "en": "GameEventManager",
              "zh": "GameEventManager",
              "jp": "GameEventManager",
              "hant": "GameEventManager"
            },
            "i": "media/ve_GameEventManager.webp",
            "d": {
              "en": "There are many elements in a scene that may need to respond at the same time. The Game Events Manager provides better control over these events. Any object that needs to react must listen for specific events. When an event is triggered, all listeners respond simultaneously.",
              "zh": "在一个场景中，可能会有多个对象需要同时检测并响应行为。 Game Events Manager 可以更好地管理这些事件。任何需要作出反应的对象都必须监听对应事件。当事件被触发时，所有监听者将同时执行动作。",
              "jp": "シーン内では、同時に複数の要素がアクションをチェックする必要があります。 Game Events Manager は、これらのイベントをより良く管理できます。反応する必要のあるオブジェクトは、特定のイベントをリッスンする必要があります。イベントがトリガーされると、すべてのリスナーが同時に動作します。",
              "hant": "在一個場景中，可能會有多個物件需要同時檢測並響應行為。 Game Events Manager 可以更好地管理這些事件。任何需要作出反應的物件都必須監聽對應事件。當事件被觸發時，所有監聽者將同時執行動作。"
            }
          },
          {
            "t": {
              "en": "GameEventInfo",
              "zh": "GameEventInfo",
              "jp": "GameEventInfo",
              "hant": "GameEventInfo"
            },
            "i": "media/ve_GameEventInfo.webp",
            "d": {
              "en": "Since there are multiple levels, EventInfo helps determine which events should occur in each level. This reduces the workload for developers when designing stages.",
              "zh": "由于存在多个关卡，EventInfo 可以帮助决定哪些事件应该在对应关卡中发生。这能减少开发者在设计关卡时的工作量。",
              "jp": "複数のレベルがあるため、EventInfo はどのイベントがどのレベルで発生するかを判断するのに役立ちます。これにより、開発者がレベルを設計する際の作業負荷が軽減されます。",
              "hant": "由於存在多個關卡，EventInfo 可以幫助決定哪些事件應該在對應關卡中發生。這能減少開發者在設計關卡時的工作量。"
            }
          },
          {
            "t": {
              "en": "Sequence",
              "zh": "Sequence",
              "jp": "Sequence",
              "hant": "Sequence"
            },
            "i": "media/ve_SequenceAbstract.webp",
            "d": {
              "en": "This is the abstract Sequence class, which only contains Execute and Finished functions.",
              "zh": "这是 Sequence的Abstract Class，只包含 Execute 和 Finished 两个函数。",
              "jp": "これは抽象的な Sequence クラスで、Execute と Finished 関数のみを含みます。",
              "hant": "這是 Sequence的Abstract Class，只包含 Execute 和 Finished 兩個函式。"
            }
          },
          {
            "t": {
              "en": "DialogueSequence",
              "zh": "DialogueSequence",
              "jp": "DialogueSequence",
              "hant": "DialogueSequence"
            },
            "i": "media/ve_DialogueSequence.webp",
            "d": {
              "en": "This is an example of a sequence, such as dialogue. There are others, like lighting control and level text animations. Each sequence script only contains its own functions. The Execute function starts from the beginning, and before the sequence finishes, player input can move to the next dialogue using a pointer in a list that links to the next dialogue box which is the next sequence script.",
              "zh": "这是一个Sequence的示例，例如对话。还有其他类型，比如灯光控制和关卡文字动画。每个Sequence脚本只包含自身相关的函数。 Execute 函数会从开头执行，在Sequence结束之前，玩家可以通过输入，根据链表中的Pointer跳转到下一个对话框，也就是下一个Sequence脚本。",
              "jp": "これはSequenceの例で、例えば会話です。他にも、照明制御やレベルテキストのアニメーションなどがあります。各Sequenceスクリプトは自身の関数のみを保持します。 Execute 関数は最初から開始し、Sequenceが終了する前にプレイヤー入力により、リスト内のポインタを使って次のダイアログボックスに移動できます。これは次のSequenceスクリプトでもあります。",
              "hant": "這是一個Sequence的示例，例如對話。還有其他型別，比如燈光控制和關卡文字動畫。每個Sequence腳本只包含自身相關的函式。 Execute 函式會從開頭執行，在Sequence結束之前，玩家可以透過輸入，根據連結串列中的Pointer跳轉到下一個對話方塊，也就是下一個Sequence腳本。"
            }
          },
          {
            "t": {
              "en": "Director",
              "zh": "Director",
              "jp": "Director",
              "hant": "Director"
            },
            "i": "media/ve_Director.webp",
            "d": {
              "en": "The Director script runs sequences and TriggerObjects. By checking the sequence status, it pauses execution until the current sequence finishes, up to the final one. For TriggerObjects, it removes any that have already been triggered along with their sequences.",
              "zh": "Director 脚本负责执行Sequence和 TriggerObjects。通过检测Sequence状态，它会暂停流程直到当前Sequence结束，直到最后一个Sequence完成。对于 TriggerObjects，它会移除所有已经被触发过的对象。",
              "jp": "Director は、Sequenceと TriggerObjects を実行します。 Sequenceの状態を確認し、現在のSequenceが終了するまで処理を一時停止します。最後のSequenceまで同様です。 TriggerObjects に関しては、すでにトリガーされたオブジェクトを削除します。",
              "hant": "Director 腳本負責執行Sequence和 TriggerObjects。透過檢測Sequence狀態，它會暫停流程直到當前Sequence結束，直到最後一個Sequence完成。對於 TriggerObjects，它會移除所有已經被觸發過的物件。"
            }
          },
          {
            "t": {
              "en": "Obstacle",
              "zh": "Obstacle",
              "jp": "Obstacle",
              "hant": "Obstacle"
            },
            "i": "media/ve_Obstacle.webp",
            "d": {
              "en": "This is the abstract Obstacle script. Since obstacles often trigger events in the game, this serves as an important base class.",
              "zh": "这是 Obstacle 的Abstract Class。由于游戏中障碍物经常会触发事件，因此这是一个非常重要的基类。",
              "jp": "これは抽象的な Obstacle スクリプトです。ゲーム内でObstacleはイベントを頻繁にトリガーするため、重要な基底クラスとなります。",
              "hant": "這是 Obstacle 的Abstract Class。由於遊戲中障礙物經常會觸發事件，因此這是一個非常重要的基類。"
            }
          },
          {
            "t": {
              "en": "FlameThrowerBase",
              "zh": "FlameThrowerBase",
              "jp": "FlameThrowerBase",
              "hant": "FlameThrowerBase"
            },
            "i": "media/ve_ObstacleSample.webp",
            "d": {
              "en": "An example of an obstacle is FlameThrowerBase. This can trigger a 'Destroy Corpse' event to remove the corpse.",
              "zh": "FlameThrowerBase 是一个Obstacle的示例。它可以触发“Destroy Corpse”事件来销毁尸体。",
              "jp": "Obstacleの例として FlameThrowerBase があります。これは『Destroy Corpse』イベントをトリガーして、遺体を消去することができます。",
              "hant": "FlameThrowerBase 是一個Obstacle的示例。它可以觸發“Destroy Corpse”事件來銷燬屍體。"
            }
          },
          {
            "t": {
              "en": "SaveSystem",
              "zh": "SaveSystem",
              "jp": "SaveSystem",
              "hant": "SaveSystem"
            },
            "i": "media/ve_SaveSystem.webp",
            "d": {
              "en": "The save system records the player’s position, since checkpoints are an important part of solving puzzles in the gameplay.",
              "zh": "存档系统用于记录玩家的位置，因为检查点是解谜玩法中的一个重要组成部分。",
              "jp": "セーブシステムはプレイヤーの位置を記録します。チェックポイントはパズルを解く上で重要な要素だからです。",
              "hant": "存檔系統用於記錄玩家的位置，因為檢查點是解謎玩法中的一個重要組成部分。"
            }
          }
        ]
      }
    ]
  },
  "axeras": {
    "title": "AXERAS",
    "links": [
      {
        "n": "Steam",
        "href": "https://store.steampowered.com/app/3873770/AXERAS/",
        "t": {
          "en": "See it on Steam",
          "zh": "在 Steam 上看",
          "jp": "Steam で見る",
          "hant": "在 Steam 上看"
        }
      }
    ],
    "lead": {
      "en": [
        "AXERAS is a turn-based tactical military SRPG developed by Inverse Atelier.",
        "This project is heavily relying on AI movement where GOAP is implemented."
      ],
      "zh": [
        "AXERAS 是一款由Inverse Atelier开发的回合制战术军事类 SRPG。",
        "本项目高度依赖 AI 行动系统，并且依靠 GOAP来完成基本的AI指令。"
      ],
      "jp": [
        "AXERAS は、Inverse Atelierが開発しているターン制タクティカル・ミリタリー系SRPGです。",
        "本プロジェクトでは GOAP を実装して、AIの行動ロジックが中核となっております。"
      ],
      "hant": [
        "AXERAS 是一款由Inverse Atelier開發的回合制戰術軍事類 SRPG。",
        "本專案高度依賴 AI 行動系統，並且依靠 GOAP來完成基本的AI指令。"
      ]
    },
    "tasks": {
      "en": [
        "Responsible for developing AI target-selection logic",
        "Refactored existing Scripts",
        "Built flexible UI windows",
        "Created flexible AI control functions",
        "Created function to change Appearance Data for different models",
        "Others: Voice-lines scripts/ Debugging/ Translation etc."
      ],
      "zh": [
        "负责开发 AI 目标选择逻辑",
        "重构现有脚本",
        "构建灵活的 UI 窗口系统",
        "创建灵活的 AI 控制函数",
        "创建用于更换不同模型外观数据的功能",
        "其他：语音脚本 / 调试 / 翻译等"
      ],
      "jp": [
        "AIのターゲット選択ロジックの開発を担当",
        "既存スクリプトのリファクタリング",
        "柔軟性の高いUIウィンドウの構築",
        "柔軟性の高いAI制御関数の作成",
        "各モデルに対応した外観データ切り替え機能の実装",
        "その他：ボイス関連スクリプト作成 / デバッグ / 翻訳など"
      ],
      "hant": [
        "負責開發 AI 目標選擇邏輯",
        "重構現有腳本",
        "構建靈活的 UI 視窗系統",
        "建立靈活的 AI 控制函式",
        "建立用於更換不同模型外觀資料的功能",
        "其他：語音腳本 / 除錯 / 翻譯等"
      ]
    },
    "note": {
      "en": "I cannot share original works here due to contract issue. Below are summarized version.",
      "zh": "由于合约限制，我无法在此展示原始内容。以下为总结版本。",
      "jp": "契約上の理由により、原作業物を公開することはできません。以下は内容を要約したものです。",
      "hant": "由於合約限制，我無法在此展示原始內容。以下為總結版本。"
    },
    "cover": {
      "i": "media/axeras.jpg"
    },
    "chapters": [
      {
        "name": {
          "en": "Enemy AI",
          "zh": "敌方 AI",
          "jp": "敵 AI",
          "hant": "敵方 AI"
        },
        "items": [
          {
            "t": {
              "en": "What the AI can choose",
              "zh": "AI 能选什么",
              "jp": "AI の選択肢",
              "hant": "AI 能選什麼"
            },
            "i": "media/ax_ActionGoalList.webp",
            "d": {
              "en": "A list I created for AI target selection, including attacking the player, covering teammates, and more.",
              "zh": "我制作的一个用于 AI 目标选择的列表，包括攻击玩家、掩护队友等行为。",
              "jp": "AIのターゲット選択用に作成したリストで、プレイヤーへの攻撃、味方の援護などを含んでいます。",
              "hant": "我製作的一個用於 AI 目標選擇的列表，包括攻擊玩家、掩護隊友等行為。"
            }
          },
          {
            "t": {
              "en": "Scoring a target",
              "zh": "给目标打分",
              "jp": "ターゲットの採点",
              "hant": "給目標打分"
            },
            "i": "media/ax_ActionGoalParam.webp",
            "d": {
              "en": "A scored parameter passed from Objective into ActionGoal, used by the logic chain to decide the next action. These are user-defined parameters, meaning the class can store different data depending on the situation.",
              "zh": "一个从 Objective 传递到 ActionGoal 的评分参数，用于逻辑链中决定下一步行动。这些是用户自定义参数，意味着该类可以根据不同情况存储不同的数据。",
              "jp": "Objective から ActionGoal に渡されるスコア付きパラメータで、ロジックチェーンが次の行動を決定するために使用されます。これらはユーザー定義パラメータであり、状況に応じてクラス内に異なるデータを持たせることができます。",
              "hant": "一個從 Objective 傳遞到 ActionGoal 的評分引數，用於邏輯鏈中決定下一步行動。這些是使用者自定義引數，意味著該類可以根據不同情況儲存不同的資料。"
            }
          },
          {
            "t": {
              "en": "ActionGoal",
              "zh": "ActionGoal",
              "jp": "ActionGoal",
              "hant": "ActionGoal"
            },
            "i": "media/ax_ActionGoalCode.webp",
            "d": {
              "en": "In GOAP, ActionGoal represents the final action to be executed. Since there are multiple runs, it also includes the core AI logic. There are preview scripts, but since I didn’t create them, I can’t show them here. By returning 'FireAction' as an IEnumerator to the preview, the AI can wait until the action is completed.",
              "zh": "在 GOAP 中，ActionGoal 代表最终要执行的动作。由于存在多次运行，它也包含了核心 AI 逻辑。其中有一些预览脚本，因为不是我创建的，所以无法在这里展示。通过向预览返回 'FireAction' 作为 IEnumerator，AI 可以等待动作执行完成。",
              "jp": "GOAP において、ActionGoal は最終的に実行される行動を表します。複数回の実行があるため、AIのコアロジックも含まれています。一部にプレビュースクリプトがありますが、私が作成したものではないため、ここでは公開できません。プレビュー側に 'FireAction' を IEnumerator として返すことで、AIは行動の完了を待機できます。",
              "hant": "在 GOAP 中，ActionGoal 代表最終要執行的動作。由於存在多次執行，它也包含了核心 AI 邏輯。其中有一些預覽腳本，因為不是我建立的，所以無法在這裡展示。透過向預覽返回 'FireAction' 作為 IEnumerator，AI 可以等待動作執行完成。"
            }
          }
        ]
      },
      {
        "name": {
          "en": "Looks",
          "zh": "外观",
          "jp": "外見",
          "hant": "外觀"
        },
        "items": [
          {
            "t": {
              "en": "Appearance data",
              "zh": "外观数据",
              "jp": "外見データ",
              "hant": "外觀資料"
            },
            "i": "media/ax_AppearanceDataList.webp",
            "d": {
              "en": "A list I created for modifying model appearance data.",
              "zh": "我制作的一个用于修改模型外观数据的列表。",
              "jp": "モデルの外観データを変更するために作成したリストです。",
              "hant": "我製作的一個用於修改模型外觀資料的列表。"
            }
          },
          {
            "t": {
              "en": "Swapping materials",
              "zh": "切换材质",
              "jp": "マテリアルの切り替え",
              "hant": "切換材質"
            },
            "i": "media/ax_AppearanceDataCode.webp",
            "d": {
              "en": "This function is used to change model materials. Since there are multiple models, I first look for the visual controller for them. By retrieving their renderers, different materials are assigned based on the controller type. Materials are predefined by developers according to faction.",
              "zh": "这个函数用于更换模型材质。由于存在多个模型，我会先查找它们的视觉控制器。通过获取它们的渲染器，根据控制器类型分配不同的材质。材质由开发者根据阵营预先定义。",
              "jp": "この関数はモデルのマテリアルを変更するためのものです。複数のモデルがあるため、まずビジュアルコントローラーを探します。レンダラーを取得し、コントローラーの種類に応じて異なるマテリアルを割り当てます。マテリアルは陣営ごとに開発側で事前定義されています。",
              "hant": "這個函式用於更換模型材質。由於存在多個模型，我會先查詢它們的視覺控制器。透過獲取它們的渲染器，根據控制器型別分配不同的材質。材質由開發者根據陣營預先定義。"
            }
          },
          {
            "t": {
              "en": "The result",
              "zh": "结果",
              "jp": "結果",
              "hant": "結果"
            },
            "i": "media/ax_MaterialChanged.webp",
            "d": {
              "en": "A rough result showing materials changing based on faction. The change happens automatically at runtime.",
              "zh": "基于阵营自动切换材质的初步效果展示。该变化会在运行时自动进行。",
              "jp": "陣営に基づいてマテリアルが自動的に切り替わる途中結果の例です。実行時に自動で変更されます。",
              "hant": "基於陣營自動切換材質的初步效果展示。該變化會在執行時自動進行。"
            }
          }
        ]
      },
      {
        "name": {
          "en": "UI",
          "zh": "UI",
          "jp": "UI",
          "hant": "UI"
        },
        "items": [
          {
            "t": {
              "en": "Tutorial window",
              "zh": "教程窗口",
              "jp": "チュートリアル画面",
              "hant": "教程視窗"
            },
            "i": "media/ax_UIworks.webp",
            "d": {
              "en": "This is the interface created for the tutorial. The content and size are flexible, giving designers more control. It is built using Scriptable Objects and only updates when the player provides input.",
              "zh": "这是为教程系统制作的界面。内容和大小都具有灵活性，给予设计师更多控制权。它基于 Scriptable Object 制作，并且只会在玩家输入时更新。",
              "jp": "チュートリアル用に作成したインターフェースです。内容やサイズは柔軟に変更でき、デザイナーが制御しやすい構成になっています。 Scriptable Object を使用して作成されており、プレイヤーが入力した時のみ更新されます。",
              "hant": "這是為教程系統製作的介面。內容和大小都具有靈活性，給予設計師更多控制權。它基於 Scriptable Object 製作，並且只會在玩家輸入時更新。"
            }
          },
          {
            "t": {
              "en": "Main menu",
              "zh": "主菜单",
              "jp": "メインメニュー",
              "hant": "主選單"
            },
            "v": "media/ax_MainMenu.mp4",
            "d": {
              "en": "This is the final result for the Main Menu. All animations are done through code.",
              "zh": "这是主菜单的最终效果。所有动画都是通过代码实现的。",
              "jp": "メインメニューの最終結果です。すべてのアニメーションはコードで実装しています。",
              "hant": "這是主選單的最終效果。所有動畫都是透過程式碼實現的。"
            }
          },
          {
            "t": {
              "en": "Main menu, the code",
              "zh": "主菜单的代码",
              "jp": "メインメニューのコード",
              "hant": "主選單的程式碼"
            },
            "i": "media/ax_HoverEffect.webp",
            "d": {
              "en": "This is the code used to create the Main Menu animations. It uses interfaces as references. Actions are determined based on pointer events.",
              "zh": "这是实现主菜单动画的代码。它使用接口作为引用。根据指针事件来判断执行的操作。",
              "jp": "メインメニューのアニメーションを実現するためのコードです。インターフェースを参照として使用しています。ポインターイベントに基づいて処理を分岐させています。",
              "hant": "這是實現主選單動畫的程式碼。它使用介面作為引用。根據指標事件來判斷執行的操作。"
            }
          },
          {
            "t": {
              "en": "Result screen",
              "zh": "结算画面",
              "jp": "リザルト画面",
              "hant": "結算畫面"
            },
            "v": "media/ax_ResultScreenVideo.mp4",
            "d": {
              "en": "This is the final result for the Result Screen. All animations are also done through code.",
              "zh": "这是结果界面的最终效果。所有动画同样都是通过代码实现的。",
              "jp": "結果画面です。こちらもすべてのアニメーションはコードで実装しています。",
              "hant": "這是結果介面的最終效果。所有動畫同樣都是透過程式碼實現的。"
            }
          },
          {
            "t": {
              "en": "Result screen, the sequence",
              "zh": "结算画面的流程",
              "jp": "リザルト画面の流れ",
              "hant": "結算畫面的流程"
            },
            "i": "media/ax_ResultScreen.webp",
            "d": {
              "en": "This is the animation sequence for the Result Screen. It uses the WaitUntil function to wait for a signal indicating that the animation has finished.",
              "zh": "这是结果界面的动画流程。它使用 WaitUntil 函数来等待动画完成的信号。",
              "jp": "結果画面のアニメーションシーケンスです。 WaitUntil 関数を使用して、アニメーション完了のシグナルを待機しています。",
              "hant": "這是結果介面的動畫流程。它使用 WaitUntil 函式來等待動畫完成的訊號。"
            }
          },
          {
            "t": {
              "en": "Result screen, the motion",
              "zh": "结算画面的动画",
              "jp": "リザルト画面の動き",
              "hant": "結算畫面的動畫"
            },
            "i": "media/ax_UnitResultText.webp",
            "d": {
              "en": "This is the exact animation code. Everything is handled through code by calculating relative positions to produce the animations.",
              "zh": "这是具体的动画实现代码。所有内容都通过代码处理，通过计算相对位置来实现动画效果。",
              "jp": "具体的なアニメーション実装コードです。すべてコードで処理されており、相対位置を計算してアニメーションを実現しています。",
              "hant": "這是具體的動畫實現程式碼。所有內容都透過程式碼處理，透過計算相對位置來實現動畫效果。"
            }
          }
        ]
      }
    ]
  }
};
