import { LanguageCode } from '@marriage/shared';
import type { SpokePageConfig } from './types';

export const formatWord: SpokePageConfig = {
  id: 'P03',
  path: '/marriage-biodata-format-word/',
  segments: ['marriage-biodata-format-word'],
  pageSlug: 'marriage-biodata-format-word',
  kind: 'spoke',
  week: 2,
  plannedDate: '2026-11-09',
  published: true,
  hub: 'Formats',
  intent: 'format-word',
  language: 'en',
  primaryKeyword: 'marriage biodata word format',
  secondaryKeywords: [
    'marriage biodata format in word',
    'hindu marriage biodata format word file download',
    'biodata format in word',
    'biodata word file download',
    'editable biodata format',
  ],
  title: 'Marriage Biodata Format in Word – Free Editable Template',
  metaDescription:
    'Download a free marriage biodata format in Word. Edit your personal, education and family details, add your photo and save your biodata as a PDF.',
  h1: 'Marriage Biodata Format in Word – Free Editable Template Download',
  breadcrumbName: 'Word format',
  makerPosition: 'afterDownloads',
  preset: {
    designSlug: 'kagaz-modern',
    exportLanguage: LanguageCode.EN,
    format: 'docx',
  },
  intro:
    'Download a marriage biodata format in Word, replace the sample details with your own and save it as a PDF to share. All three .docx files below are free and open in Microsoft Word, Google Docs or WPS Office, including on your phone. If you would rather not adjust the formatting yourself, you can make your biodata online instead.',
  downloadsHeading: 'Free Marriage Biodata Format in Word Download',
  outlineH2s: [
    'Free Marriage Biodata Format in Word Download',
    'Hindu Marriage Biodata Format in Word',
    'Editable Marriage Biodata Word Format for Indian Families',
    'How to Edit a Marriage Biodata Word Template',
    'Marriage Biodata Word Format vs Online Biodata Maker',
    'Common Problems with Marriage Biodata Word Files',
  ],
  steps: [],
  samples: {
    heading: '',
    qualifier: '',
    count: 0,
  },
  sampleDownloads: [
    {
      label: 'Traditional with photo',
      holds:
        'Zari-style border, photo box, all standard fields. Best for sharing with elders and relatives.',
      href: '/downloads/Biodata-format-traditional-with-photo.docx',
      buttonLabel: 'Download .docx',
      previewSrc:
        '/samples/marriage-biodata-format-word/traditional-with-photo.webp',
      previewAlt:
        'Marriage biodata format in Word with photo, traditional border',
    },
    {
      label: 'Simple without photo',
      holds:
        'Plain layout, all standard fields. Best for quick sharing or when a photo will be sent separately.',
      href: '/downloads/Biodata-format-simple-without-photo.docx',
      buttonLabel: 'Download .docx',
      previewSrc:
        '/samples/marriage-biodata-format-word/simple-without-photo.webp',
      previewAlt: 'Simple marriage biodata format in Word without photo',
    },
    {
      label: 'Hindi',
      holds:
        'Simple layout with Hindi labels. Best for families who prefer reading in Hindi.',
      href: '/downloads/Biodata-format-hindi.docx',
      buttonLabel: 'Download .docx',
      previewSrc: '/samples/marriage-biodata-format-word/hindi.webp',
      previewAlt: 'Marriage biodata format in Word in Hindi',
    },
  ],
  tips: [],
  sections: [
    {
      id: 'chooser',
      h2: 'Which Word file should you download?',
      paras: [
        'Each marriage biodata format in Word comes with sample values in every field, so you can see the expected style before typing your own. Pick the layout that suits how your family will read it.',
      ],
      table: {
        head: ['Word file', 'Layout', 'Best for'],
        rows: [
          [
            'Traditional with photo',
            'Zari-style border, photo box, all standard fields',
            'Sharing with elders and relatives',
          ],
          [
            'Simple without photo',
            'Plain layout, all standard fields',
            'Quick sharing or when a photo will be sent separately',
          ],
          [
            'Hindi',
            'Simple layout with Hindi labels',
            'Families who prefer reading in Hindi',
          ],
        ],
      },
    },
    {
      id: 'hindu-word',
      h2: 'Hindu Marriage Biodata Format in Word',
      paras: [
        'A Hindu marriage biodata in Word usually adds horoscope and family-tradition details to the standard fields. Families use these to check compatibility early, though none of them is compulsory; include only what your family follows.',
      ],
      table: {
        head: ['Section', 'Details commonly included'],
        rows: [
          ['Personal details', 'Full name, height, religion and caste'],
          ['Birth details', 'Date, time and place of birth'],
          ['Horoscope', 'Gotra, rashi, nakshatra, manglik status'],
          [
            'Education and work',
            'Highest qualification, occupation, work city',
          ],
          [
            'Family background',
            "Parents' names and occupations, siblings",
          ],
          [
            'Native place and contact',
            'Native town, current city, one phone number',
          ],
        ],
      },
      after: [
        'To prepare a Hindu marriage biodata format Word file, download the traditional template above and add rows for gotra, rashi and nakshatra under the birth details. For a ready design with these fields, see our [[P07|Hindu marriage biodata format]] page.',
      ],
    },
    {
      id: 'editable',
      h2: 'Editable Marriage Biodata Word Format for Indian Families',
      paras: [
        'Every field in these Word files is editable, so one marriage biodata Word format works for families across communities. You can change the labels as well as the values: rename "Native place" to "Mool gaon", add a row for kuldevi or devak, or remove fields your family does not use, such as blood group or complexion.',
        'The label column is what keeps the layout aligned, so edit the wording but keep the column itself. For Marathi labels and fields such as devak and kuldaivat, our [[P10|Marathi marriage biodata format]] page has a ready layout.',
      ],
    },
    {
      id: 'fill',
      h2: 'How to Edit a Marriage Biodata Word Template',
      paras: [
        'The Word template for marriage biodata takes 15 to 30 minutes to fill in:',
      ],
      ordered: true,
      list: [
        'Open the file in Microsoft Word, Google Docs or WPS Office.',
        'Click each sample value and type over it. Keep the label column.',
        "Delete rows you don't need.",
        'To add a photo, click the photo box, then use Insert and Picture. Use a clear portrait.',
        'Check the page layout: everything should stay on one page with the photo in its box.',
        'Save as a PDF before sharing, because a PDF keeps its layout on any phone.',
      ],
      image: {
        src: '/samples/marriage-biodata-format-word/wps-office-phone.webp',
        alt: 'Editing a marriage biodata Word file on a mobile phone',
      },
    },
    {
      id: 'word-vs-maker',
      h2: 'Marriage Biodata Word Format vs Online Biodata Maker',
      paras: [
        'A Word file gives you full control over every line, while the online maker handles layout, photo and page fit for you. The table below shows where each one saves time.',
      ],
      table: {
        head: ['', 'Word file', 'Online maker'],
        rows: [
          ['Time to finish', '15 to 30 minutes', 'About 2 minutes'],
          ['Designs', '3 simple layouts', 'Every design on the site'],
          ['Photo', 'Insert and resize yourself', 'Cropped to fit automatically'],
          ['Fits one page', 'You adjust spacing', 'Text resizes automatically'],
          ['Output', '.docx you save as PDF', 'PDF plus WhatsApp image'],
        ],
      },
      after: [
        'Want to create your marriage biodata without adjusting Word formatting? Use our [[P01|online marriage biodata maker]]: enter your details, choose a design and download a ready-to-share PDF or WhatsApp image. Or [[P02|browse designs]] first.',
      ],
      cta: {
        label: 'Make My Biodata Online',
        href: '/?design=kagaz-modern#form',
      },
    },
    {
      id: 'problems',
      h2: 'Common Problems with Marriage Biodata Word Files',
      paras: [
        'Most problems with a marriage biodata format in Word appear only when someone else opens the file. Here is what goes wrong and how to fix it.',
      ],
      table: {
        head: ['Problem', 'Why it happens', 'Fix'],
        rows: [
          [
            "Layout shifts on another person's phone",
            'Their app renders Word spacing differently',
            'Share the PDF, not the .docx',
          ],
          [
            'Hindi text shows as boxes',
            'The other phone lacks the Hindi font',
            'Save as PDF, which embeds the font',
          ],
          [
            'Photo moves to page two',
            'The image is too large for its box',
            'Crop it to portrait and make it smaller before inserting',
          ],
          [
            'Biodata runs past one page',
            'Too many rows or long entries',
            'Remove rows, or use the [[P04|marriage biodata PDF format]] samples, which already fit one page',
          ],
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'Is the marriage biodata Word format free?',
      a: 'Yes. All three .docx files on this page are free to download and use. Fill in your details and save the finished biodata as a PDF.',
    },
    {
      q: 'Can I edit a marriage biodata Word format on my phone?',
      a: 'Yes. Free apps such as Microsoft Word, Google Docs and WPS Office open and edit .docx files on Android and iPhone. After editing, check that the photo and text still fit on one page, then export it as a PDF.',
    },
    {
      q: 'Should I send the Word file or PDF for marriage biodata?',
      a: 'Send the PDF. A Word file can change its layout on another phone, while a PDF looks the same everywhere. Keep the Word file for yourself so you can update it later.',
    },
    {
      q: 'Is there a Word format for Hindi marriage biodata?',
      a: 'Yes. The Hindi .docx above uses the simple layout with Hindi labels. Save it as a PDF before sharing so the Hindi text displays correctly on every phone. You can also [[P09|make your biodata in Hindi]] online.',
    },
    {
      q: 'Can I download a Hindu marriage biodata format in Word?',
      a: 'Yes. Download the traditional Word template and add rows for gotra, rashi, nakshatra and manglik status under the birth details. Remove any field your family does not need, then save it as a PDF.',
    },
  ],
  relatedIds: ['P01', 'P02', 'P04', 'P07', 'P09', 'P10'],
};
