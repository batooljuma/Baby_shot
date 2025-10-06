import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import moment from 'moment';
import IconsBar from "./Icon1";
import "./HomePage.css";
import right1 from '../images/s-removebg-preview.png';
import ph2 from '../images/2 copy.jpg'; 
import ph3 from '../images/3.jpg'; 
import ph4 from '../images/4.jpg'; 
import ph5 from '../images/5.webp'; 
import ph6 from '../images/6.jpeg'; 
import ph7 from '../images/7.webp'; 
import ph1 from '../images/1.webp'; 
import ph8 from '../images/8.jpeg'; 
import ph9 from '../images/9.jpeg'; 
import ph99 from '../images/38315-speech-therapy.gif'; 

import ph10 from '../images/burn.gif'; 
import ph11 from '../images/choking.png'; 
import ph12 from '../images/fall.gif'; 
import ph13 from '../images/bite.gif'; 
import ph14 from '../images/poisoning.gif'; 
import ph15 from '../images/drowning.gif'; 

import ll from '../images/eb1a38cca9b8f5870b3055bae833edf4-removebg-preview (1).png'; 
import rr from '../images/2a605a75fcc7dc60f6d18def5ee606f2-removebg-preview.png'; 

const HomePage = () => {
  const [showOverlay1, setShowOverlay1] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [tips, setTips] = useState([]);
  const interests = [
    "تغذية",
    "رضاعة طبيعية",
    "نصائح حمل",
    "صحة نفسية",
    "تربية إيجابية",
    "التعامل مع النوم",
  ];

  const tipsData = {
    "تغذية": "تناولي الأطعمة الغنية بالحديد مثل السبانخ والبقوليات لدعم صحتك وصحة طفلك، واحرصي على شرب كمية كافية من الماء يوميًا.",
    "رضاعة طبيعية": "الرضاعة الطبيعية ليست فقط غذاءً متكاملًا لطفلك، بل تساهم أيضًا في تعزيز رابطك العاطفي معه وتحميه من الأمراض.",
    "نصائح حمل": "احرصي على زيارة الطبيب بانتظام لمتابعة نمو الجنين، وتناولي مكملات حمض الفوليك لتجنب أي مشاكل تطورية للجنين.",
    "صحة نفسية": "خصصي وقتًا يوميًا لممارسة الاسترخاء أو التأمل لتحسين صحتك النفسية وتقليل التوتر الناتج عن الأمومة أو الحمل.",
    "تربية إيجابية": "استخدمي العبارات الإيجابية عند التوجيه، مثل 'أنا فخورة بك'، لتعزيز ثقة طفلك بنفسه وتشجيعه على السلوك الجيد.",
    "التعامل مع النوم": "اجعلي وقت النوم روتينًا مريحًا مثل قراءة قصة أو تشغيل موسيقى هادئة لتساعدي طفلك على الاسترخاء والنوم بسهولة."
  };
  
  useEffect(() => {
    const initializeData = async () => {
    
    
      const tokenData = getTokenData();

      if (!tokenData.email) {
      return;
    }

      const interestsKey = `momInterests_${tokenData.email}`;
      const storedInterests = localStorage.getItem(interestsKey);

      if (!storedInterests) {
        setShowOverlay1(true);
      } else {
        setSelectedInterests(JSON.parse(storedInterests));
      }
    };

    initializeData();
  }, []);

  useEffect(() => {
    if (selectedInterests.length > 0) {
      const randomTips = selectedInterests
        .map((interest) => tipsData[interest])
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      setTips(randomTips);
    }
  }, [selectedInterests]);

  const handleSelectInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleConfirm = async () => {
    const tokenData = getTokenData();

    if (!tokenData.email) return;

    const interestsKey = `momInterests_${tokenData.email}`;
    localStorage.setItem(interestsKey, JSON.stringify(selectedInterests));
    setShowOverlay1(false);
  };


  const [parent, setParent] = useState({
    name: "",
    husbandName: "",
    id: "",
  });

  const [children, setChildren] = useState([]);
  const getTokenData = () => {
    const token = localStorage.getItem("token");
    if (token) {
      const decodedToken = jwtDecode(token);
      return decodedToken;
    }
    return null;
  };

  const fetchParentData = async () => {
    const tokenData = getTokenData();
    if (!tokenData || !tokenData.email || !tokenData.id) {
      console.error("No valid token data found");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8888/APIS/getnamePerantbyemail/${tokenData.email}`);
      const data = await response.json();
      if (data && data.users && data.users.length > 0) {
        setParent({
          name: data.users[0].name,
          husbandName: data.users[0].husbandName,
          id: tokenData.id,
        });
      }
    } catch (error) {
      console.error("Error fetching parent data:", error);
    }
  };
  const [fetchedChildrenIds, setFetchedChildrenIds] = useState(new Set());
  const getChildAdvice = (ageInMonths) => {
    if (ageInMonths <= 4) {
      return "يُنصح بالرضاعة الطبيعية فقط خلال هذه الفترة.";
    } else if (ageInMonths >= 5 && ageInMonths <= 6) {
      return "يُفضل إدخال الطعام الصلب عند بلوغ الطفل عمر 6 أشهر.";
    } else if (ageInMonths >= 7 && ageInMonths <= 12) {
      return "تابعي حركة الطفل وتأكد من توفير بيئة آمنة له.";
    } else if (ageInMonths >= 13 && ageInMonths <= 18) {
      return "راقب تطور كلام الطفل وشجعه على النطق.";
    } else if (ageInMonths >= 19 && ageInMonths <= 36) {
      return "ساعدي الطفل على تكوين جمل بسيطة وتوسيع مفرداته.";
    } else if (ageInMonths >= 37 && ageInMonths <= 60) {
      return "يُنصح بالبدء في تعريف الطفل على الروضة وأنشطتها.";
    } else if (ageInMonths >= 61 && ageInMonths <= 120) {
      return "شجعي الطفل على الألعاب الجماعية لتعزيز مهاراته الاجتماعية.";
    } else if (ageInMonths > 120) {
      return "ركزي على التربية والنقاش المفتوح لتوجيه الطفل خلال فترة المراهقة.";
    }
    return "لا يوجد توصيات محددة.";
  };
  const fetchChildrenData = async (parentId) => {
    try {
      const response = await fetch(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
      const data = await response.json();
      if (data && data.users) {
        setChildren(data.users);
        console.log("child is : ",data.users)
      }
    } catch (error) {
      console.error("Error fetching children data:", error);
    }
  };

  async function fetchChildAge(childId) {
    try {
      const response = await fetch(`http://localhost:8888/APIS/childinfo/${childId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const result = await response.json();
      const ageInMonths = result.child_info.Childs_age_in_months;
  
      console.log(`Child ID: ${childId}, Child's Age in Months: ${ageInMonths}`);
  
      setChildren((prevChildren) =>
        prevChildren.map((child) =>
          child.child_id === childId ? { ...child, ageInMonths } : child
        )
      );
    } catch (error) {
      console.error(`Failed to fetch data for Child ID: ${childId}`, error);
    }
  }
  
  useEffect(() => {
    children.forEach((child) => {
      if (!fetchedChildrenIds.has(child.child_id)) {
        fetchChildAge(child.child_id); 
        setFetchedChildrenIds((prev) => new Set(prev).add(child.child_id)); 
      }
    });
  }, [children, fetchedChildrenIds]);
  
  


  useEffect(() => {
    if (parent.id) {
      fetchChildrenData(parent.id);
    }
  }, [parent.id]);





  const homeAccidents = [
    {
      name: "الحروق",
      image: ph10,
      advice: "في حالة الحروق البسيطة، اغسلي المنطقة بالماء البارد لعدة دقائق ثم ضعي مرهم مهدئ. في حالات الحروق الشديدة، استشيري الطبيب فوراً."
    },
    {
      name: "الاختناق",
      image: ph11,
      advice: "إذا كان الطفل يختنق، قومي بإعطائه بعض الضربات الخفيفة على الظهر أو استخدمي مناورة هيمليك في حالة الضرورة."
    },
    {
      name: "السقوط",
      image: ph12, 
      advice: "في حالة السقوط، تأكدي من عدم وجود جروح خطيرة، وإذا ظهرت أي أعراض غريبة مثل الدوار أو الألم الشديد، اتصلي بالطبيب."
    },
    {
      name: "العضات",
      image: ph13,
      advice: "اغسلي مكان العضة جيدًا بالماء والصابون، ثم ضعي مضاد حيوي إذا لزم الأمر. استشيري الطبيب إذا ظهرت علامات عدوى."
    },
    {
      name: "التسمم",
      image: ph14,
      advice: "في حالة التسمم، اتصلي بأقرب مركز طبي فورًا. إذا كان الطفل قد ابتلع مادة سامة، لا تحاولي التسبب في التقيؤ دون استشارة الطبيب."
    },
    {
      name: "الغرق",
      image:ph15,
      advice: "في حالة الغرق، قومي بإجراء الإنعاش القلبي الرئوي فورًا حتى وصول الطوارئ."
    }
  ];
  const [currentAccidents, setCurrentAccidents] = useState(homeAccidents.slice(0, 2));

 
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAccidents((prevAccidents) => {
        if (prevAccidents[0].name === homeAccidents[0].name) {
          return homeAccidents.slice(2, 4); 
        } else if (prevAccidents[0].name === homeAccidents[2].name) {
          return homeAccidents.slice(4, 6); 
        } else {
          return homeAccidents.slice(0, 2); 
        }
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  





  useEffect(() => {
    fetchParentData();
  }, []);

  useEffect(() => {
    if (parent.id) {
      fetchChildrenData(parent.id);
    }
  }, [parent.id]);

  const [showOverlay, setShowOverlay] = useState(null);

  const closeOverlay = () => setShowOverlay(null);


  return (
   
      <div>
      <IconsBar />
      
      <div className="home1" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
  <img src={right1} alt="Right Side" style={{ width: '30%', height: '100%' }} />
  <div style={{ flex: '1', textAlign: 'center', padding: '0 20px' }}>
    <h1 style={{fontSize:"40px"}}>BabyShot مرحبا  {parent.name} | {parent.husbandName} في </h1>
    <p style={{fontSize:"20px"}}> 💕 إن صحة طفلك هي أولويتنا، والطُعومات في موعدها المناسب تُعد خطوة أساسية لحمايته من الأمراض وتعزيز مناعته. احرصي دائمًا على متابعة جدول التطعيمات ليكبر طفلك بصحة وسعادة</p>
  </div>
</div>

      

    <div className="main-container11">
      <div className="card11" onClick={() => setShowOverlay('pregnancy')}>
        <i className="fas fa-baby" style={{ fontSize: '50px', color: '#7494ec' }}></i>
        <h3>نصائح للحامل</h3>
        <p>اتبعي نظامًا صحيًا واعتني بنفسك وبجنينك.</p>
        <button>عرض المزيد</button>
      </div>

      <div className="card11" onClick={() => setShowOverlay('vaccinations')}>
        <i className="fas fa-syringe" style={{ fontSize: '50px', color: '#7494ec' }}></i>
        <h3>التطعيمات</h3>
        <p>حماية الأطفال من الأمراض تبدأ بالتطعيم.</p>
        <button>عرض المزيد</button>
      </div>

      <div className="card11" onClick={() => setShowOverlay('breastfeeding')}>
        <i className="fas fa-hands-holding-child" style={{ fontSize: '50px', color: '#7494ec' }}></i>
        
        <h3>الرضاعة الطبيعية</h3>
        <p>الرضاعة الطبيعية هي أساس تغذية الطفل.</p>
        <button>عرض المزيد</button>
      </div>

      <div className="card11" onClick={() => setShowOverlay('childCare')}>
        <i className="fas fa-stethoscope" style={{ fontSize: '50px', color: '#7494ec' }}></i>
        <h3>العناية بالطفل المريض</h3>
        <p>نصائح لرعاية الطفل المريض.</p>
        <button>عرض المزيد</button>
      </div>

      {/* ديف عرض المزيد */}
      {showOverlay && (
        <div className="overlay11" onClick={closeOverlay}>
          <div className="overlay-content11" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn11" onClick={closeOverlay}>×</button>
            {showOverlay === 'pregnancy' && (
  <div>
    <h2>نصائح للحامل</h2>
    <p>للعناية بصحتك وصحة جنينك، إليك مجموعة من النصائح الهامة:</p>
    <ul dir="rtl">
      <li><strong>تغذية الحامل:</strong> تناولي أطعمة متوازنة غنية بالبروتينات، الفيتامينات، والكالسيوم، مثل الألبان، الفواكه، والخضروات.</li>
      <li><strong>المقويات والمغذيات:</strong> استشيري طبيبك بشأن المكملات الغذائية اللازمة مثل حمض الفوليك والحديد لدعم نمو الجنين.</li>
      <li><strong>النظافة الشخصية:</strong> احرصي على نظافتك اليومية لتجنب العدوى، مع استخدام منتجات آمنة خلال الحمل.</li>
      <li><strong>التمارين الرياضية:</strong> مارسي الرياضة الخفيفة مثل المشي أو اليوغا لتقوية جسمك وتحسين المزاج.</li>
      <li><strong>راحة النفسية:</strong> احرصي على الابتعاد عن التوتر وممارسة التأمل أو الأنشطة التي تساعدك على الاسترخاء.</li>
      <li><strong>زيارة الطبيب:</strong> تابعي مع طبيبك بشكل دوري للاطمئنان على صحتك وصحة الجنين.</li>
    </ul>
  </div>
)}
{showOverlay === 'vaccinations' && (
  <div>
    <h2>التطعيمات</h2>
    <p>التطعيمات أساسية لحماية طفلك من الأمراض المعدية والخطيرة. تقدم وزارة الصحة الفلسطينية برنامج تطعيم وطني شامل:</p>
    <ul dir="rtl">
      <li>السل</li>
      <li>التهاب الكبد (ب)</li>
      <li>شلل الأطفال</li>
      <li>السعال الديكي</li>
      <li>الكزاز</li>
      <li>الدفتيريا</li>
      <li>الحصبة</li>
      <li>الحصبة الألمانية</li>
      <li>التهاب المكورات الرئوية</li>
      <li>الإسهال الناتج عن فايروس روتا</li>
    </ul>
    <p dir="rtl">تحديثات البرنامج الوطني للتطعيم تعتمد على اللجنة الوطنية للتطعيم ووزارة الصحة. يرجى مراجعة طبيبك أو المركز الصحي للتأكد من جدول التطعيمات المحدث.</p>
  </div>
)}
{showOverlay === 'breastfeeding' && (
  <div>
    <h2>الرضاعة الطبيعية</h2>
    <p>الرضاعة الطبيعية تقدم فوائد صحية عديدة للأم والطفل:</p>
    <ul dir="rtl">
      <li><strong>للطفل:</strong> 
        <ul dir="rtl">
          <li>تعزيز المناعة وحمايته من الأمراض.</li>
          <li>تحسين النمو العقلي والجسدي.</li>
          <li>تقليل مخاطر الحساسية.</li>
        </ul>
      </li>
      <li><strong>للأم:</strong> 
        <ul dir="rtl">
          <li>تقليل خطر الإصابة بسرطان الثدي والمبيض.</li>
          <li>تعزيز الرابطة العاطفية مع الطفل.</li>
          <li>مساعدة الجسم على العودة إلى وضعه الطبيعي بعد الولادة.</li>
        </ul>
      </li>
    </ul>
    <p dir="rtl"><strong>تغذية الطفل:</strong> بعد الستة أشهر الأولى، قدمي لطفلك الأطعمة المغذية المناسبة لعمره بجانب الرضاعة.</p>
  </div>
)}
{showOverlay === 'childCare' && (
  <div>
    <h2>العناية بالطفل المريض</h2>
    <p>الأطفال قد يعانون من مشاكل صحية شائعة، إليك نصائح للتعامل مع أبرزها:</p>
    <ul dir="rtl">
      <li><strong>الإسهالات:</strong> 
        <ul dir="rtl">
          <li>قدمي لطفلك سوائل بكثرة لتعويض الترطيب المفقود.</li>
          <li>استشيري الطبيب إذا استمرت الحالة أو لاحظتِ علامات الجفاف.</li>
        </ul>
      </li>
      <li><strong>القحة:</strong> 
        <ul dir="rtl">
          <li>استخدمي مرطبات الهواء الدافئة لتخفيف الأعراض.</li>
          <li>تقديم مشروبات دافئة مثل اليانسون أو العسل (للأطفال فوق سن السنة).</li>
        </ul>
      </li>
      <li><strong>تسنين الأطفال:</strong> 
        <ul dir="rtl">
          <li>استخدمي جل مخصص للتسنين لتخفيف الألم.</li>
          <li>قدمي لطفلك ألعاب تسنين مبردة لتخفيف الانزعاج.</li>
        </ul>
      </li>
    </ul>
  </div>
)}

          </div>
        </div>
      )}
    </div>

    <div className="content1">
        <div className="development-container1">
            
  <h1 className="title1">تطور الطفل</h1>
  <p className="subtitle1">
    عزيزتي الأم/عزيزي الأب، ملاحظة وجود اختلاف في التطور عند الأطفال، وعند ظهور تأخر في دور تطوره إذا كانت الإجابة على الأسئلة التالية بـ "لا"، يرجى الذهاب إلى مركز صحي.
  </p>

  <div className="development-section1" dir="rtl">
    <div className="development-stage1">
    <img src={ph1} alt="تطور الطفل" style={{width:150,height:100}}/>
      <h3>أقل من 6 أسابيع</h3>
      <ul dir="rtl">
        <li>يضع رأسه</li>
        <li>يتفاعل مع امه وهو بحضنها</li>
        <li>يتبع بعينيه الضوء والصوت القريب</li>
        <li>يهدأ إذا حملته امه</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph2} alt="تطور الطفل"style={{width:150,height:100}} />
      <h3>من 6 أسابيع وحتى 3 أشهر</h3>
      <ul dir="rtl">
        <li>يبتسم عندما يسمع صوت امه</li>
        <li>يرفع رأسه لبضع لحظات وهو مستلقٍ على بطنه</li>
        <li>يتابع الحركة بعينيه</li>
        <li>يصدر أصواتاً</li>
        <li>يحب النظر إلى الوجوه</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph3} alt="تطور الطفل"style={{width:120,height:100}} />
    <h3>من 3 أشهر وحتى 6 أشهر</h3>
      <ul dir="rtl">
        <li>يستطيع أن يركز على شيء لفترة أطول</li>
        <li>يجلس بدون دعم لبضع لحظات</li>
        <li>يمد يديه ليلمس الأشياء القريبة</li>
        <li>يتجاوب مع الأهل والغرباء بشكل مختلف</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph4} alt="تطور الطفل" style={{width:140,height:100}}/>
      <h3>من 6 أشهر وحتى 12 شهر</h3>
      <ul dir="rtl">
        <li>يستطيع الجلوس بدون مساعدة</li>
        <li>يبدأ بالزحف أو الحركة نحو الأمام</li>
        <li>يصدر كلمات مثل "ماما" و"بابا"</li>
        <li>يستمتع بالتفاعل مع المحيط</li>
      </ul>
    </div>
     <div className="development-stage1">
    <img src={ph5} alt="تطور الطفل" style={{width:140,height:100}}/>

      <h3>من 12 شهر وحتى 18 شهر</h3>
      <ul dir="rtl">
        <li>يقف ويمشي بدون مساعدة</li>
        <li>يبدأ باستخدام بعض الكلمات</li>
        <li>يستطيع التقاط الأشياء بسهولة بيديه</li>
        <li>يقلد الأنشطة البسيطة التي يراها من الكبار</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph6} alt="تطور الطفل" style={{width:140,height:100}}/>

      <h3>من 18 شهر وحتى 24 شهر</h3>
      <ul dir="rtl">
        <li>يمشي بثبات وبدون مساعدة</li>
        <li>يبدأ بالتفاعل مع الأطفال الآخرين</li>
        <li>يبني جمل قصيرة مكونة من كلمتين إلى ثلاث كلمات</li>
        <li>يستمتع باللعب بألعاب التركيب أو الكرة</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph7} alt="تطور الطفل" style={{width:120,height:100}}/>

      <h3>من 24 شهر وحتى 36 شهر</h3>
      <ul dir="rtl">
        <li>يصعد الدرج بشكل صحيح</li>
        <li>يتحدث بجمل أطول ويبدأ بفهم الأوامر</li>
        <li>يحب اللعب بالألعاب التفاعلية مثل الرسم والتلوين</li>
        <li>يتعرف على الألوان والأشكال الأساسية</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph8} alt="تطور الطفل" style={{width:120,height:100}}/>

      <h3>من ثلاث سنوات وحتى أربع سنوات</h3>
      <ul dir="rtl">
        <li>يقلد الكبار وينفذ التعليمات</li>
        <li>يتحدث بشكل مفهوم ويستخدم جمل كاملة</li>
        <li>يستطيع تمييز بعض الألوان والأشكال</li>
        <li>يلعب مع الأطفال الآخرين ويستمتع بالتفاعل الاجتماعي</li>
      </ul>
    </div>

    <div className="development-stage1">
    <img src={ph9} alt="تطور الطفل" style={{width:120,height:100}}/>

      <h3>من أربع سنوات وحتى خمس سنوات</h3>
      <ul dir="rtl">
        <li>يتحدث بطلاقة ويمكنه التعبير عن نفسه بوضوح</li>
        <li>يبدأ بالكتابة أو الرسم</li>
        <li>يشارك في الألعاب الجماعية مع الآخرين</li>
        <li>يستطيع العد وتمييز الأرقام البسيطة</li>
      </ul>
    </div>
    </div>
    </div>
    </div>




  <div className="currentAccidents" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>

      <div className="accidents-container" style={{ display: 'flex', flexDirection: 'column', width: 'calc(100% - 180px)', marginLeft: '160px' }}>
      <div>  <h1
       style={{marginLeft:"-60px"}}
      >الحوادث المنزلية</h1></div> {currentAccidents.map((accident, index) => (
          <div key={index} style={{
            display: 'flex',
            justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
            alignItems: 'center',
            marginBottom: '10px',
            marginLeft:"-45px",
            width:"100%",
            padding: '15px',
           
          }}>
            {index % 2 === 0 ? (
              <>
                <img src={ll} alt="Home" style={{ marginLeft:"100px", left: '0', top: '0', width: '350px', height: '270px' }} />

                <div style={{
                  textAlign: 'center',
                  backgroundColor: '#fff',
                  padding: '10px',
                  borderRadius: '10px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                marginLeft:"5%",
                  width: '35%',
                  height:'250px'
                }}>      <img src={accident.image} alt={accident.name} style={{ width: '100px', height: '100px', borderRadius: '50%', marginRight: '15px' }} />

                  <h3>{accident.name}</h3>
                  <p>{accident.advice}</p>
                </div>
              </>
            ) : (
              <>
                <div style={{
                  textAlign: 'center',
                  backgroundColor: '#fff',
                  padding: '10px',
                  borderRadius: '10px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  marginRight:"6.5%",
                  width: '35%',
                  height:'250px'
                }}> <img src={accident.image} alt={accident.name} style={{ width: '100px', height: '100px', borderRadius: '50%', marginLeft: '15px' }} />

                  <h3>{accident.name}</h3>
                  <p>{accident.advice}</p>
                </div>  <img src={rr} alt="Home" style={{ marginRight:"100px", left: '0', top: '0',width: '330px', height: '270px' }} />

              </>
            )}
          </div>
        ))}
      </div>
    </div>



    <div className="forMom containerv">
    <div className="advice-section leftv">
    <h3 style={{ color: "#7494ec" }}> : نصائح لك</h3>

  {children.length > 0 ? (
    children.map((child) => (
     
     
     <div key={child.child_id} className="child-advice">

        <ul dir="rtl">
          
            <li >
            <p>{getChildAdvice(child.ageInMonths)}</p>

            </li>
         
        </ul>
      
      
      </div>
    ))
  ) : (
    <p>    الطفولة هي مرحلة مهمة في حياة كل إنسان، وتحتاج إلى دعم وتوجيه
.
      ان كان لديكِ اطفال حديثاً توجهي لاحدى العيادات لتسجيله
    </p>
  )}

</div>
<div className="center">

<img src={ph99} alt="Right Side" style={{ width: '50%', height: '100%' }} />
</div>



<div  className="rightv">
  {showOverlay1 && (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: "#4e6bbd",
          color: "#fff",
          textAlign: "center",
          padding: "30px",
          borderRadius: "20px",
          width: "500px",
          height: "530px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.5)",
          fontFamily: "'Roboto', sans-serif",
        }}
      >
        <h1 style={{ fontSize: "25px", marginBottom: "2px", fontWeight: "800", color: "#fff" }}>
          يرجى اختيار اهتماماتك
        </h1>
        <div style={{ marginBottom: "20px", maxHeight: "400px" }}>
          {interests.map((interest) => (
            <label
              key={interest}
              style={{
                display: "block",
                backgroundColor: "#4f6bbd",
                padding: "15px",
                marginBottom: "12px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                color: "#ecf0f1",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#7494ec";
                e.target.style.boxShadow = "0 4px 16px rgba(0, 0, 0, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#4f6bbd";
                e.target.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
              }}
            >
              <input
                type="checkbox"
                value={interest}
                checked={selectedInterests.includes(interest)}
                onChange={() => handleSelectInterest(interest)}
                style={{
                  marginRight: "15px",
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                  accentColor: "#9bbdf0",
                }}
              />
              <span>{interest}</span>
            </label>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <button
            onClick={handleConfirm}
            style={{
              backgroundColor: "#3a58a0",
              color: "#fff",
              padding: "12px 24px",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
               }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#7494ec";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#3a58a0";
            }}
          >
            موافق
          </button>
          <button
            onClick={() => setShowOverlay1(false)}
            style={{
              backgroundColor: "#e74c3c",
              color: "#fff",
              padding: "12px 24px",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 6px 12px rgba(231, 76, 60, 0.4)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#c0392b";
              e.target.style.boxShadow = "0 8px 16px rgba(231, 76, 60, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#e74c3c";
              e.target.style.boxShadow = "0 6px 12px rgba(231, 76, 60, 0.4)";
            }}
          >
            لاحقاً
          </button>
        </div>
      </div>
    </div>
  )}
  <div style={{ padding: "20px", color: "#2c3e50" }}>
    {tips.length > 0 ? (
      <div   style={{width:"150%",marginLeft:"-100px"}}>
        <h3 style={{ color: "#7494ec" }}>  : نصائح لك  </h3>
        <ul dir="rtl">
          {tips.map((tip, index) => (
            <li key={index} style={{ fontSize: "16px" }}>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    ) : (
      <p style={{ fontSize: "16px" }}>
                <h3 style={{ color: "#7494ec" }}>  : نصيحة لك  </h3>

"تذكري دائمًا أن الرعاية الصحية المبكرة تساهم بشكل كبير في صحة طفلك على المدى الطويل. احرصي على متابعة مواعيد التطعيم والزيارات الطبية بشكل منتظم، وحافظي على التواصل مع الأطباء لمناقشة أي استفسارات أو مخاوف قد تكون لديك. أيضًا، لا تنسي أهمية التغذية السليمة والنوم الكافي في نمو طفلك وتطوره."      </p>
    )}
  </div>
</div>

</div>
<div className="finall">

</div>
       
        <ToastContainer />
      </div>
    
  );
};

export default HomePage;
