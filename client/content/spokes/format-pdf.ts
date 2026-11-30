import { LanguageCode } from '@marriage/shared';
import type { SpokePageConfig } from './types';

export const formatPdf: SpokePageConfig = {
  id: 'P04',
  path: '/marriage-biodata-format-pdf/',
  segments: ['marriage-biodata-format-pdf'],
  pageSlug: 'marriage-biodata-format-pdf',
  kind: 'spoke',
  week: 2,
  plannedDate: '2026-11-09',
  published: true,
  hub: 'Formats',
  intent: 'format-pdf',
  language: 'en',
  primaryKeyword: 'marriage biodata pdf',
  secondaryKeywords: [
    'marriage biodata format pdf',
    'biodata pdf',
    'biodata for marriage pdf',
    'blank biodata form pdf',
  ],
  title: 'Marriage Biodata PDF – Free Marriage Biodata Format Download',
  metaDescription:
    'Download a marriage biodata PDF format. Create a professional biodata, add your photo and personal details, and get an A4 PDF ready to print or share on WhatsApp.',
  h1: 'Marriage Biodata PDF – Free Marriage Biodata Format Download',
  breadcrumbName: 'PDF format',
  makerPosition: 'afterDownloads',
  preset: {
    designSlug: 'zari-traditional',
    exportLanguage: LanguageCode.EN,
    format: 'pdf',
    ctaLabel: 'Download PDF',
  },
  intro:
    'A marriage biodata PDF keeps your photo, fonts and layout exactly as designed, on every phone and printer. Download a filled sample for a boy or girl, print the blank form, or make your own A4 PDF in about two minutes with our online biodata maker.',
  downloadsHeading: 'Marriage Biodata Format PDF Download',
  outlineH2s: [
    'Marriage Biodata Format PDF Download',
    'Create Your Marriage Biodata PDF Online',
    'Why Share Your Marriage Biodata as a PDF?',
    'How to Send Marriage Biodata PDF on WhatsApp',
    'How to Print Marriage Biodata PDF on A4 Paper',
    'How to Fill a Blank Marriage Biodata Form',
    'Marriage Biodata PDF vs Word Format',
    'Hindi Marriage Biodata PDF Format',
  ],
  steps: [],
  samples: {
    heading: '',
    qualifier: '',
    count: 0,
  },
  sampleDownloads: [
    {
      label: 'Sample biodata for boy',
      holds: 'Filled example for a groom, Zari design. Use it to see how a groom’s biodata is set out.',
      href: '/downloads/Sample-biodata-boy.pdf',
      buttonLabel: 'Download PDF',
      previewSrc: '/samples/marriage-biodata-format-pdf/sample-boy.webp',
      previewAlt: 'Sample marriage biodata PDF for boy, traditional design',
    },
    {
      label: 'Sample biodata for girl',
      holds: 'Filled example for a bride, Panna design. Use it to see how a bride’s biodata is set out.',
      href: '/downloads/Sample-biodata-girl.pdf',
      buttonLabel: 'Download PDF',
      previewSrc: '/samples/marriage-biodata-format-pdf/sample-girl.webp',
      previewAlt:
        'Sample marriage biodata PDF for girl, green and gold design',
    },
    {
      label: 'Blank biodata form',
      holds: 'Labelled empty lines. Use it to fill in by hand and photocopy.',
      href: '/downloads/Blank-biodata-form.pdf',
      buttonLabel: 'Download PDF',
      previewSrc: '/samples/marriage-biodata-format-pdf/blank-form.webp',
      previewAlt: 'Blank marriage biodata form PDF to print and fill by hand',
    },
  ],
  tips: [],
  sections: [
    {
      id: 'chooser',
      h2: 'Which PDF should you download?',
      paras: [
        'These PDF biodata formats for marriage are free to download. The two filled samples show how a finished biodata reads, and the blank form is for families who prefer to write by hand.',
      ],
      table: {
        head: ['PDF file', 'What it is', 'Use it to'],
        rows: [
          [
            'Sample biodata for boy',
            'Filled example for a groom, Zari design',
            "See how a groom's biodata is set out",
          ],
          [
            'Sample biodata for girl',
            'Filled example for a bride, Panna design',
            "See how a bride's biodata is set out",
          ],
          [
            'Blank biodata form',
            'Labelled empty lines',
            'Fill in by hand and photocopy',
          ],
        ],
      },
      after: [
        'The samples use invented details, so do not edit them. To get your own biodata for marriage as a PDF, enter your details in the maker, pick a design and download it.',
      ],
    },
    {
      id: 'create-online',
      h2: 'Create Your Marriage Biodata PDF Online',
      paras: [
        'Want a marriage biodata without worrying about formatting? Use our online marriage biodata maker: enter your personal and family details, add your photo, choose a design and download an A4 PDF. You also get a phone-sized image for sharing on WhatsApp.',
      ],
      after: ['Or [[P02|browse designs]] first.'],
      cta: {
        label: 'Create My Biodata PDF',
        href: '/?design=zari-traditional#form',
      },
    },
    {
      id: 'why-pdf',
      h2: 'Why Share Your Marriage Biodata as a PDF?',
      paras: [
        'The marriage biodata PDF format looks the same on every phone, laptop and printer. Fonts, borders and your photo stay where the design put them, which a Word file or a screenshot cannot guarantee. Matrimony sites and print shops also accept PDFs without any conversion.',
      ],
    },
    {
      id: 'whatsapp',
      h2: 'How to Send Marriage Biodata PDF on WhatsApp',
      paras: [
        'WhatsApp offers two ways to send a biodata, and the choice decides whether the other family can read the small text clearly.',
      ],
    },
    {
      id: 'whatsapp-document',
      h2: 'Send Biodata PDF as a Document',
      ordered: true,
      list: [
        'Open the chat and tap the attachment icon.',
        'Choose Document, not Gallery.',
        'Pick your biodata PDF and send.',
      ],
      after: [
        'Sent as a document, the PDF arrives at full quality, so names, dates and family details stay sharp when zoomed in or printed.',
      ],
      image: {
        src: '/samples/marriage-biodata-format-pdf/whatsapp-document.webp',
        alt: 'Sending a biodata PDF on WhatsApp as a document',
      },
    },
    {
      id: 'whatsapp-image',
      h2: 'Share Biodata as an Image',
      paras: [
        'Sending a photo or screenshot of your biodata makes WhatsApp compress it, which blurs small text. If a relative prefers opening pictures to files, use the phone-sized image the maker gives you alongside the PDF; it is sized to stay readable on a phone screen. Send the PDF too, so anyone who wants to print it has the full-quality copy.',
      ],
    },
    {
      id: 'print',
      h2: 'How to Print Marriage Biodata PDF on A4 Paper',
      paras: [
        'A marriage biodata PDF is set to A4, so it prints without any resizing:',
      ],
      list: [
        'Print on A4 paper, one side only.',
        'Colour suits traditional designs; every design also stays readable in black and white.',
        'At a print shop, ask for “actual size” or “100%” so the border is not cropped.',
        'Check the print preview to make sure the full border is visible.',
        'Keep several copies ready for relatives at family functions.',
      ],
    },
    {
      id: 'by-hand',
      h2: 'How to Fill a Blank Marriage Biodata Form',
      paras: [
        'The blank bio data for marriage PDF is for families who prefer a handwritten biodata. Print it on A4 and:',
      ],
      list: [
        'Write in capital letters with a black pen.',
        'Leave a line empty rather than crossing it out.',
        'Photocopy the filled form instead of rewriting it for each family.',
      ],
      after: [
        'For a neater result, fill the same details digitally: type them into the [[P01|online biodata maker]] and print that version instead. Your details stay saved, so a later change does not mean starting again.',
      ],
    },
    {
      id: 'pdf-vs-word',
      h2: 'Marriage Biodata PDF vs Word Format',
      paras: [
        'Use PDF to share and print, and Word only when you need to edit the file yourself. Most families keep both: a Word file to update and a PDF to send.',
      ],
      table: {
        head: ['Feature', 'PDF', 'Word'],
        rows: [
          ['Layout consistency', 'Same on every device', 'Can shift on other phones'],
          ['Editing', 'Limited', 'Easy'],
          ['Printing', 'Ready to print', 'May need adjustment'],
          ['Sharing', 'Recommended', 'Better kept for editing'],
          ['Photo placement', 'Stays in place', 'Can move'],
        ],
      },
      after: [
        'If you want an editable file, download our [[P03|marriage biodata format in Word]] and save it as a PDF when you are done.',
      ],
    },
    {
      id: 'hindi-pdf',
      h2: 'Hindi Marriage Biodata PDF Format',
      paras: [
        'A Hindi marriage biodata works the same way: you fill the details in Hindi, choose a design and download it as a PDF. Because a PDF carries its fonts with it, the Hindi text displays correctly even on phones without Hindi fonts installed. You can [[P09|make your biodata in Hindi]] on our Hindi page.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I edit a marriage biodata PDF?',
      a: 'Not easily. PDF editors can change small text, but moving the photo or layout usually breaks the design. The simpler route is to open your biodata in the maker, change the detail and download a fresh PDF.',
    },
    {
      q: 'What size is a marriage biodata PDF?',
      a: 'A4 (210 × 297 mm). It is the size families print at home or at a print shop, and matrimony sites accept it. Check the preview before downloading to make sure your photo and details fit on the page.',
    },
    {
      q: 'Why does my marriage biodata look blurry on WhatsApp?',
      a: 'It was most likely sent as a photo, which WhatsApp compresses. Send the PDF using the Document option instead, so the text stays sharp.',
    },
    {
      q: 'Is there a marriage biodata PDF format in Hindi?',
      a: 'Yes. You can [[P09|make your biodata in Hindi]] and download it as a PDF. The PDF keeps the Hindi fonts, so the text reads correctly on any phone.',
    },
    {
      q: 'Can I print a marriage biodata PDF at home?',
      a: 'Yes. Choose A4 paper and “actual size” or 100% scaling, then check the print preview. Colour printing suits decorative designs, and every design also stays readable in black and white.',
    },
  ],
  relatedIds: ['P01', 'P02', 'P03', 'P05', 'P06', 'P09'],
};
