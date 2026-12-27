import type { Report } from './types'

// Real interview reports the questions are based on. Every question points to at least one.
// Never add a company without a link to a report a candidate wrote, and never from memory or a
// "commonly asked" list. Re-open the links before adding to this file.
export const REPORTS: Record<string, Report> = {
  justdial: {
    company: 'JustDial',
    role: 'Linux Systems Administrator',
    source: 'Glassdoor',
    url: 'https://www.glassdoor.ca/Interview/What-is-Linux-What-is-the-difference-between-Unix-and-Linux-What-is-the-shell-in-Linux-What-is-a-process-in-Linux-What-QTN_6178455.htm',
    date: '2023-03',
    asked: [
      'What is Linux?',
      'What is the difference between Unix and Linux?',
      'What is the shell in Linux?',
      'What is a process in Linux?',
      'What is a daemon in Linux?',
      'What is a kernel in Linux?',
      'What is the difference between a soft link and a hard link?',
      'How do you check the disk space on a Linux system?',
      'How do you check the memory usage on a Linux system?',
      'How do you find files in Linux?',
    ],
  },
  'amazon-links': {
    company: 'Amazon',
    source: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/Difference-between-Hard-link-and-soft-link-QTN_3713270.htm',
    date: '2020-06',
    asked: ['Difference between hard link and soft link'],
  },
  'amazon-rm': {
    company: 'Amazon',
    role: 'Cloud Support Engineer (Linux)',
    source: 'Glassdoor',
    url: 'https://clear.glassdoor.nl/Interview/linux-interview-questions-SRCH_KO0,5_IP48.htm',
    date: '2023-12-14',
    asked: ['When we run rm -rf, what happens in the backend?', 'While booting, the kernel is unable to load the file system. How will you troubleshoot it?'],
  },
  ibm: {
    company: 'IBM',
    role: 'Cloud and DevOps Engineer (reported round sets)',
    source: 'ultimate-devops-guide, interview experience',
    url: 'https://github.com/mchittineni/ultimate-devops-guide/blob/main/interview-experience/what-cloud-and-devops-interview-questions-does-ibm-ask.md',
    asked: [
      'How do you disable root login on a server, and what is the exact file and path you change?',
      'Write a script to delete files older than 10 days.',
      'What is the difference between a hard link and a soft link?',
    ],
  },
  wipro: {
    company: 'Wipro',
    role: 'DevOps Engineer',
    source: "A candidate's questions, shared on Medium",
    url: 'https://medium.com/@arvindverma021/wipro-devops-interview-questions-50-real-world-questions-with-answers-e52282be2ba9',
    date: '2026-10-24',
    asked: ['What happens when you run chmod 755?', 'How do you find files larger than 1 GB?', 'Explain hard links and soft links.'],
  },
  allstate: {
    company: 'Allstate',
    role: 'NOC Unix Systems Engineer',
    source: 'Glassdoor',
    url: 'https://clear.glassdoor.nl/Interview/unix-interview-questions-SRCH_KO0,4_IP6.htm',
    date: '2022-04-10',
    asked: ['What is an inode?', 'What is a symlink? What is a hard link? How do they work?', 'What is a sticky bit?'],
  },
}
