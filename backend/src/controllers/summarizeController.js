import Summary from '../models/Summary.js';
import { extractTextFromBuffer } from '../utils/extractText.js';
import { extractTextFromUrl } from '../utils/urlText.js';
import { createAiSummary, sanitizeUserContent } from '../utils/openaiClient.js';

export const createSummary = async (req, res, next) => {
  try {
    const { title, mode, text, sourceUrl } = req.body;
    let sourceText = '';
    let sourceType = 'text';
    let fileName = '';

    if (req.file) {
      sourceText = await extractTextFromBuffer(req.file);
      sourceType = 'file';
      fileName = req.file.originalname;
    } else if (sourceUrl) {
      sourceText = await extractTextFromUrl(sourceUrl);
      sourceType = 'url';
    } else if (text) {
      sourceText = text.trim();
    }

    if (!sourceText) {
      return res.status(400).json({ message: 'Source content could not be extracted' });
    }

    const cleanedText = sanitizeUserContent(sourceText);
    const { shortSummary, detailedSummary, bulletSummary } = await createAiSummary(cleanedText);

    const summary = await Summary.create({
      user: req.user._id,
      title,
      sourceText: cleanedText,
      sourceType,
      sourceUrl: sourceUrl || '',
      fileName,
      shortSummary,
      detailedSummary,
      bulletSummary,
    });

    res.status(201).json(summary);
  } catch (error) {
    next(error);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { user: req.user._id };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { sourceText: { $regex: search, $options: 'i' } },
      ];
    }

    const summaries = await Summary.find(query).sort({ createdAt: -1 });
    res.json({ summaries });
  } catch (error) {
    next(error);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const summary = await Summary.findOne({ _id: req.params.id, user: req.user._id });
    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }
    res.json(summary);
  } catch (error) {
    next(error);
  }
};

export const updateSummary = async (req, res, next) => {
  try {
    const summary = await Summary.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }
    res.json(summary);
  } catch (error) {
    next(error);
  }
};

export const deleteSummary = async (req, res, next) => {
  try {
    const summary = await Summary.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }
    res.json({ message: 'Summary deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const analytics = async (req, res, next) => {
  try {
    const total = await Summary.countDocuments({ user: req.user._id });
    const breakdown = await Summary.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$sourceType', count: { $sum: 1 } } },
    ]);
    const recent = await Summary.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(5);

    res.json({ total, breakdown, recent });
  } catch (error) {
    next(error);
  }
};
