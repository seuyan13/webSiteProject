import React from "react";

const Service = () => {
  const servicesList = [
    {
      id: 1,
      title: "맞춤형 소프트웨어 개발",
      description:
        "고객의 요구에 맞춘 혁신적인 소프트웨어 솔루션을 제공합니다.",
      icon: "💻",
    },
    {
      id: 2,
      title: "클라우드 솔루션",
      description:
        "안전하고 확장 가능한 클라우드 인프라를 구축하고 관리합니다.",
      icon: "☁️",
    },
    {
      id: 3,
      title: "데이터 분석 및 AI",
      description:
        "데이터 기반 의사결정을 위한 분석 및 인공지능 솔루션을 제공합니다.",
      icon: "🤖",
    },
    {
      id: 4,
      title: "IT 컨설팅",
      description: "비즈니스 목표에 부합하는 최적의 IT 전략을 수립합니다.",
      icon: "📊",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-32 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          우리의 서비스
        </h1>
        <p className="text-xl text-gray-600">
          첨단 기술 솔루션으로 비즈니스 혁신을 지원합니다
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {servicesList.map((service) => (
          <div
            key={service.id}
            className="bg-white p-8 rounded-lg shadow-lg hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {service.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          왜 우리를 선택해야할까요?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">전문성</h3>
            <p className="text-gray-600">다양한 프로젝트 경험</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              전문가 팀
            </h3>
            <p className="text-gray-600">숙련된 개발자들</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              24/7 지원
            </h3>
            <p className="text-gray-600">연중무휴 지원 서비스</p>
          </div>
        </div>
      </div>

      <div className="mt-32">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          프로젝트 진행 프로세스
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: "01",
              title: "요구사항 분석",
              desc: "설명",
            },
            {
              step: "02",
              title: "설계 및 기획",
              desc: "설명2",
            },
            {
              step: "03",
              title: "개발 및 테스트",
              desc: "설명3",
            },
            {
              step: "04",
              title: "배포 및 유지보수",
              desc: "설명4",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="relative p-6 bg-white rounded-xl shadow-mx"
            >
              <div className="text-blue-600 text-5xl font-bold mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-32 bg-blue-600 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">서브 타이틀</h2>
        <p className="text-xl mb-8">한줄</p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300">
          문의하기
        </button>
      </div>
    </div>
  );
};

export default Service;
