import React from "react";
import companyImg from "../../assets/Img1.jpg";

const Leader = () => {
  const executives = [
    { name: "OOO", position: "XXX", descrption: "설명", imgSrc: companyImg },
    { name: "OOO", position: "XXX", descrption: "설명", imgSrc: companyImg },
    { name: "OOO", position: "XXX", descrption: "설명", imgSrc: companyImg },
    { name: "OOO", position: "XXX", descrption: "설명", imgSrc: companyImg },
  ];

  const teamMembers = [
    {
      name: "OOO",
      position: "XXX",
      descrption: "설명",
      imgSrc: companyImg,
    },
    {
      name: "OOO",
      position: "XXX",
      descrption: "설명",
      imgSrc: companyImg,
    },
    {
      name: "OOO",
      position: "XXX",
      descrption: "설명",
      imgSrc: companyImg,
    },
    {
      name: "OOO",
      position: "XXX",
      descrption: "설명",
      imgSrc: companyImg,
    },
  ];
  return (
    <div className="container max-w-7xl mx-auto px-4 py-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          임원진 소개
        </h1>
        <p className="text-xl text-gray-600">소개말</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 mb-24 items-center">
        <div className="md:w-2/3">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">CEO 인삿말</h2>
          <div className="text-lg text-gray-600 space-y-6">
            <p>인사</p>
            <p>인삿말 문단1</p>
            <p>인삿말 문단2</p>
            <p className="font-semibold mt-8">ABC Company 대표이사 --- 드림</p>
          </div>
        </div>
        <div className="md:w-1/3">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={companyImg}
              className="w-full aspect-[3/4] object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="text-xl font-bold text-gray-800">OOO</h3>
              <p className="text-indigo-600">대표이사</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          경영진
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {executives.map((executive, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="aspect-square bg-gray-200">
                <img
                  src={executive.imageUrl}
                  alt={executive.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {executive.name}
                </h3>
                <p className="text-indigo-600 font-semibold mb-4">
                  {executive.position}
                </p>
                <p className="text-gray-600 font-semibold mb-4">
                  {executive.descrption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          핵심 구성원
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((teamMember, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="aspect-square bg-gray-200">
                <img
                  src={teamMember.imageUrl}
                  alt={teamMember.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {teamMember.name}
                </h3>
                <p className="text-indigo-600 font-semibold mb-4">
                  {teamMember.position}
                </p>
                <p className="text-gray-600 font-semibold mb-4">
                  {teamMember.descrption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leader;
