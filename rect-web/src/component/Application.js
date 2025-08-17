const formatDate = (d) => {
  
  if (!d) return "";
  const dateObj = new Date(d);
  const day = dateObj.getDate();
  const daySuffix =
    day === 1 || day === 21 || day === 31
      ? "st"
      : day === 2 || day === 22
      ? "nd"
      : day === 3 || day === 23
      ? "rd"
      : "th";

  const month = dateObj.toLocaleString("default", { month: "long" });
  const year = dateObj.getFullYear();

  return `${day}${daySuffix} ${month} ${year}`;
};

export const generateLetterText = ({
  name,
  date,
  subject,
  cause,
  startDate,
  endDate,
}) => `
To, 
The Principal  
ABC Public School  
New Delhi  

Date: ${formatDate(date)}  

Subject: ${subject}  

Respected Sir/Madam,  

I am ${name},I am a student of Class 10-B in your College.  
I am writing to request leave from ${formatDate(startDate)} to ${formatDate(
  endDate
)} 
as ${cause}  

Kindly grant me permission to be absent on these dates.
I assure you that I will complete all pending work once I return.  

Thanking you,  

Yours faithfully,  
${name}  
Class 10-B  
Contact No.: 9876543210  
`;
