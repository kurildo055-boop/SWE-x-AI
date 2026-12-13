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

// ---------- Academy quizzes (additive): 4 questions per path ----------
// Each: q/options/why in {en,bn}, answer = index of the correct option.
window.ACADEMY_QUIZ = {
ml:[
 {q:{en:'Your model gets 99% training accuracy but 62% on new data. What is happening?',bn:'Model training e 99% accuracy, kintu notun data te 62%. Ki hocche?'},
  options:[{en:'Underfitting',bn:'Underfitting'},{en:'Overfitting',bn:'Overfitting'},{en:'Data leakage in test set',bn:'Test set e data leakage'},{en:'Perfect model',bn:'Perfect model'}],
  answer:1,why:{en:'A big train/test gap means the model memorized training data instead of learning general patterns — classic overfitting. Fix with regularization, more data, or cross-validation.',bn:'Train/test gap boro mane model pattern na shikhe training data mukhosto koreche — classic overfitting. Regularization, beshi data, cross-validation diye fix koro.'}},
 {q:{en:'Fraud is 0.1% of transactions. Which metric is most misleading?',bn:'Fraud matro 0.1% transaction. Kon metric sobcheye misleading?'},
  options:[{en:'Accuracy',bn:'Accuracy'},{en:'Recall',bn:'Recall'},{en:'Precision',bn:'Precision'},{en:'F1 score',bn:'F1 score'}],
  answer:0,why:{en:'Predicting "never fraud" gives 99.9% accuracy while catching zero fraud. Use precision/recall/F1 or PR-AUC for imbalanced data.',bn:'"Kokhono fraud na" bollei 99.9% accuracy, kintu ekta fraud o dhora pore na. Imbalanced data te precision/recall/F1 ba PR-AUC use koro.'}},
 {q:{en:'Why split data into train/test before fitting a scaler?',bn:'Scaler fit korar age train/test split keno?'},
  options:[{en:'It is faster',bn:'Fast hoy'},{en:'To prevent data leakage from test into training',bn:'Test theke training e data leakage rokha korte'},{en:'Scalers need small data',bn:'Scaler er chhoto data lage'},{en:'No reason',bn:'Kono karon nai'}],
  answer:1,why:{en:'Fitting preprocessing on all data leaks test-set statistics into training, inflating your score. Fit on train only (use a Pipeline).',bn:'Sob data te preprocessing fit korle test er statistic training e leak hoy, score fule jay. Shudhu train e fit koro (Pipeline use koro).'}},
 {q:{en:'Best first baseline for tabular classification?',bn:'Tabular classification er jonno best first baseline konta?'},
  options:[{en:'Deep neural network',bn:'Deep neural network'},{en:'Gradient boosting (XGBoost/LightGBM)',bn:'Gradient boosting (XGBoost/LightGBM)'},{en:'K-means',bn:'K-means'},{en:'GAN',bn:'GAN'}],
  answer:1,why:{en:'Gradient-boosted trees are still the strongest, fastest baseline for tabular data; deep learning rarely beats them there.',bn:'Tabular data te gradient-boosted tree ekhono strongest + fastest baseline; deep learning ekhane kom e jete.'}}],
dl:[
 {q:{en:'What does backpropagation compute?',bn:'Backpropagation ki compute kore?'},
  options:[{en:'Learning rate',bn:'Learning rate'},{en:'Gradients of the loss w.r.t. every weight',bn:'Prottek weight er respect e loss er gradient'},{en:'Batch size',bn:'Batch size'},{en:'Activation values only',bn:'Shudhu activation value'}],
  answer:1,why:{en:'Backprop applies the chain rule layer by layer to get dLoss/dWeight for every parameter, which the optimizer then uses to update weights.',bn:'Backprop chain rule diye layer by layer prottek parameter er dLoss/dWeight ber kore, optimizer seta diye weight update kore.'}},
 {q:{en:'Why use ReLU instead of sigmoid in hidden layers?',bn:'Hidden layer e sigmoid er bodle ReLU keno?'},
  options:[{en:'ReLU outputs probabilities',bn:'ReLU probability dey'},{en:'ReLU reduces vanishing gradients and trains faster',bn:'ReLU vanishing gradient komay, fast train hoy'},{en:'ReLU needs no optimizer',bn:'ReLU te optimizer lage na'},{en:'Sigmoid is illegal',bn:'Sigmoid nishiddho'}],
  answer:1,why:{en:'Sigmoid saturates (gradient ≈ 0) for large inputs, stalling deep nets. ReLU keeps gradient 1 for positive inputs.',bn:'Boro input e sigmoid saturate hoy (gradient ≈ 0), deep net theme jay. Positive input e ReLU gradient 1 rakhe.'}},
 {q:{en:'A CNN is preferred over an MLP for images mainly because…',bn:'Image er jonno MLP er cheye CNN valo, karon…'},
  options:[{en:'It has more parameters',bn:'Parameter beshi'},{en:'Weight sharing + locality capture spatial patterns efficiently',bn:'Weight sharing + locality spatial pattern efficiently dhore'},{en:'It needs no training data',bn:'Training data lage na'},{en:'It runs only on CPU',bn:'Shudhu CPU te chole'}],
  answer:1,why:{en:'Convolutions share weights across positions and look at local patches, giving translation invariance with far fewer parameters.',bn:'Convolution sob position e weight share kore ar local patch dekhe — kom parameter e translation invariance pay.'}},
 {q:{en:'Validation loss rises while training loss falls. First fixes?',bn:'Training loss kome, validation loss bare. Prothom fix ki?'},
  options:[{en:'Train longer',bn:'Aro lomba train'},{en:'Early stopping / dropout / weight decay / augmentation',bn:'Early stopping / dropout / weight decay / augmentation'},{en:'Remove validation set',bn:'Validation set bad dao'},{en:'Increase learning rate 10x',bn:'Learning rate 10x baraw'}],
  answer:1,why:{en:'That divergence is overfitting. Regularization (dropout, weight decay, augmentation) and early stopping are the standard first responses.',bn:'Ei divergence manei overfitting. Regularization (dropout, weight decay, augmentation) ar early stopping standard fix.'}}],
genai:[
 {q:{en:'In RAG, what is the role of embeddings?',bn:'RAG e embedding er kaj ki?'},
  options:[{en:'Generate the final answer',bn:'Final answer generate kora'},{en:'Turn text into vectors so relevant chunks can be retrieved by similarity',bn:'Text ke vector banano jate similarity diye relevant chunk ana jay'},{en:'Compress the model',bn:'Model compress kora'},{en:'Tokenize prompts',bn:'Prompt tokenize kora'}],
  answer:1,why:{en:'Documents and the query are embedded into the same vector space; nearest chunks are retrieved and given to the LLM as grounded context.',bn:'Document ar query eki vector space e embed hoy; kachakachi chunk retrieve kore LLM ke grounded context hishebe deya hoy.'}},
 {q:{en:'Temperature = 0 in LLM sampling means…',bn:'LLM sampling e temperature = 0 mane…'},
  options:[{en:'Model is frozen',bn:'Model frozen'},{en:'Most deterministic / greedy output',bn:'Sobcheye deterministic / greedy output'},{en:'Maximum creativity',bn:'Maximum creativity'},{en:'No tokens generated',bn:'Token generate hoy na'}],
  answer:1,why:{en:'Low temperature sharpens the distribution toward the most likely token — best for extraction, code and judging; higher values add diversity.',bn:'Kom temperature distribution ke most likely token er dike sharp kore — extraction/code/judging er jonno valo; beshi temperature diversity baray.'}},
 {q:{en:'Best way to reduce LLM hallucination in a support bot?',bn:'Support bot e hallucination komanor best upay?'},
  options:[{en:'Bigger prompt font',bn:'Prompt er font boro'},{en:'Ground answers in retrieved docs + require citations + say "I don\'t know" fallback',bn:'Retrieved doc e ground + citation badhyo + "jani na" fallback'},{en:'Temperature 2',bn:'Temperature 2'},{en:'Remove system prompt',bn:'System prompt bad dao'}],
  answer:1,why:{en:'Grounding with retrieval, citation requirements and an explicit unknown-fallback constrain the model to evidence instead of invention.',bn:'Retrieval grounding, citation requirement ar explicit unknown-fallback model ke evidence er moddhe rakhe, banano kotha komay.'}},
 {q:{en:'Fine-tuning vs prompting: choose fine-tuning when…',bn:'Fine-tuning vs prompting: fine-tuning kokhon?'},
  options:[{en:'You need up-to-date facts',bn:'Updated fact lagle'},{en:'You need a consistent style/format/behavior at scale with many examples',bn:'Scale e consistent style/format/behavior lagle, onek example thakle'},{en:'You have 2 examples',bn:'2ta example thakle'},{en:'Always',bn:'Sobshomoy'}],
  answer:1,why:{en:'Facts belong in RAG/prompts (easy to update). Fine-tuning bakes in behavior/format; it needs quality data and eval to be worth it.',bn:'Fact RAG/prompt e thake (update shohoj). Fine-tuning behavior/format bake kore; quality data + eval chara worth it na.'}}],
agent:[
 {q:{en:'What makes a system an "agent" rather than a chatbot?',bn:'Chatbot er cheye "agent" alada keno?'},
  options:[{en:'It has a nicer UI',bn:'UI sundor'},{en:'It plans, uses tools, observes results and loops toward a goal',bn:'Plan kore, tool use kore, result dekhe goal er dike loop chalay'},{en:'It uses a bigger model',bn:'Boro model use kore'},{en:'It replies faster',bn:'Fast reply dey'}],
  answer:1,why:{en:'Agency = a perceive→plan→act→observe loop with tools and state, not a single request/response.',bn:'Agency mane perceive→plan→act→observe loop, tool ar state shoho — ekta request/response na.'}},
 {q:{en:'Why give agents structured tool schemas (JSON) instead of free text?',bn:'Free text er bodle structured tool schema (JSON) keno?'},
  options:[{en:'JSON is prettier',bn:'JSON sundor'},{en:'Reliable parsing, validation and safe execution of actions',bn:'Reliable parsing, validation ar safe action execution'},{en:'Models cannot read text',bn:'Model text porte pare na'},{en:'It uses fewer tokens always',bn:'Sobshomoy token kom lage'}],
  answer:1,why:{en:'Schemas let you validate arguments, enforce permissions and execute deterministically — critical before an agent touches real systems.',bn:'Schema diye argument validate, permission enforce ar deterministic execute kora jay — real system chhoyar age critical.'}},
 {q:{en:'An agent loops forever calling the same failing tool. Best guardrails?',bn:'Agent ek failing tool bar bar call kore loop e atke geche. Best guardrail?'},
  options:[{en:'Let it run',bn:'Cholte dao'},{en:'Max steps, timeout, error feedback into context, human approval for risky actions',bn:'Max step, timeout, error context e feedback, risky action e human approval'},{en:'Bigger context window',bn:'Boro context window'},{en:'Remove all tools',bn:'Sob tool bad dao'}],
  answer:1,why:{en:'Production agents need budgets (steps/time/cost), error-aware replanning and approval gates for irreversible actions.',bn:'Production agent er budget (step/time/cost), error-aware replanning ar irreversible action e approval gate lage.'}},
 {q:{en:'Short-term vs long-term memory in agents?',bn:'Agent e short-term vs long-term memory?'},
  options:[{en:'Same thing',bn:'Eki jinish'},{en:'Context window for the current task; vector/DB store retrieved across sessions',bn:'Current task er jonno context window; session jure vector/DB store theke retrieve'},{en:'RAM vs GPU',bn:'RAM vs GPU'},{en:'Only long-term matters',bn:'Shudhu long-term e lage'}],
  answer:1,why:{en:'The context window is working memory; persistent stores (vector DB, SQL) provide recall across tasks — retrieve only what is relevant.',bn:'Context window holo working memory; persistent store (vector DB, SQL) task jure recall dey — shudhu relevant tai retrieve koro.'}}],
cv:[
 {q:{en:'Object detection vs image classification?',bn:'Object detection vs image classification?'},
  options:[{en:'Same task',bn:'Eki task'},{en:'Detection also localizes each object with bounding boxes',bn:'Detection prottek object ke bounding box diye localize o kore'},{en:'Classification is always harder',bn:'Classification sobshomoy kothin'},{en:'Detection needs no labels',bn:'Detection e label lage na'}],
  answer:1,why:{en:'Classification labels the whole image; detection finds where each object is (boxes + classes), segmentation goes pixel-level.',bn:'Classification puro image ke label kore; detection bole object kothay (box + class), segmentation pixel-level.'}},
 {q:{en:'IoU (Intersection over Union) measures…',bn:'IoU (Intersection over Union) ki mapay?'},
  options:[{en:'Image brightness',bn:'Image brightness'},{en:'Overlap between predicted and ground-truth boxes',bn:'Predicted ar ground-truth box er overlap'},{en:'Training speed',bn:'Training speed'},{en:'Number of classes',bn:'Class er songkhya'}],
  answer:1,why:{en:'IoU = overlap area / union area. A detection usually counts as correct when IoU ≥ 0.5 with the matching ground-truth box.',bn:'IoU = overlap area / union area. Ground-truth box er sathe IoU ≥ 0.5 hole detection sadharonoto correct dhora hoy.'}},
 {q:{en:'Little labeled data for a new visual task. Best start?',bn:'Notun visual task e labeled data kom. Best start?'},
  options:[{en:'Train from scratch',bn:'Scratch theke train'},{en:'Transfer learning from a pretrained backbone (e.g. ImageNet/YOLO) + augmentation',bn:'Pretrained backbone (ImageNet/YOLO) theke transfer learning + augmentation'},{en:'Give up',bn:'Chhere dao'},{en:'Use only grayscale',bn:'Shudhu grayscale use koro'}],
  answer:1,why:{en:'Pretrained features generalize; fine-tuning the head (then the backbone) with augmentation beats scratch training on small data.',bn:'Pretrained feature generalize kore; augmentation shoho head (pore backbone) fine-tune chhoto data te scratch ke haray.'}},
 {q:{en:'Deploying vision on a phone/edge device, you would…',bn:'Phone/edge device e vision deploy korte hole…'},
  options:[{en:'Ship the full fp32 model',bn:'Puro fp32 model pathaw'},{en:'Export to ONNX/TFLite, quantize (int8), measure latency on device',bn:'ONNX/TFLite export, quantize (int8), device e latency mapo'},{en:'Stream everything to cloud always',bn:'Sobshomoy cloud e stream koro'},{en:'Increase image size 4x',bn:'Image size 4x baraw'}],
  answer:1,why:{en:'Edge budgets demand small, fast models: export, quantization and pruning, verified with on-device latency/accuracy measurements.',bn:'Edge budget e chhoto fast model lage: export, quantization, pruning — on-device latency/accuracy mepe verify koro.'}}],
nlp:[
 {q:{en:'What does tokenization do?',bn:'Tokenization ki kore?'},
  options:[{en:'Translates languages',bn:'Language translate kore'},{en:'Splits text into units (subwords) the model can embed',bn:'Text ke unit (subword) e vange jeta model embed korte pare'},{en:'Removes stopwords always',bn:'Sobshomoy stopword bad dey'},{en:'Counts sentences',bn:'Sentence gone'}],
  answer:1,why:{en:'Modern models use subword tokenizers (BPE/WordPiece): common words stay whole, rare words split — balancing vocabulary size and coverage.',bn:'Modern model subword tokenizer (BPE/WordPiece) use kore: common word puro thake, rare word vange — vocabulary size ar coverage balance hoy.'}},
 {q:{en:'BERT-style vs GPT-style models?',bn:'BERT-style vs GPT-style model?'},
  options:[{en:'Identical',bn:'Ekdom ek'},{en:'BERT: bidirectional encoder for understanding; GPT: autoregressive decoder for generation',bn:'BERT: understanding er jonno bidirectional encoder; GPT: generation er jonno autoregressive decoder'},{en:'GPT cannot generate text',bn:'GPT text generate korte pare na'},{en:'BERT is for images',bn:'BERT image er jonno'}],
  answer:1,why:{en:'Encoders read context both ways (classification, NER, embeddings); decoders predict next tokens (chat, completion).',bn:'Encoder dui dik theke context pore (classification, NER, embedding); decoder next token predict kore (chat, completion).'}},
 {q:{en:'Sentiment analysis on Bangla reviews with little labeled data?',bn:'Kom labeled data diye Bangla review sentiment analysis?'},
  options:[{en:'English-only model, hope',bn:'English-only model, asha koro'},{en:'Multilingual pretrained model (e.g. XLM-R / BanglaBERT) fine-tuned on your labels',bn:'Multilingual pretrained model (XLM-R / BanglaBERT) nijer label diye fine-tune'},{en:'Regex only',bn:'Shudhu regex'},{en:'Translate everything manually',bn:'Sob manually translate koro'}],
  answer:1,why:{en:'Multilingual/Bangla pretrained encoders already know the language; a small labeled set then teaches your specific task.',bn:'Multilingual/Bangla pretrained encoder language janei; chhoto labeled set diye tomar specific task shikhano jay.'}},
 {q:{en:'BLEU/ROUGE scores are used to evaluate…',bn:'BLEU/ROUGE score diye ki evaluate hoy?'},
  options:[{en:'Model size',bn:'Model size'},{en:'Generated text vs reference (translation/summarization overlap)',bn:'Reference er sathe generated text (translation/summarization overlap)'},{en:'GPU temperature',bn:'GPU temperature'},{en:'Dataset size',bn:'Dataset size'}],
  answer:1,why:{en:'They measure n-gram overlap with human references — useful signals, but pair them with human/LLM evaluation for quality.',bn:'Human reference er sathe n-gram overlap mapay — useful signal, kintu quality er jonno human/LLM evaluation o lagbe.'}}],
mlops:[
 {q:{en:'Training-serving skew means…',bn:'Training-serving skew mane…'},
  options:[{en:'Model is too big',bn:'Model onek boro'},{en:'Features at serving differ from training, silently hurting accuracy',bn:'Serving er feature training er theke alada, chupchap accuracy noshto hoy'},{en:'Server is slow',bn:'Server slow'},{en:'Too many users',bn:'User beshi'}],
  answer:1,why:{en:'Different preprocessing/feature code paths are a top production ML bug. Share feature code (feature store / same pipeline) and log serving inputs.',bn:'Alada preprocessing/feature code production ML er top bug. Feature code share koro (feature store / eki pipeline) ar serving input log koro.'}},
 {q:{en:'Data drift vs concept drift?',bn:'Data drift vs concept drift?'},
  options:[{en:'Same',bn:'Ek'},{en:'Input distribution changes vs the input→output relationship changes',bn:'Input distribution bodlay vs input→output somporko bodlay'},{en:'Both are hardware issues',bn:'Duitai hardware issue'},{en:'Drift is good',bn:'Drift valo'}],
  answer:1,why:{en:'Monitor both: feature distributions (data drift) and outcome quality (concept drift) trigger retraining.',bn:'Duitai monitor koro: feature distribution (data drift) ar outcome quality (concept drift) retraining trigger kore.'}},
 {q:{en:'Safest way to release a new model version?',bn:'Notun model version release er safest upay?'},
  options:[{en:'Replace for everyone at once',bn:'Sobar jonno ekbare replace'},{en:'Shadow/canary deploy with metrics, gradual rollout, instant rollback',bn:'Shadow/canary deploy metrics shoho, gradual rollout, instant rollback'},{en:'Email users the model file',bn:'User ke model file email koro'},{en:'No versioning needed',bn:'Versioning lage na'}],
  answer:1,why:{en:'Canary/shadow traffic compares new vs old on real data before full rollout, with a tested rollback path.',bn:'Canary/shadow traffic real data te notun vs purano compare kore full rollout er age, tested rollback shoho.'}},
 {q:{en:'Why version data + code + model together?',bn:'Data + code + model eksathe version keno?'},
  options:[{en:'For storage cost',bn:'Storage cost er jonno'},{en:'Reproducibility: recreate any past result and audit decisions',bn:'Reproducibility: jekono purano result recreate ar decision audit'},{en:'Git requires it',bn:'Git chay'},{en:'No reason',bn:'Karon nai'}],
  answer:1,why:{en:'A model is a function of data+code+config. Versioning all three (DVC/MLflow registry) makes experiments reproducible and auditable.',bn:'Model holo data+code+config er function. Tin tai version korle (DVC/MLflow registry) experiment reproducible ar auditable hoy.'}}],
robotics:[
 {q:{en:'In ROS 2, topics vs services?',bn:'ROS 2 te topic vs service?'},
  options:[{en:'Same',bn:'Ek'},{en:'Topics: continuous pub/sub streams; Services: request/response calls',bn:'Topic: continuous pub/sub stream; Service: request/response call'},{en:'Services stream video',bn:'Service video stream kore'},{en:'Topics need a master server',bn:'Topic er master server lage'}],
  answer:1,why:{en:'Sensor data flows on topics (pub/sub); one-shot actions/queries use services; long tasks use actions with feedback.',bn:'Sensor data topic e jay (pub/sub); one-shot action/query service e; lomba task feedback shoho action e.'}},
 {q:{en:'SLAM stands for…',bn:'SLAM er full form…'},
  options:[{en:'Simultaneous Localization and Mapping',bn:'Simultaneous Localization and Mapping'},{en:'Simple Linear Actuator Motion',bn:'Simple Linear Actuator Motion'},{en:'Sensor Linking And Monitoring',bn:'Sensor Linking And Monitoring'},{en:'Sequential Learning And Memory',bn:'Sequential Learning And Memory'}],
  answer:0,why:{en:'The robot builds a map while estimating its own pose inside it — the core of autonomous navigation (e.g. Nav2).',bn:'Robot map banay ar sei map er vitore nijer pose estimate kore — autonomous navigation er core (jemon Nav2).'}},
 {q:{en:'Why simulate (Gazebo) before real-robot testing?',bn:'Real robot er age simulation (Gazebo) keno?'},
  options:[{en:'Simulation is prettier',bn:'Simulation sundor'},{en:'Safe, cheap, repeatable testing of navigation/manipulation without breaking hardware',bn:'Hardware na venge safe, sosta, repeatable navigation/manipulation test'},{en:'Real robots are banned',bn:'Real robot nishiddho'},{en:'No reason',bn:'Karon nai'}],
  answer:1,why:{en:'Sim lets you crash a thousand times for free, test edge cases, and only then transfer to hardware (sim-to-real gap still needs care).',bn:'Sim e hajar bar crash free, edge case test kora jay, tarpor hardware e transfer (sim-to-real gap e sabdhan).'}},
 {q:{en:'PID control: the "I" (integral) term mainly…',bn:'PID control e "I" (integral) term muloto…'},
  options:[{en:'Predicts future error',bn:'Future error predict kore'},{en:'Eliminates steady-state error by accumulating past error',bn:'Past error jomiye steady-state error dur kore'},{en:'Sets motor voltage max',bn:'Motor voltage max kore'},{en:'Filters sensor noise',bn:'Sensor noise filter kore'}],
  answer:1,why:{en:'P reacts to current error, I accumulates it to remove persistent offset, D dampens using error rate. Tuning all three balances speed vs stability.',bn:'P current error e react kore, I jomiye persistent offset dur kore, D error rate diye dampen kore. Tin ta tune kore speed vs stability balance hoy.'}}]
};
