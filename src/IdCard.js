import React, { useRef } from "react";
import "./IdCard.css";
import html2canvas from "html2canvas";

function IdCard({ data }) {
  const cardRef = useRef();

  const downloadPNG = async () => {
    // ensure images are loaded
    const imgs = cardRef.current.querySelectorAll('img');
    await Promise.all(
      Array.from(imgs).map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((res) => (img.onload = img.onerror = res));
      })
    );

    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      allowTaint: true,
      scale: 2,
      backgroundColor: null
    });

    const link = document.createElement("a");
    const fileBase = data.cin || data.name || `philanthropist-id-${Date.now()}`;
    link.download = `${fileBase}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const printCard = () => window.print();

  return (
    <div className="previewSection">

      <div
        className="card"
        ref={cardRef}
        style={{
          backgroundImage: data.background
            ? `url(${data.background})`
            : "none"
        }}
      >
        <div className="photo">
          {data.image && <img src={data.image} alt="" />}
        </div>

        <div className="details">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Date of Birth:</b> {data.dob}</p>
          <p><b>Blood Group:</b> {data.blood}</p>
          <p><b>CIN:</b> {data.cin}</p>

          <div className="dates">
            <span><b>ISS:</b> {data.iss}</span>
            <span><b>EXP:</b> {data.exp}</span>
          </div>
        </div>

        {/* bottom-left photo removed per request */}

        <div className="qr">
          {data.rightImage ? (
            <img src={data.rightImage} alt="right" />
          ) : (
            <div className="rightText">{data.rightText}</div>
          )}
        </div>

      </div>

      <div className="buttons">
        <button onClick={downloadPNG}>Download PNG</button>
        <button onClick={printCard}>Print</button>
      </div>

    </div>
  );
}

export default IdCard;