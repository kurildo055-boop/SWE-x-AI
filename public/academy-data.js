// AI Engineer Academy content — 8 career paths, Bangla + English.
// Each path: what it is, where it is used, future outlook, skills,
// an A-Z roadmap (phases with checkable steps), project ideas, and how to
// integrate the skill into real software.
window.ACADEMY = [
{
  id:'ml', icon:'📊',
  title:{en:'Machine Learning (ML) Engineer', bn:'Machine Learning (ML) Engineer'},
  what:{en:'Builds models that learn patterns from data to predict outcomes — prices, churn, fraud, recommendations.', bn:'Data theke pattern shikhe prediction kore emon model banay — price, churn, fraud, recommendation.'},
  where:{en:'E-commerce recommendations, banking fraud detection, demand forecasting, dynamic pricing, customer churn prediction.', bn:'E-commerce recommendation, bank fraud detection, demand forecasting, dynamic pricing, customer churn prediction.'},
  future:{en:'Every data-driven product needs ML. Demand keeps growing as companies move from dashboards to automated decisions; tabular ML + MLOps skills are especially employable.', bn:'Data-driven product manei ML lagbe. Dashboard theke automated decision e jawar karone demand barche; tabular ML + MLOps skill er job market strong.'},
  skills:['Python','NumPy','Pandas','Scikit-learn','SQL','Statistics','XGBoost / LightGBM','Matplotlib'],
  roadmap:[
    {phase:{en:'Phase 1 — Foundations',bn:'Phase 1 — Foundation'}, steps:[
      {en:'Python fluency: functions, OOP, virtualenv, Jupyter',bn:'Python fluency: function, OOP, virtualenv, Jupyter'},
      {en:'Math essentials: linear algebra, probability, statistics',bn:'Math essentials: linear algebra, probability, statistics'},
      {en:'NumPy + Pandas: cleaning, joining, grouping real datasets',bn:'NumPy + Pandas: real dataset clean, join, group kora'},
      {en:'SQL: SELECT, JOIN, GROUP BY, window functions',bn:'SQL: SELECT, JOIN, GROUP BY, window function'}]},
    {phase:{en:'Phase 2 — Core ML',bn:'Phase 2 — Core ML'}, steps:[
      {en:'Regression, classification, clustering with Scikit-learn',bn:'Scikit-learn diye regression, classification, clustering'},
      {en:'Train/test split, cross-validation, metrics (accuracy, F1, ROC-AUC, RMSE)',bn:'Train/test split, cross-validation, metrics (accuracy, F1, ROC-AUC, RMSE)'},
      {en:'Feature engineering + pipelines (ColumnTransformer)',bn:'Feature engineering + pipeline (ColumnTransformer)'},
      {en:'Tree ensembles: Random Forest, XGBoost, LightGBM + tuning',bn:'Tree ensemble: Random Forest, XGBoost, LightGBM + tuning'}]},
    {phase:{en:'Phase 3 — Production',bn:'Phase 3 — Production'}, steps:[
      {en:'Serve a model with FastAPI + Docker',bn:'FastAPI + Docker diye model serve kora'},
      {en:'Experiment tracking with MLflow',bn:'MLflow diye experiment tracking'},
      {en:'Monitoring: data drift, model performance alerts',bn:'Monitoring: data drift, model performance alert'}]}],
  projects:[
    {en:'House price predictor with a web form + API',bn:'Web form + API shoho house price predictor'},
    {en:'Customer churn model for a telecom dataset',bn:'Telecom dataset e customer churn model'},
    {en:'Movie recommender (collaborative filtering)',bn:'Movie recommender (collaborative filtering)'},
    {en:'Credit-card fraud detection with imbalanced data handling',bn:'Imbalanced data handle kore credit-card fraud detection'}],
  integration:{en:'Train offline → save model (joblib/ONNX) → expose a FastAPI endpoint → call it from your web/mobile app. Keep features identical between training and serving; log every prediction for retraining.',bn:'Offline train → model save (joblib/ONNX) → FastAPI endpoint → web/mobile app theke call. Training ar serving e feature ek rakhte hobe; prottek prediction log kore retrain er jonno rakho.'}
},
{
  id:'dl', icon:'🧠',
  title:{en:'Deep Learning Engineer', bn:'Deep Learning Engineer'},
  what:{en:'Designs neural networks that learn from images, audio and complex unstructured data.', bn:'Image, audio ar complex unstructured data theke shikhe emon neural network design kore.'},
  where:{en:'Image/speech recognition, medical imaging, autonomous driving perception, generative models, translation.', bn:'Image/speech recognition, medical imaging, autonomous driving perception, generative model, translation.'},
  future:{en:'Foundation models are built on deep learning; engineers who can fine-tune and optimize large models are in high demand across every industry.', bn:'Foundation model deep learning er upor dariye; boro model fine-tune ar optimize korte para engineer er demand sob industry tei high.'},
  skills:['Python','PyTorch','TensorFlow / Keras','CNN','RNN / LSTM','Transformers','CUDA basics','Weights & Biases'],
  roadmap:[
    {phase:{en:'Phase 1 — Neural network basics',bn:'Phase 1 — Neural network basics'}, steps:[
      {en:'Perceptron, MLP, backpropagation, gradient descent by hand + code',bn:'Perceptron, MLP, backpropagation, gradient descent hate + code e'},
      {en:'PyTorch tensors, autograd, nn.Module, training loops',bn:'PyTorch tensor, autograd, nn.Module, training loop'},
      {en:'Optimizers, loss functions, regularization, batch norm, dropout',bn:'Optimizer, loss function, regularization, batch norm, dropout'}]},
    {phase:{en:'Phase 2 — Architectures',bn:'Phase 2 — Architecture'}, steps:[
      {en:'CNNs for vision: ResNet, transfer learning',bn:'Vision er jonno CNN: ResNet, transfer learning'},
      {en:'RNN/LSTM/GRU for sequences',bn:'Sequence er jonno RNN/LSTM/GRU'},
      {en:'Transformers + attention, Hugging Face fine-tuning',bn:'Transformer + attention, Hugging Face fine-tuning'}]},
    {phase:{en:'Phase 3 — Advanced + deployment',bn:'Phase 3 — Advanced + deployment'}, steps:[
      {en:'Mixed precision, gradient accumulation, distributed training basics',bn:'Mixed precision, gradient accumulation, distributed training basics'},
      {en:'Export to ONNX/TorchScript, serve with TorchServe or FastAPI',bn:'ONNX/TorchScript export, TorchServe ba FastAPI diye serve'},
      {en:'Quantization + pruning for edge devices',bn:'Edge device er jonno quantization + pruning'}]}],
  projects:[
    {en:'Image classifier with transfer learning (custom dataset)',bn:'Transfer learning diye image classifier (custom dataset)'},
    {en:'Handwritten digit / Bangla character recognition',bn:'Handwritten digit / Bangla character recognition'},
    {en:'Speech emotion recognition',bn:'Speech emotion recognition'},
    {en:'Fine-tune a transformer for text classification',bn:'Text classification er jonno transformer fine-tune'}],
  integration:{en:'Package the model behind an API (FastAPI/TorchServe) or convert to ONNX/TFLite for mobile/edge. Batch requests on GPU for throughput; cache embeddings where possible.',bn:'Model ke API er pichone rakho (FastAPI/TorchServe) ba mobile/edge er jonno ONNX/TFLite convert koro. GPU te batch request throughput baray; embedding cache kora jay.'}
},
{
  id:'genai', icon:'✨',
  title:{en:'Generative AI Engineer', bn:'Generative AI Engineer'},
  what:{en:'Builds applications on top of LLMs — chatbots, RAG document assistants, content and code generation.', bn:'LLM er upor application banay — chatbot, RAG document assistant, content ar code generation.'},
  where:{en:'Customer support bots, document Q&A, code assistants, marketing content, summarization, search.', bn:'Customer support bot, document Q&A, code assistant, marketing content, summarization, search.'},
  future:{en:'The fastest-growing AI role. Every SaaS product is adding LLM features; engineers who can ship reliable, evaluated, cost-aware LLM apps stand out.', bn:'Sobcheye druto boro howa AI role. Prottek SaaS product e LLM feature asche; reliable, evaluated, cost-aware LLM app ship korte parle alada value.'},
  skills:['Python','LLM APIs (OpenAI/Claude/Gemini)','Prompt engineering','LangChain / LlamaIndex','RAG','Vector DB (pgvector/Pinecone/Qdrant)','Embeddings','Evaluation (Ragas)'],
  roadmap:[
    {phase:{en:'Phase 1 — LLM fundamentals',bn:'Phase 1 — LLM fundamentals'}, steps:[
      {en:'How transformers/LLMs work: tokens, context window, temperature',bn:'Transformer/LLM kivabe kaj kore: token, context window, temperature'},
      {en:'Prompt engineering: system prompts, few-shot, structured output (JSON)',bn:'Prompt engineering: system prompt, few-shot, structured output (JSON)'},
      {en:'Calling LLM APIs with streaming + error handling',bn:'Streaming + error handling shoho LLM API call'}]},
    {phase:{en:'Phase 2 — RAG systems',bn:'Phase 2 — RAG system'}, steps:[
      {en:'Embeddings + chunking strategies',bn:'Embedding + chunking strategy'},
      {en:'Vector database setup and retrieval tuning',bn:'Vector database setup ar retrieval tuning'},
      {en:'RAG evaluation: faithfulness, answer relevance',bn:'RAG evaluation: faithfulness, answer relevance'}]},
    {phase:{en:'Phase 3 — Production LLM apps',bn:'Phase 3 — Production LLM app'}, steps:[
      {en:'Guardrails, prompt-injection defense, PII filtering',bn:'Guardrail, prompt-injection defense, PII filtering'},
      {en:'Caching, cost tracking, model routing (small vs large)',bn:'Caching, cost tracking, model routing (chhoto vs boro)'},
      {en:'Fine-tuning basics (LoRA) when prompting is not enough',bn:'Prompt e na hole fine-tuning basics (LoRA)'}]}],
  projects:[
    {en:'Chat with your PDF (RAG document assistant)',bn:'PDF er sathe chat (RAG document assistant)'},
    {en:'AI support chatbot for a shop with order lookup',bn:'Order lookup shoho dokan er AI support chatbot'},
    {en:'Resume analyzer + job-match scorer',bn:'Resume analyzer + job-match scorer'},
    {en:'Codebase Q&A assistant over a GitHub repo',bn:'GitHub repo er upor codebase Q&A assistant'}],
  integration:{en:'Backend calls the LLM API (key stays server-side), streams tokens to the UI. For knowledge apps: documents → chunks → embeddings → vector DB → retrieve top-k → prompt with citations.',bn:'Backend LLM API call kore (key server-side thake), UI te token stream kore. Knowledge app e: document → chunk → embedding → vector DB → top-k retrieve → citation shoho prompt.'}
},
{
  id:'agent', icon:'🤖',
  title:{en:'AI Agent Engineer', bn:'AI Agent Engineer'},
  what:{en:'Builds autonomous agents that plan, call tools/APIs, and complete multi-step tasks — including multi-agent systems.', bn:'Autonomous agent banay jara plan kore, tool/API call kore, multi-step kaj sesh kore — multi-agent system shoho.'},
  where:{en:'Workflow automation, research assistants, coding agents, customer-ops automation, data analysis copilots.', bn:'Workflow automation, research assistant, coding agent, customer-ops automation, data analysis copilot.'},
  future:{en:'Agents are the next platform shift after chatbots. Companies want agents that act inside their systems safely — tool design and reliability are the differentiators.', bn:'Chatbot er porer platform shift holo agent. Company chay agent tader system er vitore safely kaj koruk — tool design ar reliability i differentiator.'},
  skills:['Python','LLM APIs','Tool / function calling','LangGraph','CrewAI / AutoGen','MCP (Model Context Protocol)','APIs & webhooks','Evaluation & tracing (LangSmith)'],
  roadmap:[
    {phase:{en:'Phase 1 — Agent basics',bn:'Phase 1 — Agent basics'}, steps:[
      {en:'ReAct loop: reason → act → observe',bn:'ReAct loop: reason → act → observe'},
      {en:'Function/tool calling with JSON schemas',bn:'JSON schema diye function/tool calling'},
      {en:'Memory: short-term context vs long-term vector memory',bn:'Memory: short-term context vs long-term vector memory'}]},
    {phase:{en:'Phase 2 — Frameworks & orchestration',bn:'Phase 2 — Framework & orchestration'}, steps:[
      {en:'LangGraph state machines for controllable agents',bn:'Controllable agent er jonno LangGraph state machine'},
      {en:'Multi-agent patterns: supervisor, handoffs, parallel workers',bn:'Multi-agent pattern: supervisor, handoff, parallel worker'},
      {en:'MCP servers: exposing your own tools to agents',bn:'MCP server: nijer tool agent ke expose kora'}]},
    {phase:{en:'Phase 3 — Reliability & safety',bn:'Phase 3 — Reliability & safety'}, steps:[
      {en:'Human-in-the-loop approvals for risky actions',bn:'Risky action er jonno human-in-the-loop approval'},
      {en:'Tracing, evals, and failure-mode testing',bn:'Tracing, eval, failure-mode testing'},
      {en:'Sandboxing code execution, rate limits, cost caps',bn:'Code execution sandbox, rate limit, cost cap'}]}],
  projects:[
    {en:'Research agent: searches web, summarizes with sources',bn:'Research agent: web search kore source shoho summary'},
    {en:'Email triage agent with draft replies + approval',bn:'Draft reply + approval shoho email triage agent'},
    {en:'Repo analyzer agent (like SWE-x-AI itself!)',bn:'Repo analyzer agent (SWE-x-AI er motoi!)'},
    {en:'Multi-agent hackathon judge: analyzer + scorer + reporter',bn:'Multi-agent hackathon judge: analyzer + scorer + reporter'}],
  integration:{en:'Define tools as typed functions wrapping your existing APIs/DB. Agent runs server-side with auth-scoped tools; stream its steps to the UI and require approval before write actions.',bn:'Existing API/DB ke typed function hisebe tool banao. Agent server-side auth-scoped tool niye chole; step gulo UI te stream koro, write action er age approval nao.'}
},
{
  id:'cv', icon:'👁️',
  title:{en:'Computer Vision Engineer', bn:'Computer Vision Engineer'},
  what:{en:'Teaches machines to see — detection, segmentation, tracking and understanding of images and video.', bn:'Machine ke dekhte shikhay — image/video te detection, segmentation, tracking ar understanding.'},
  where:{en:'Face/object detection, medical imaging, surveillance, quality inspection in factories, traffic systems, AR.', bn:'Face/object detection, medical imaging, surveillance, factory quality inspection, traffic system, AR.'},
  future:{en:'Vision is going real-time and on-device. Demand in healthcare, retail analytics, agriculture and smart cities keeps rising.', bn:'Vision real-time ar on-device hocche. Healthcare, retail analytics, agriculture ar smart city te demand barche.'},
  skills:['Python','OpenCV','PyTorch','YOLO','CNN','Segmentation (U-Net/Mask R-CNN)','Image processing','ONNX / TensorRT'],
  roadmap:[
    {phase:{en:'Phase 1 — Image processing',bn:'Phase 1 — Image processing'}, steps:[
      {en:'OpenCV basics: filters, edges, contours, color spaces',bn:'OpenCV basics: filter, edge, contour, color space'},
      {en:'Classical features + template matching',bn:'Classical feature + template matching'}]},
    {phase:{en:'Phase 2 — Deep vision',bn:'Phase 2 — Deep vision'}, steps:[
      {en:'CNN classification + transfer learning',bn:'CNN classification + transfer learning'},
      {en:'Object detection with YOLO (train on custom data)',bn:'YOLO diye object detection (custom data te train)'},
      {en:'Segmentation + pose estimation',bn:'Segmentation + pose estimation'},
      {en:'Dataset labeling workflow (Roboflow/Label Studio) + augmentation',bn:'Dataset labeling workflow (Roboflow/Label Studio) + augmentation'}]},
    {phase:{en:'Phase 3 — Real-time deployment',bn:'Phase 3 — Real-time deployment'}, steps:[
      {en:'Video pipelines: tracking (ByteTrack), frame sampling',bn:'Video pipeline: tracking (ByteTrack), frame sampling'},
      {en:'Optimize: ONNX, TensorRT, quantization for edge',bn:'Optimize: ONNX, TensorRT, edge er jonno quantization'}]}],
  projects:[
    {en:'Attendance system with face recognition',bn:'Face recognition diye attendance system'},
    {en:'Vehicle counting + license plate detection',bn:'Vehicle counting + license plate detection'},
    {en:'Plant disease detection from leaf photos',bn:'Pata r chhobi theke plant disease detection'},
    {en:'Real-time people counter for a shop camera',bn:'Dokan er camera diye real-time people counter'}],
  integration:{en:'Camera/upload → preprocessing → model inference (API or on-device) → JSON results (boxes, labels, confidence) → draw overlays in UI. For live video, process sampled frames and stream results via WebSocket.',bn:'Camera/upload → preprocessing → model inference (API ba on-device) → JSON result (box, label, confidence) → UI te overlay. Live video te sampled frame process kore WebSocket e result pathao.'}
},
{
  id:'nlp', icon:'💬',
  title:{en:'NLP Engineer', bn:'NLP Engineer'},
  what:{en:'Builds systems that understand and generate human language — classification, translation, sentiment, voice.', bn:'Manusher vasha bujhe ar generate kore emon system banay — classification, translation, sentiment, voice.'},
  where:{en:'Sentiment analysis, chatbots, translation, spam filtering, search, speech-to-text, document processing.', bn:'Sentiment analysis, chatbot, translation, spam filtering, search, speech-to-text, document processing.'},
  future:{en:'NLP merged with LLMs; specialists in Bangla/low-resource languages, voice interfaces and domain NLP (legal, medical) are scarce and valuable.', bn:'NLP ekhon LLM er sathe mishe geche; Bangla/low-resource language, voice interface ar domain NLP (legal, medical) specialist kom bole value beshi.'},
  skills:['Python','Transformers','Hugging Face','spaCy / NLTK','BERT fine-tuning','Whisper (speech)','Text embeddings','Bangla NLP datasets'],
  roadmap:[
    {phase:{en:'Phase 1 — Text fundamentals',bn:'Phase 1 — Text fundamentals'}, steps:[
      {en:'Tokenization, stemming/lemmatization, TF-IDF',bn:'Tokenization, stemming/lemmatization, TF-IDF'},
      {en:'Classic models: Naive Bayes, logistic regression for text',bn:'Classic model: Naive Bayes, text er jonno logistic regression'}]},
    {phase:{en:'Phase 2 — Transformers',bn:'Phase 2 — Transformer'}, steps:[
      {en:'Word embeddings → contextual embeddings (BERT)',bn:'Word embedding → contextual embedding (BERT)'},
      {en:'Fine-tune BERT/XLM-R for classification + NER (try Bangla data)',bn:'Classification + NER er jonno BERT/XLM-R fine-tune (Bangla data try koro)'},
      {en:'Seq2seq translation + summarization models',bn:'Seq2seq translation + summarization model'}]},
    {phase:{en:'Phase 3 — Voice + production',bn:'Phase 3 — Voice + production'}, steps:[
      {en:'Speech-to-text with Whisper, TTS basics',bn:'Whisper diye speech-to-text, TTS basics'},
      {en:'Semantic search with embeddings + vector DB',bn:'Embedding + vector DB diye semantic search'}]}],
  projects:[
    {en:'Bangla sentiment analyzer for Facebook comments',bn:'Facebook comment er jonno Bangla sentiment analyzer'},
    {en:'Spam SMS classifier (Bangla + English)',bn:'Spam SMS classifier (Bangla + English)'},
    {en:'Voice note → text → summary pipeline',bn:'Voice note → text → summary pipeline'},
    {en:'News category classifier with BERT',bn:'BERT diye news category classifier'}],
  integration:{en:'Expose NLP as an API: text in → label/entities/embedding out. Preprocess identically in training and serving; for Bangla, normalize Unicode and handle code-mixed Banglish text explicitly.',bn:'NLP ke API hisebe expose koro: text in → label/entity/embedding out. Training-serving e ek preprocessing; Bangla te Unicode normalize ar code-mixed Banglish text alada vabe handle koro.'}
},
{
  id:'mlops', icon:'⚙️',
  title:{en:'MLOps Engineer', bn:'MLOps Engineer'},
  what:{en:'Deploys, monitors and maintains AI models in production — infrastructure, pipelines, reliability.', bn:'AI model production e deploy, monitor ar maintain kore — infrastructure, pipeline, reliability.'},
  where:{en:'Model serving platforms, CI/CD for ML, feature stores, drift monitoring, GPU infrastructure, cost optimization.', bn:'Model serving platform, ML er CI/CD, feature store, drift monitoring, GPU infrastructure, cost optimization.'},
  future:{en:'Models are easy to train, hard to run. MLOps is one of the highest-paid, hardest-to-hire AI roles as every company scales AI to production.', bn:'Model train shohoj, run kora kothin. Sob company AI production e neway MLOps high-paid ar hard-to-hire role gulor ekta.'},
  skills:['Docker','Kubernetes','AWS / GCP','MLflow','CI/CD (GitHub Actions)','FastAPI','Prometheus / Grafana','Terraform basics'],
  roadmap:[
    {phase:{en:'Phase 1 — DevOps core',bn:'Phase 1 — DevOps core'}, steps:[
      {en:'Linux, Git, Docker (images, compose, multi-stage builds)',bn:'Linux, Git, Docker (image, compose, multi-stage build)'},
      {en:'CI/CD with GitHub Actions: test → build → deploy',bn:'GitHub Actions diye CI/CD: test → build → deploy'},
      {en:'Cloud basics: EC2/VM, object storage, IAM',bn:'Cloud basics: EC2/VM, object storage, IAM'}]},
    {phase:{en:'Phase 2 — ML pipelines',bn:'Phase 2 — ML pipeline'}, steps:[
      {en:'Experiment tracking + model registry (MLflow)',bn:'Experiment tracking + model registry (MLflow)'},
      {en:'Data versioning (DVC) + feature store concepts',bn:'Data versioning (DVC) + feature store concept'},
      {en:'Automated retraining pipelines (Airflow/Prefect)',bn:'Automated retraining pipeline (Airflow/Prefect)'}]},
    {phase:{en:'Phase 3 — Serving & observability',bn:'Phase 3 — Serving & observability'}, steps:[
      {en:'Kubernetes deployments, autoscaling, GPU nodes',bn:'Kubernetes deployment, autoscaling, GPU node'},
      {en:'Monitoring: latency, drift, data quality (Evidently)',bn:'Monitoring: latency, drift, data quality (Evidently)'},
      {en:'Shadow/canary deploys + rollback strategy',bn:'Shadow/canary deploy + rollback strategy'}]}],
  projects:[
    {en:'Dockerize + CI/CD an ML API end-to-end',bn:'ML API end-to-end Dockerize + CI/CD'},
    {en:'MLflow tracking server + model registry demo',bn:'MLflow tracking server + model registry demo'},
    {en:'Drift monitoring dashboard for a live model',bn:'Live model er jonno drift monitoring dashboard'},
    {en:'Kubernetes deployment with autoscaling',bn:'Autoscaling shoho Kubernetes deployment'}],
  integration:{en:'Standardize: model artifact + Dockerfile + health endpoint + metrics. Every app calls models through one gateway with versioning, logging and rollback — never embed model files inside app code.',bn:'Standardize koro: model artifact + Dockerfile + health endpoint + metrics. Sob app ek gateway diye versioning, logging, rollback shoho model call korbe — app code er vitore model file embed koro na.'}
},
{
  id:'robotics', icon:'🦾',
  title:{en:'Robotics / AI Engineer', bn:'Robotics / AI Engineer'},
  what:{en:'Builds AI-powered robots — perception, navigation, manipulation and autonomous decision-making.', bn:'AI-powered robot banay — perception, navigation, manipulation ar autonomous decision-making.'},
  where:{en:'Warehouse automation, delivery robots, drones, smart agriculture, medical robots, industrial arms.', bn:'Warehouse automation, delivery robot, drone, smart agriculture, medical robot, industrial arm.'},
  future:{en:'Embodied AI is the next frontier: vision-language-action models + cheaper hardware are moving robots from labs into warehouses, farms and homes.', bn:'Embodied AI porer frontier: vision-language-action model + sosta hardware robot ke lab theke warehouse, farm ar basay niye asche.'},
  skills:['Python','C++','ROS 2','Computer Vision','SLAM','Control theory basics','Gazebo simulation','Embedded (Raspberry Pi/Jetson)'],
  roadmap:[
    {phase:{en:'Phase 1 — Foundations',bn:'Phase 1 — Foundation'}, steps:[
      {en:'Python + C++ for robotics, Linux fluency',bn:'Robotics er jonno Python + C++, Linux fluency'},
      {en:'Electronics basics: motors, sensors, microcontrollers (Arduino/ESP32)',bn:'Electronics basics: motor, sensor, microcontroller (Arduino/ESP32)'},
      {en:'Kinematics + PID control basics',bn:'Kinematics + PID control basics'}]},
    {phase:{en:'Phase 2 — ROS 2 + perception',bn:'Phase 2 — ROS 2 + perception'}, steps:[
      {en:'ROS 2 nodes, topics, services, actions',bn:'ROS 2 node, topic, service, action'},
      {en:'Gazebo simulation of a mobile robot',bn:'Mobile robot er Gazebo simulation'},
      {en:'Camera/LiDAR perception + object detection on robot',bn:'Robot e camera/LiDAR perception + object detection'}]},
    {phase:{en:'Phase 3 — Autonomy',bn:'Phase 3 — Autonomy'}, steps:[
      {en:'SLAM + Nav2 autonomous navigation',bn:'SLAM + Nav2 autonomous navigation'},
      {en:'Manipulation basics: inverse kinematics, grasping',bn:'Manipulation basics: inverse kinematics, grasping'},
      {en:'Deploy on Jetson/Raspberry Pi, optimize inference',bn:'Jetson/Raspberry Pi te deploy, inference optimize'}]}],
  projects:[
    {en:'Line-follower → obstacle-avoiding robot',bn:'Line-follower → obstacle-avoiding robot'},
    {en:'Simulated warehouse robot with Nav2',bn:'Nav2 diye simulated warehouse robot'},
    {en:'Face-tracking camera turret',bn:'Face-tracking camera turret'},
    {en:'Vision-guided pick-and-place arm (simulation)',bn:'Vision-guided pick-and-place arm (simulation)'}],
  integration:{en:'Robot runs ROS 2 nodes; your software talks to it via topics/services or a web bridge (rosbridge). Heavy AI (detection/planning) can run on-board (Jetson) or off-board via API with latency budgets in mind.',bn:'Robot ROS 2 node chalay; tomar software topic/service ba web bridge (rosbridge) diye kotha bole. Heavy AI (detection/planning) on-board (Jetson) ba latency mathay rekhe API diye off-board cholte pare.'}
}
];
