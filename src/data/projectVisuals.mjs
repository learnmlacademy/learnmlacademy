// Pure, deterministic teaching calculations. No model artifacts or external requests.
const slider = (label, min, max, step, initial, unit = '') => ({ label, min, max, step, initial, unit });
export const projectVisuals = {
  'titanic-survival': {
    title: 'From a logit to a survival probability', concept: 'Logistic regression transforms a real-valued score into a probability with the sigmoid function. The original project compares several classifiers; this illustration is not the selected fitted model.',
    controls: [slider('Illustrative logit z', -6, 6, 0.5, 1)],
    formula: 'p = 1 / (1 + exp(−z))', question: 'What happens when the logit is zero?', answer: 'The denominator is 2, so the estimated probability is 0.5.',
  },
  'house-price': {
    title: 'See how a residual changes squared error', concept: 'A residual is actual minus predicted. MAE averages magnitudes; MSE squares errors before averaging and RMSE restores dollars.',
    controls: [slider('Predicted price ($)', 100000, 300000, 5000, 180000)],
    formula: 'e = y − ŷ; MAE = mean(|e|); RMSE = sqrt(mean(e²))', question: 'Why can a large error influence RMSE more than MAE?', answer: 'Squaring gives larger errors more weight before taking the root.',
  },
  'credit-card-fraud': {
    title: 'Move the decision threshold', concept: 'Hold six fictional scores fixed and change only the cutoff. A flag means score at least the threshold. It does not establish that a transaction was fraudulent.',
    controls: [slider('Decision threshold', 0.1, 0.95, 0.05, 0.5)],
    formula: 'Precision = TP/(TP+FP); Recall = TP/(TP+FN)', question: 'Does a lower threshold change learned model weights?', answer: 'No. It changes which scores become positive predictions. Select the actual threshold using validation data.',
  },
  'customer-segmentation': {
    title: 'Assign points to their nearest centroid', concept: 'A tiny one-dimensional K-Means example shows one assignment step. In the real project, distances use three transformed RFM dimensions.',
    controls: [slider('Centroid A', 0, 4, 0.5, 1), slider('Centroid B', 6, 10, 0.5, 8)],
    formula: 'Assign x to argmin |x − c|; inertia = Σ(x − assigned c)²', question: 'What would the next centroid update do?', answer: 'Replace each centroid by the mean of its assigned points, then repeat assignment.',
  },
  'retail-forecasting': {
    title: 'Explore a lag feature without looking ahead', concept: 'The last seven completed days are known; tomorrow is unknown. Change the last observed value and compare yesterday, last week and the trailing mean.',
    controls: [slider('Yesterday’s completed sales (£)', 0, 300, 10, 150)],
    formula: 'lag_1 = y(t−1); lag_7 = y(t−7); mean = Σ past 7 values / 7', question: 'Why is tomorrow excluded?', answer: 'The target day has not happened yet. Including it would leak future information.',
  },
  'movie-recommender': {
    title: 'Compare two signals in a hybrid recommender', concept: 'The actual project combines content similarity with collaborative similarity using weights 0.45 and 0.55. Both scores here are illustrative.',
    controls: [slider('Content similarity', 0, 1, 0.05, 0.8), slider('Collaborative similarity', 0, 1, 0.05, 0.4)],
    formula: 'Hybrid = 0.45 × content + 0.55 × collaborative', question: 'Can a movie with lower content similarity rank higher?', answer: 'Yes, a stronger collaborative score can compensate under the weighted rule.',
  },
  'disaster-tweets': {
    title: 'Explore sublinear TF and smoothed IDF', concept: 'Use a toy corpus of 10 training documents. Change a term count and the number of documents containing it. This is the pre-normalization weight for one feature, not a classifier score.',
    controls: [slider('Term count in this document', 1, 10, 1, 2), slider('Documents containing term', 1, 10, 1, 2)],
    formula: 'TF = 1 + ln(count); IDF = 1 + ln((1+10)/(1+df)); weight = TF × IDF', question: 'Why does IDF decrease as more documents contain a term?', answer: 'A common term is less distinctive; the denominator increases, reducing its inverse document frequency.',
  },
  'digit-recognizer': {
    title: 'Multiply a pixel patch by a filter', concept: 'A fixed illustrative 3×3 filter demonstrates cross-correlation as implemented by PyTorch Conv2d. Real CNN kernels are learned during training.',
    controls: [slider('Top-left input pixel', 0, 5, 1, 1)],
    formula: 'response = Σ(pixel × filter weight) + bias; ReLU = max(0, response)', question: 'What happens to a negative response after ReLU?', answer: 'It becomes zero. A positive response remains unchanged.',
  },
  'ai-content-creator': {
    title: 'Calculate a human editorial rubric', concept: 'These four scores are manually assigned after inspecting a draft. They are not automated model-quality or factual accuracy measurements.',
    controls: [slider('Audience relevance', 0, 5, 1, 4), slider('Factual grounding', 0, 5, 1, 5), slider('Call-to-action clarity', 0, 5, 1, 3), slider('Readability', 0, 5, 1, 4)],
    formula: 'Rubric = 0.40×audience + 0.30×facts + 0.20×CTA + 0.10×readability', question: 'Does a high manual rubric score guarantee factual truth?', answer: 'No. The rubric helps structure review; claims still require independent checking.',
  },
  'pdf-rag': {
    title: 'Visualize page-bounded overlapping chunks', concept: 'Change window length and overlap for a toy 20-word page. The real lexical RAG uses 140 words with 30 overlapping words by default; semantic RAG uses tokens.',
    controls: [slider('Chunk size (words)', 5, 12, 1, 8), slider('Overlap (words)', 0, 4, 1, 2)],
    formula: 'stride = size − overlap; next start = current start + stride', question: 'What is the trade-off of increasing overlap?', answer: 'More boundary context, but repeated words increase index size and retrieval redundancy.',
  },
  'ai-research-assistant': {
    title: 'Separate relevance from quotation provenance', concept: 'Five terms illustrate a lexical overlap score. The fixed sample source either contains the exact quote or does not. Neither condition proves factual truth.',
    controls: [slider('Matched query terms (out of 5)', 0, 5, 1, 2), slider('Exact quote present (0=no, 1=yes)', 0, 1, 1, 1)],
    formula: 'Overlap count = matched terms; provenance = known source ID AND exact quote present', question: 'If five terms match but the quotation is fabricated, should it be cited?', answer: 'No. Relevance cannot override quote verification. Even an authentic quote needs contextual fact checking.',
  },
  'model-to-production': {
    title: 'Measure a feature shift against training data', concept: 'Use a fixed training mean of 50 and standard deviation of 10. The actual project uses a standardized mean-shift threshold of 0.5 as an educational heuristic.',
    controls: [slider('New batch mean', 35, 65, 1, 57)],
    formula: 'shift = |new mean − training mean| / training SD', question: 'Does a drift flag require immediate retraining?', answer: 'No. Investigate data quality, collect recent labels and evaluate whether predictive performance has changed.',
  },
};
const bar = (label, value, max = 1) => ({label, value, max});
const n = (value, digits = 3) => value.toFixed(digits);
export function calculateProjectVisual(id, values) {
  const [a,b,c,d] = values;
  switch(id) {
    case 'titanic-survival': {
      const p = 1/(1+Math.exp(-a));
      return {lines: ['p = 1 / (1 + exp('+n(-a,1)+')) = '+n(p), 'Positive class estimate: '+n(100*p,1)+'%'], bars:[bar('Class 0',1-p),bar('Class 1',p)], numbers:[p]};
    }
    case 'house-price': {
      const errors = [-10000,200000-a,-10000], mae = errors.reduce((s,e)=>s+Math.abs(e),0)/3, rmse = Math.sqrt(errors.reduce((s,e)=>s+e*e,0)/3);
      return {lines:['Actual prices: $100,000, $200,000, $300,000. First and third predictions stay $110,000 and $310,000.','Residuals ($): '+errors.join(', '),'MAE = $'+n(mae,2)+'; RMSE = $'+n(rmse,2)],bars:[bar('MAE ($)',mae,100000),bar('RMSE ($)',rmse,100000)],numbers:[mae,rmse]};
    }
    case 'credit-card-fraud': {
      const truth=[1,1,0,0,0,0], scores=[.90,.40,.60,.35,.20,.10];
      let tp=0,fp=0,fn=0,tn=0;
      scores.forEach((s,i)=>{if(s>=a){if(truth[i])tp++;else fp++;}else{if(truth[i])fn++;else tn++;}});
      const precision=tp+fp?tp/(tp+fp):null, recall=tp/(tp+fn);
      return {lines:['Scores (actual class): '+scores.map((s,i)=>n(s,2)+' ('+truth[i]+')').join(', '),'TP='+tp+', FP='+fp+', FN='+fn+', TN='+tn,'Precision = '+(precision===null?'undefined (no flags)':n(precision))+'; Recall = '+n(recall)],bars:[bar('True positive',tp,6),bar('False positive',fp,6),bar('False negative',fn,6),bar('True negative',tn,6)],numbers:[tp,fp,fn,tn,precision,recall]};
    }
    case 'customer-segmentation': {
      const points=[1,2,8,9], groups=[[],[]]; let inertia=0;
      points.forEach(x=>{const i=Math.abs(x-a)<=Math.abs(x-b)?0:1;groups[i].push(x);inertia+=(x-[a,b][i])**2;});
      const centers=groups.map(g=>g.reduce((s,x)=>s+x,0)/g.length);
      return {lines:['Points: 1, 2, 8, 9. Group A: '+groups[0].join(', ')+'; Group B: '+groups[1].join(', '),'Inertia with current centers = '+n(inertia,2),'Next centers = '+centers.map(x=>n(x,2)).join(', ')],bars:[bar('Current center A',a,10),bar('Current center B',b,10),bar('Updated center A',centers[0],10),bar('Updated center B',centers[1],10)],numbers:[inertia,...centers]};
    }
    case 'retail-forecasting': {
      const past=[100,120,90,130,110,140,a], mean=past.reduce((s,x)=>s+x,0)/7;
      return {lines:['Past seven days (£): '+past.join(', '),'lag_1 = '+a+'; lag_7 = 100','Trailing mean = '+past.reduce((s,x)=>s+x,0)+' / 7 = £'+n(mean,2)],bars:past.map((x,i)=>bar('t−'+(7-i)+' (£)',x,300)),numbers:[a,100,mean]};
    }
    case 'movie-recommender': {
      const score=.45*a+.55*b;
      return {lines:['Content contribution = 0.45 × '+n(a,2)+' = '+n(.45*a),'Collaborative contribution = 0.55 × '+n(b,2)+' = '+n(.55*b),'Hybrid score = '+n(score)],bars:[bar('Content',a),bar('Collaborative',b),bar('Hybrid',score)],numbers:[score]};
    }
    case 'disaster-tweets': {
      const tf=1+Math.log(a), idf=1+Math.log(11/(1+b)), weight=tf*idf;
      return {lines:['TF = 1 + ln('+a+') = '+n(tf),'IDF = 1 + ln(11 / '+(1+b)+') = '+n(idf),'Unnormalized weight = '+n(weight)],bars:[bar('Sublinear TF',tf,10),bar('Smoothed IDF',idf,10),bar('Weight',weight,10)],numbers:[tf,idf,weight]};
    }
    case 'digit-recognizer': {
      const pixels=[a,2,0,3,1,2,0,1,3], filter=[1,0,-1,1,0,-1,1,0,-1], products=pixels.map((x,i)=>x*filter[i]), sum=products.reduce((s,x)=>s+x,0), relu=Math.max(0,sum);
      return {lines:['Products: '+products.join(', '),'Sum = '+sum+' (zero bias); ReLU = '+relu],grid:{pixels,filter,products},bars:[bar('ReLU response',relu,5)],numbers:[sum,relu]};
    }
    case 'ai-content-creator': {
      const score=.4*a+.3*b+.2*c+.1*d;
      return {lines:['Weighted contributions: '+[.4*a,.3*b,.2*c,.1*d].map(x=>n(x,2)).join(' + '),'Manual rubric = '+n(score,2)+' / 5'],bars:[bar('Audience',a,5),bar('Facts',b,5),bar('CTA',c,5),bar('Readability',d,5),bar('Weighted rubric',score,5)],numbers:[score]};
    }
    case 'pdf-rag': {
      const stride=a-b, chunks=[];
      for(let start=0;start<20;start+=stride){const end=Math.min(start+a,20);chunks.push([start+1,end]);if(end===20)break;}
      return {lines:['Stride = '+a+' − '+b+' = '+stride,...chunks.map(([start,end],i)=>'Chunk '+(i+1)+': words '+start+'–'+end)],chunks,bars:[],numbers:[stride,chunks.length]};
    }
    case 'ai-research-assistant': {
      return {lines:['Lexical overlap = '+a+' of 5 query terms','Known fictional source ID: DEMO-1','Exact quote '+(b?'present: provenance check passes':'absent: reject citation')],bars:[bar('Matched query terms',a,5),bar('Quote provenance (0/1)',b,1)],numbers:[a,b]};
    }
    case 'model-to-production': {
      const shift=Math.abs(a-50)/10;
      return {lines:['|'+a+' − 50| / 10 = '+n(shift,2),'Threshold = 0.50; '+(shift>=.5?'drift flag':'below drift threshold')],bars:[bar('Standardized shift',shift,1.5),bar('Teaching threshold',.5,1.5)],numbers:[shift,Number(shift>=.5)]};
    }
    default: return null;
  }
}
