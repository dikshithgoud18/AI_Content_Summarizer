import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import { createWorker } from 'tesseract.js';

const parsePdf = async (buffer) => {
  const data = await pdf(buffer);
  return data.text?.trim() || '';
};

const parseDocx = async (buffer) => {
  const result = await mammoth.extractRawText({ buffer });
  return result.value?.trim() || '';
};

const parseTxt = async (buffer) => buffer.toString('utf8').trim();

const parseImage = async (buffer) => {
  const worker = await createWorker({ logger: () => {} });
  await worker.load();
  await worker.loadLanguage('eng');
  await worker.initialize('eng');
  const { data } = await worker.recognize(buffer);
  await worker.terminate();
  return data.text?.trim() || '';
};

export const extractTextFromBuffer = async (file) => {
  const mime = file.mimetype || '';
  if (mime === 'application/pdf') {
    return await parsePdf(file.buffer);
  }

  if (mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.originalname.endsWith('.docx')) {
    return await parseDocx(file.buffer);
  }

  if (mime === 'text/plain' || file.originalname.endsWith('.txt')) {
    return await parseTxt(file.buffer);
  }

  if (mime.startsWith('image/')) {
    return await parseImage(file.buffer);
  }

  throw new Error('Unsupported file type. Please upload PDF, DOCX, TXT, or image files.');
};
