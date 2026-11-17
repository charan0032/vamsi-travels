export default function BookingForm(){return <form className="contactForm form" action="/api/enquiry" method="post">
 <label htmlFor="booking-name">Your name</label><input id="booking-name" name="name" autoComplete="name" placeholder="Your name" required maxLength={100}/>
 <label htmlFor="booking-phone">Mobile number</label><input id="booking-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Mobile number" required pattern="[+0-9 ()-]{7,20}" maxLength={20}/>
 <label htmlFor="booking-trip">Your trip</label><textarea id="booking-trip" name="message" placeholder="Pickup, destination, travel date and number of passengers" required maxLength={2000}/>
 <button type="submit">Get my quote on WhatsApp</button><p className="booking-note">Opens WhatsApp with your enquiry ready to review and send. Availability and price are confirmed by our team.</p>
 </form>}
