"use client"

import ChallengeList from "@/components/challenge-list"
import ResetProgressButton from "@/components/reset-progress-button"
import type { Challenge } from "@/types/challenge"

export default function Home() {
  // Challenge data remains the same
  const challenges: Challenge[] = [
    {
      id: 1,
      title: "Getting Started",
      difficulty: "Easy",
      points: 5,
      category: "Tutorial",
      question: "Welcome to CTF! Type 'Hello World!' to submit your first answer.",
      answer: "Hello World!",
    },
    {
      id: 2,
      title: "Cyber Safety",
      difficulty: "Easy",
      points: 10,
      category: "Education",
      question: `
      Agent, understanding online safety is crucial for all digital citizens.
      
      When someone repeatedly uses technology to harass, threaten, embarrass, or target another person, what is this behavior called?
      
      This harmful behavior can happen on social media, messaging apps, gaming platforms, or through text messages.
      
      What is the term for this type of online behavior? (One word answer)
      `,
      answer: "cyberbullying",
    },
    {
      id: 3,
      title: "Secret Code",
      difficulty: "Easy",
      points: 20,
      category: "Cryptography",
      question: `
      Agent, we've intercepted a secret message, but it's encoded! 
      
      The message is: "KHOOR DJHQW"
      
      We know this is a Caesar cipher where each letter is shifted 3 places back in the alphabet.
      
      For example:
      - D → A (D is 3 letters after A)
      - E → B (E is 3 letters after B)
      
      What does the secret message say? (Type your answer in ALL CAPS)

      <div class="mt-4 p-3 bg-gray-100 rounded-md font-mono text-sm">
        A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
      </div>
    `,
      answer: "HELLO AGENT",
    },
    {
      id: 4,
      title: "Hidden Message",
      difficulty: "Easy",
      points: 30,
      category: "Steganography",
      question: `
      Agent, we found this poem in the suspect's notebook. Our intelligence suggests there might be a hidden message in it!
      
      Read the poem carefully:
      
      Searching for clues everywhere,
      Every detective must be aware.
      Clues can be hidden in plain sight.
      Reading between lines brings delight.
      Examine each word with care,
      The truth is waiting somewhere.
      
      Can you find the hidden message? (Submit your answer in ALL CAPS)
    `,
      answer: "SECRET",
    },
    {
      id: 18,
      title: "Password Strength",
      difficulty: "Easy",
      points: 35,
      category: "Security",
      question: `
      Agent, we need to teach our team about creating strong passwords. Look at these passwords and identify which one is the strongest.
      
      1. password123
      2. iLoveCats!
      3. P@$w0rd2023!
      4. qwertyuiop
      
      A strong password should:
      - Be at least 8 characters long
      - Include uppercase and lowercase letters
      - Include numbers
      - Include special characters (like !, @, #, $)
      - Not be a common word or phrase
      
      Which password (1, 2, 3, or 4) is the strongest? (Answer with just the number)
      `,
      answer: "3",
    },
    {
      id: 5,
      title: "Hidden Text",
      difficulty: "Medium",
      points: 40,
      category: "Steganography",
      question: `
      <div class="text-white select-all">
        The secret answer is: InvisibleText
      </div>
      `,
      answer: "InvisibleText",
    },
    {
      id: 6,
      title: "Math Magic",
      difficulty: "Medium",
      points: 50,
      category: "Logic",
      question: `
      Agent, we found a strange sequence of numbers in the suspect's notebook. We believe it's a pattern that might lead to important information.

      Look at this sequence:
      2, 6, 12, 20, 30, 42, ?

      Each number follows a specific pattern. Find the next number in the sequence.

      What is the next number in the sequence?
    `,
      answer: "56",
    },
    {
      id: 19,
      title: "Color Code",
      difficulty: "Medium",
      points: 55,
      category: "Coding",
      question: `
      Agent, we've intercepted a message that uses color codes. In computers, colors are often represented using hexadecimal (hex) codes.
      
      A hex code starts with a # followed by 6 characters (0-9 and A-F). Each color is made by mixing red, green, and blue.
      
      For example:
      - #FF0000 is pure red (FF = maximum red, 00 = no green, 00 = no blue)
      - #00FF00 is pure green
      - #0000FF is pure blue
      - #FFFFFF is white (maximum of all colors)
      - #000000 is black (no color)
      
      Based on this information, what color would #FFA500 represent?
      
      Choose from: Red, Green, Blue, Yellow, Purple, Orange, Pink, Black, White
      `,
      answer: "Orange",
    },
    {
      id: 15,
      title: "Phishing Detection",
      difficulty: "Medium",
      points: 60,
      category: "Security",
      question: `
      Agent, we need to train our team to identify phishing attempts. Below are three links that appear to be from popular websites. Your task is to determine which ones are fake (phishing attempts) and which one is real.
      
      Examine each link carefully:
      
      Link 1: https://paypa1.com/account/security
      Link 2: https://www.amazon.com/gp/css/homepage.html
      Link 3: https://accounts.g00gle.com/signin
      
      For each link, determine if it's Fake (F) or Real (R). Submit your answer as a three-letter code.
      
      For example, if you think all three are fake, your answer would be "FFF". If you think the first is real and the others are fake, your answer would be "RFF".
      
      What is the correct sequence of F and R for these three links?
    `,
      answer: "FRF",
    },
    {
      id: 20,
      title: "Secret Symbols",
      difficulty: "Medium",
      points: 65,
      category: "Cryptography",
      question: `
      Agent, we've discovered a message written in symbols. Each symbol represents a letter of the alphabet.
      
      Here's a key to some of the symbols:
      
      🔺 = A
      🔵 = B
      🔴 = C
      🟢 = D
      ⭐ = E
      🟨 = F
      🟩 = G
      ⬛ = H
      
      Using this key, decode the following message:
      
      ⬛ ⭐ 🔺 🔴 🔵 ⭐ 🔺 🟩
      
      What word does this spell? (Type your answer in ALL CAPS)
      `,
      answer: "HEACBEAG",
    },
    {
      id: 21,
      title: "Digital Footprint",
      difficulty: "Medium",
      points: 70,
      category: "Privacy",
      question: `
      Agent, understanding your digital footprint is important for online safety. Your digital footprint is all the information about you on the internet.
      
      Read the following scenarios and identify which one would NOT contribute to someone's digital footprint:
      
      1. Posting photos on Instagram
      2. Searching for information on Google
      3. Writing in a private paper journal
      4. Commenting on YouTube videos
      5. Using a fitness app that tracks your location
      
      Which scenario (1-5) does NOT contribute to a digital footprint? (Answer with just the number)
      `,
      answer: "3",
    },
    {
      id: 8,
      title: "Code Breaker",
      difficulty: "Medium",
      points: 70,
      category: "Cryptography",
      question: `
      Agent, we've intercepted another encrypted message. This time, the encryption is a bit more complex.

      The message is: "MJQQT HTIJ GZXYJW"

      We know it uses a Caesar cipher, but we don't know the shift number. We also know that the original message contains the word "CODE".

      What is the decrypted message? (Type your answer in ALL CAPS)

      <div class="mt-4 p-3 bg-gray-100 rounded-md font-mono text-sm">
        A B C D E F G H I J K L M N O P Q R S T U V X Y Z
      </div>
    `,
      answer: "HELLO CODE BUSTER",
    },
    {
      id: 9,
      title: "Landmark Locator",
      difficulty: "Hard",
      points: 80,
      category: "OSINT",
      question: `
        Agent, we need to identify the location of a secret meeting. We've intercepted this image of a famous landmark where the meeting will take place.
        
        <div class="mt-4 mb-4">
          <button 
            type="button"
            class="flex items-center justify-center w-full p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-indigo-500 transition-colors"
            onclick="window.dispatchEvent(new CustomEvent('showLandmarkImage'))"
          >
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/St-Louis-Gateway-Arch-Missouri.png-rFHZn4fZHGMmB9IWzuOpHmUbOXbxUU.webp"
              alt="Famous landmark"
              class="w-full h-auto rounded-md"
            />
          </button>
        </div>
        
        Your task is to identify which U.S. state this landmark is located in. This will help our field agents prepare for the operation.
        
        In which state is this landmark located? (Type the full state name)
      `,
      answer: "Missouri",
    },
    {
      id: 10,
      title: "Cyber History",
      difficulty: "Hard",
      points: 90,
      category: "History",
      question: `
      Agent, understanding the history of cyber attacks helps us prevent future ones. One of the first major computer security incidents happened in 1988 when a program spread across the early internet, affecting thousands of computers.

      This malicious program:
      - Was created by a graduate student
      - Spread across the internet by itself
      - Didn't delete files but slowed computers down by making too many copies of itself
      - Led to the creation of the first Computer Emergency Response Team (CERT)

      What was the name of this famous computer worm? (Include the word "worm" in your answer)
    `,
      answer: "Morris Worm",
    },
    {
      id: 11,
      title: "Pattern Finder",
      difficulty: "Hard",
      points: 100,
      category: "Patterns",
      question: `
      Agent, we've discovered a strange pattern in the suspect's communications. Each message seems to contain a hidden code based on a specific pattern.

      Look at these examples:
      
      Message 1: "The quick brown fox jumps over the lazy dog"
      Hidden code: TDOG (first and last letters of each sentence)
      
      Message 2: "Hello world! This is a test."
      Hidden code: HT (first letter of each sentence)
      
      Using the same pattern, find the hidden code in this message:
      
      "Cybersecurity is important for everyone. Hackers are always looking for vulnerabilities. Everyone should use strong passwords. Carefully check emails before clicking links. Keep your software updated."
      
      What is the hidden code? (Type your answer in ALL CAPS)
    `,
      answer: "CHECK",
    },
    {
      id: 22,
      title: "Logic Gates",
      difficulty: "Hard",
      points: 105,
      category: "Computing",
      question: `
      Agent, we need to understand how computers make decisions using logic gates. Logic gates are the building blocks of digital circuits.
      
      Here are three basic logic gates:
      
      1. AND gate: Output is TRUE only if both inputs are TRUE
         - Input 1: TRUE, Input 2: TRUE → Output: TRUE
         - Input 1: TRUE, Input 2: FALSE → Output: FALSE
         - Input 1: FALSE, Input 2: TRUE → Output: FALSE
         - Input 1: FALSE, Input 2: FALSE → Output: FALSE
      
      2. OR gate: Output is TRUE if at least one input is TRUE
         - Input 1: TRUE, Input 2: TRUE → Output: TRUE
         - Input 1: TRUE, Input 2: FALSE → Output: TRUE
         - Input 1: FALSE, Input 2: TRUE → Output: TRUE
         - Input 1: FALSE, Input 2: FALSE → Output: FALSE
      
      3. NOT gate: Output is the opposite of the input
         - Input: TRUE → Output: FALSE
         - Input: FALSE → Output: TRUE
      
      Now, consider this circuit:
      - Input A goes into a NOT gate, producing output X
      - Input B goes into a NOT gate, producing output Y
      - X and Y go into an AND gate, producing the final output
      
      If Input A is TRUE and Input B is FALSE, what is the final output? (Answer TRUE or FALSE)
      `,
      answer: "FALSE",
    },
    {
      id: 12,
      title: "Cyber Detective",
      difficulty: "Hard",
      points: 110,
      category: "Investigation",
      question: `
      Agent, we need your help investigating an email that was sent to one of our team members. Read it carefully and determine if it's real or fake.

      From: amazon-support@amazn-secure.net
      To: customer@email.com
      Subject: URGENT: Your Amazon Account Has Been Compromised
      
      Dear Valued Customer,
      
      We have detected suspicious activity on your Amazon account. Your account has been temporarily limited. You must verify your information immediately or your account will be permanently suspended.
      
      Click here to verify your account: http://amazn-account-verify.com/login
      
      Please provide your:
      - Full name
      - Address
      - Credit card information
      - Amazon password
      
      This is urgent! You have 24 hours to respond or your account will be closed.
      
      Thank you,
      Amazon Security Team
      Customer Service: 1-888-555-0123
      
      Is this email real or fake? (Type "real" or "fake")
    `,
      answer: "fake",
    },
    {
      id: 13,
      title: "Hidden Message in Sports",
      difficulty: "Expert",
      points: 120,
      category: "Steganography",
      question: `
    Agent, we've intercepted a sports broadcast that we believe contains a hidden message. Look carefully at the image, particularly around the scoreboard area.
    
    <div class="mt-4 mb-4">
      <button 
        type="button"
        class="flex items-center justify-center w-full p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-indigo-500 transition-colors"
        onclick="window.dispatchEvent(new CustomEvent('showSportsImage'))"
      >
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/agent%20ball-gQsG9xIhUewNGonIPycNEuZidyvMtG.png"
          alt="Basketball game moment"
          class="w-full h-auto rounded-md"
        />
      </button>
    </div>
    
    What is the hidden message? (Type your answer in ALL CAPS)
  `,
      answer: "AGENT BALLER",
    },
    {
      id: 14,
      title: "Inspect",
      difficulty: "Expert",
      points: 130,
      category: "Web",
      question: `
  Agent, we've discovered a suspicious website that might contain hidden information. Your task is to:

  1. Right-click anywhere on this page
  2. Click "Inspect" or press Ctrl+Shift+I (Cmd+Option+I on Mac)
  3. Look through the HTML source code for any hidden comments or elements
  4. Find the hidden password

  Hint: Developers sometimes hide sensitive information in the page source!

  What is the hidden password?
`,
      answer: "H1dd3n_1n_Pl41n_S1ght!",
    },
    {
      id: 7,
      title: "Puzzle Box",
      difficulty: "Expert",
      points: 140,
      category: "Puzzles",
      question: `
      Agent, we've found a digital puzzle box with a 4-digit code. We have some clues about the code:

      1. The first digit is one more than the last digit
      2. The second digit is twice the first digit
      3. The third digit is the sum of the first and second digits
      4. The sum of all four digits is 20

      What is the 4-digit code that opens the puzzle box?
    `,
      answer: "3692",
    },
    {
      id: 16,
      title: "Binary Code",
      difficulty: "Expert",
      points: 150,
      category: "Coding",
      question: `
  Agent, we've intercepted a message in binary code. Your task is to decode it to reveal the secret message.
  
  Here's the binary message:
  
  <div class="my-4 p-3 bg-blue-100 rounded-md font-mono text-center select-all">
    01001000 01000101 01001100 01001100 01001111
  </div>
  
  To decode this message:
  1. Copy the binary code above
  2. Use an online binary to text converter
  3. Submit the decoded message
  
  <div class="mt-4">
    <p>Need help? Watch this tutorial:</p>
    <a href="https://www.youtube.com/watch?v=H4l42nbYmrU" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline flex items-center mt-2">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      YouTube Tutorial: How to Convert Binary to Text
    </a>
  </div>
  
  What is the decoded message? (Type your answer in ALL CAPS)
  `,
      answer: "HELLO",
    },
    {
      id: 17,
      title: "Final Boss",
      difficulty: "Expert",
      points: 150,
      category: "Mixed",
      question: "What is 1+1=?",
      answer: "2",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-indigo-600 text-white py-8 mb-8 text-center rounded-lg">
        <h1 className="text-3xl font-bold">Challenges</h1>
      </div>
      <ChallengeList challenges={challenges} />
      <ResetProgressButton />
    </div>
  )
}
