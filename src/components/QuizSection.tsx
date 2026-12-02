import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hueData';

export const QuizSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const getRankInfo = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        title: 'Thổ địa Cố Đô Huế',
        message: 'Xuất sắc tuyệt đối! Bạn nắm rất vững kiến thức về di sản lẫn tinh hoa ẩm thực xứ Huế.',
      };
    }
    if (finalScore >= 3) {
      return {
        title: 'Hướng dẫn viên Nhí Tài năng',
        message: 'Rất tốt! Bạn đã hiểu nhiều nét đẹp đặc trưng của mảnh đất sông Hương núi Ngự.',
      };
    }
    return {
      title: 'Tân binh Khám phá Di sản',
      message: 'Khởi đầu thú vị! Hãy đọc thêm phần Khám phá và Ẩm thực phía trên rồi thử sức lại nhé.',
    };
  };

  const progressPercent = ((currentIndex + (completed ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section
      id="tro-choi"
      className="py-16 sm:py-24 bg-[#EFE9DC] border-t border-[#E2D9C8]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9B1C2E]">
            Mini-game Tương tác · 5 Câu hỏi
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A17] mt-2 text-balance">
            Thử tài Thổ địa Cố Đô Huế
          </h2>
          <p className="text-[15px] text-[#4E443C] mt-3 leading-relaxed">
            Kiểm tra nhanh kiến thức của bạn về các địa danh lịch sử và món ngon đặc sản sau chuyến tham quan trực tuyến.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E2D9C8] p-6 sm:p-8 shadow-sm">
          {!completed ? (
            <div>
              {/* Progress & Score Bar */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2D9C8]">
                <div className="text-xs font-medium text-[#6B5E53]">
                  <span>{currentQuestion.topic}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums font-semibold text-[#1F1A17]">
                    Câu {currentIndex + 1}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#0F6B66] font-mono tabular-nums">
                  Điểm hiện tại: {score}/{QUIZ_QUESTIONS.length}
                </div>
              </div>

              {/* Thin Progress Rail */}
              <div className="w-full h-1.5 bg-[#E2D9C8] rounded-full overflow-hidden mt-4 mb-6">
                <div
                  className="h-full bg-[#9B1C2E] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Question */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1A17] leading-snug text-balance">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="mt-6 grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let stateStyle =
                    'bg-white border-[#E2D9C8] text-[#1F1A17] hover:border-[#9B1C2E] hover:bg-[#9B1C2E]/5';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      stateStyle = 'bg-[#0F6B66]/10 border-[#0F6B66] text-[#0D4F4B]';
                    } else if (isThisSelected) {
                      stateStyle = 'bg-[#9B1C2E]/10 border-[#9B1C2E] text-[#7F1524]';
                    } else {
                      stateStyle = 'bg-white/60 border-[#E2D9C8] text-[#786C5E] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full flex items-center justify-between gap-4 text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-colors ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${stateStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold w-6 h-6 rounded-md bg-[#EFE9DC] text-[#1F1A17] flex items-center justify-center shrink-0 tabular-nums">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isAnswered && isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6B66] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Đúng</span>
                        </span>
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B1C2E] shrink-0">
                          <XCircle className="w-4 h-4" />
                          <span>Chưa đúng</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation */}
              {isAnswered && (
                <div className="mt-6 rounded-xl bg-white border border-[#E2D9C8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p
                      className={`text-sm font-bold flex items-center gap-1.5 ${
                        isCorrect ? 'text-[#0F6B66]' : 'text-[#9B1C2E]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Chính xác! Bạn trả lời rất chuẩn.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>
                            Chưa đúng rồi — Đáp án đúng là:{' '}
                            {currentQuestion.options[currentQuestion.correctIndex]}
                          </span>
                        </>
                      )}
                    </p>
                    <p className="text-sm text-[#4E443C] leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium hover:bg-[#7F1524] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Câu tiếp theo' : 'Xem kết quả'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Final Result View */
            <div className="py-6 text-center max-w-lg mx-auto space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#C58B2A]/15 text-[#9B1C2E] flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0F6B66]">
                  Hoàn thành thử thách
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1A17] mt-1">
                  {getRankInfo(score).title}
                </h3>
                <p className="font-mono text-3xl font-bold text-[#9B1C2E] mt-3 tabular-nums">
                  {score} / {QUIZ_QUESTIONS.length} điểm
                </p>
                <p className="text-[15px] text-[#4E443C] mt-3 leading-relaxed">
                  {getRankInfo(score).message}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium hover:bg-[#7F1524] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Chơi lại</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
