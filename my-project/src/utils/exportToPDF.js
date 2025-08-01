import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportResultsToPDF = (results, title = 'Quiz Results') => {
  const doc = new jsPDF();
  doc.text(title, 14, 16);

  const tableData = results.map((r, i) => [
    i + 1,
    r.student,
    r.quizId,
    r.marks,
    r.timeTaken,
  ]);

  doc.autoTable({
    startY: 20,
    head: [['#', 'Student', 'Quiz ID', 'Marks', 'Time Taken']],
    body: tableData,
  });

  doc.save(`${title}.pdf`);
};
