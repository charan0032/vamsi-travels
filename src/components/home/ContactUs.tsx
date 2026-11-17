import BookingForm from "./BookingForm";
export default function ContactUs() {
  return (
    <div className="contactUs" id="contact">
      <h2 className="text-3xl font-bold">Contact Us</h2>
      <div className="inner-contactUs">
<BookingForm/>        <div className="contactLocation">
          <iframe title="Vamsi Travels Kakinada location" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3816.21863395795!2d82.23188867515536!3d16.96379268385295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDU3JzQ5LjciTiA4MsKwMTQnMDQuMSJF!5e0!3m2!1sen!2sin!4v1754752809173!5m2!1sen!2sin"></iframe>
        </div>
      </div>
    </div>
  );
}
