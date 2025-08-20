import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const questions = [
  {
    id: 1,
    question: "أي نوع من السيارات تبحث عنه؟",
    options: ["سيدان", "SUV", "هاتشباك", "بيك أب", "كوبيه"],
  },
  {
    id: 2,
    question: "هل تفضل العلامات المحلية أم الدولية؟",
    options: ["أي علامة", "يابانية", "كورية", "أوروبية", "صينية"],
  },
  {
    id: 3,
    question: "ما تفضيلك من حيث الأداء؟",
    options: ["توفير استهلاك الوقود", "متوازن", "أداء عالي"],
  },
  {
    id: 4,
    question: "كم تحتاج من المساحة؟",
    options: ["مدمجة", "متوسطة", "كبيرة (للعائلة)"],
  },
  {
    id: 5,
    question: "ما هو نطاق ميزانيتك؟",
    options: ["أقل من 20,000$", "20,000$ - 35,000$", "35,000$ - 50,000$", "أكثر من 50,000$"],
  },
];

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const totalSteps = questions.length;

  const handleOptionClick = (option: string) => {
    setAnswers({ ...answers, [step]: option });
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const getRecommendation = () => {
    // منطق بسيط للتوصية
    if (answers[0] === "SUV" && answers[1] === "صينية") return "Chery Tiggo 7 Pro";
    if (answers[0] === "سيدان" && answers[1] === "يابانية") return "Toyota Corolla";
    if (answers[2] === "أداء عالي") return "BMW 3 Series";
    return "Hyundai Elantra";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-floating p-8">
            {/* شريط التقدم */}
            <div className="w-full bg-muted h-2 rounded-full mb-8">
              <div
                className="bg-gradient-hero h-2 rounded-full transition-all"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>

            {step < totalSteps ? (
              <>
                <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                  {questions[step].question}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {questions[step].options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleOptionClick(option)}
                      className={`p-4 rounded-2xl border text-lg font-medium transition-all ${
                        answers[step] === option
                          ? "bg-gradient-hero text-primary-foreground shadow-md"
                          : "bg-background hover:bg-muted border-border text-foreground"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={step === 0}
                  >
                    <ArrowLeft className="w-5 h-5 ml-2" /> رجوع
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!answers[step]}
                    className="btn-hero"
                  >
                    {step === totalSteps - 1 ? "إنهاء" : "التالي"}
                    <ArrowRight className="w-5 h-5 mr-2" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  التوصية الخاصة بك
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  بناءً على تفضيلاتك، نوصي بـ:
                </p>
                <div className="p-6 rounded-2xl bg-gradient-hero text-primary-foreground text-2xl font-semibold shadow-md">
                  {getRecommendation()}
                </div>
                <div className="mt-8">
                  <Button variant="outline" onClick={() => setStep(0)}>
                    إعادة الاختبار
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Quiz;