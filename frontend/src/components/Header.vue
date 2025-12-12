  <template>
  <div class="flex bg-[#fff6ea] items-center justify-between p-8">

    <!-- SIDEBAR -->
    <aside
      class="fixed left-0 top-0 h-full w-[100px] bg-[#fffdfb] border-r border-gray-200 flex flex-col py-12 px-5 space-y-8 z-40"
    >
     <!-- Navigation Links -->
      <nav class="flex flex-col space-y-1">
         <div class="flex-grow"></div> 
         <div class="flex-grow"></div>
          <div class="flex-grow"></div>
       <!-- Home icon -->
  <div @click="goHome" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="43" height="43" viewBox="0 0 16 16">
      <rect width="16" height="16" fill="none" />
      <path
        fill="#464444"
        d="M7.313 1.262a1 1 0 0 1 1.374 0l4.844 4.579c.3.283.469.678.469 1.09v5.57a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 9 12.5V10a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v2.5A1.5 1.5 0 0 1 5.5 14h-2A1.5 1.5 0 0 1 2 12.5V6.93c0-.412.17-.807.47-1.09zM8 1.988l-4.844 4.58A.5.5 0 0 0 3 6.93v5.57a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5V10a1.5 1.5 0 0 1 1.5-1.5h1A1.5 1.5 0 0 1 10 10v2.5a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5V6.93a.5.5 0 0 0-.156-.363z"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Home
  </div>
</div>
 <div class="flex-grow">

 </div><div class="flex-grow"></div>
 <div class="flex-grow"></div>
 <div class="flex-grow"></div>
 <div class="flex-grow"></div>
<!-- Create icon -->
<div @click.stop="toggleCreateMenu" class="relative group flex justify-center mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="#464444"
        d="M18.438 20.938H5.563a2.5 2.5 0 0 1-2.5-2.5V5.564a2.5 2.5 0 0 1 2.5-2.5h12.875a2.5 2.5 0 0 1 2.5 2.5v12.874a2.5 2.5 0 0 1-2.5 2.5M5.563 4.064a1.5 1.5 0 0 0-1.5 1.5v12.874a1.5 1.5 0 0 0 1.5 1.5h12.875a1.5 1.5 0 0 0 1.5-1.5V5.564a1.5 1.5 0 0 0-1.5-1.5Z"
      />
      <path
        fill="#464444"
        d="M15 12.5h-2.5V15a.5.5 0 0 1-1 0v-2.5H9a.5.5 0 0 1 0-1h2.5V9a.5.5 0 0 1 1 0v2.5H15a.5.5 0 0 1 0 1"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Create
  </div>

  <CreateMenu :isOpen="isCreateMenuOpen" @close="closeCreateMenu" @createPost="handleCreatePost" @goToCloset="handleGoToCloset" />
</div>



<!-- Messages Modal -->
<Messages :isModal="isMessagesOpen" @close="closeMessages" />

<!-- Updates Modal -->
<Updates :isModal="isUpdatesOpen" @close="closeUpdates" />

<!-- Closet icon -->
<div @click="handleGoToCloset" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none"/>
      <g fill="none" stroke="#636363" stroke-width="1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 14H8m8 0h-1"/>
        <path d="M12 2h8.4a.6.6 0 0 1 .6.6v18.8a.6.6 0 0 1-.6.6H12m0-20H3.6a.6.6 0 0 0-.6.6v18.8a.6.6 0 0 0 .6.6H12m0-20v20"/></g>
      </svg>
    </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Closet
  </div>
</div>

<!-- Updates icon -->
<div @click="toggleUpdates" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="none"
        stroke="#464444"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1"
        d="M18 8.4c0-1.697-.632-3.325-1.757-4.525S13.59 2 12 2s-3.117.674-4.243 1.875C6.632 5.075 6 6.703 6 8.4C6 15.867 3 18 3 18h18s-3-2.133-3-9.6M13.73 21a2 2 0 0 1-3.46 0"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Updates
  </div>
</div>

<!-- Messages icon -->
<div @click="toggleMessages" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="none"
        stroke="#464444"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1"
        d="M12 11v-.5m4 .5v-.5M8 11v-.5m-4.536 6.328C2 15.657 2 14.771 2 11s0-5.657 1.464-6.828C4.93 3 7.286 3 12 3s7.071 0 8.535 1.172S22 7.229 22 11s0 4.657-1.465 5.828C19.072 18 16.714 18 12 18c-2.51 0-3.8 1.738-6 3v-3.212c-1.094-.163-1.899-.45-2.536-.96"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Messages
  </div>
</div>

<!-- Challenges icon -->
<div @click="goToChallenges" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="none"
        stroke="#464444"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1"
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Challenges
  </div>
</div>

<!-- Trends icon -->
<div @click="goToTrends" class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="none"
        stroke="#464444"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1"
        d="M3 3v18h18M18 9l-5 5-3-3-6 6"
      />
    </svg>
  </div>
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Trends
  </div>
</div>

<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>

<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>

<div class="flex-grow"></div>
<div class="flex-grow"></div>
<div class="flex-grow"></div>


     <!-- Settings icon -->
<div class="relative group flex justify-center  mb-4 cursor-pointer">
  <div class="p-3 rounded-full hover:bg-[#f0e6c4] transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24">
      <rect width="24" height="24" fill="none" />
      <path
        fill="none"
        stroke="#464444"
        stroke-width="1"
        d="m17.3 10.453l1.927.315a.326.326 0 0 1 .273.322v1.793a.326.326 0 0 1-.27.321l-1.93.339q-.167.582-.459 1.111l1.141 1.584a.326.326 0 0 1-.034.422l-1.268 1.268a.326.326 0 0 1-.418.037l-1.6-1.123a5.5 5.5 0 0 1-1.118.468l-.34 1.921a.326.326 0 0 1-.322.269H11.09a.325.325 0 0 1-.321-.272l-.319-1.911a5.5 5.5 0 0 1-1.123-.465l-1.588 1.113a.326.326 0 0 1-.418-.037L6.052 16.66a.33.33 0 0 1-.035-.42l1.123-1.57a5.5 5.5 0 0 1-.47-1.129l-1.901-.337a.326.326 0 0 1-.269-.321V11.09c0-.16.115-.296.273-.322l1.901-.317q.173-.59.47-1.128l-1.11-1.586a.326.326 0 0 1 .037-.417L7.34 6.053a.326.326 0 0 1 .42-.035l1.575 1.125q.533-.292 1.121-.46l.312-1.91a.326.326 0 0 1 .322-.273h1.793c.159 0 .294.114.322.27l.336 1.92q.585.169 1.12.465l1.578-1.135a.326.326 0 0 1 .422.033l1.268 1.268a.326.326 0 0 1 .036.418L16.84 9.342q.29.53.46 1.11ZM9.716 12a2.283 2.283 0 1 0 4.566 0a2.283 2.283 0 0 0-4.566 0Z"
        clip-rule="evenodd"
      />
    </svg>
  </div>

  <!-- Tooltip -->
  <div
    class="absolute left-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
  >
    Settings
  </div>
</div>

      </nav>
    </aside>

    <!-- MAIN CONTENT AREA -->
    <div class="flex-1 ml-[100px] flex flex-col">
      <!-- HEADER -->
      <header
        class="bg-[#fffdfb] px-4 pb-0 shadow-sm fixed top-0 left-[100px] w-[calc(100%-100px)] z-30 flex items-center justify-between"
      >
      <!-- Left: Glamr Logo --> 
      <div class="flex items-center space-x-1"> 
 <svg width="250" height="160" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M249 209C251.97 209 254.94 209 258 209C259.98 210.65 261.96 212.3 264 214C265.32 213.34 266.64 212.68 268 212C269.32 211.01 270.64 210.02 272 209C274.64 209 277.28 209 280 209C280.99 209.99 281.98 210.98 283 212C283 214.97 283 217.94 283 221C282.34 222.32 281.68 223.64 281 225C280.794 226.567 280.588 228.135 280.375 229.75C280.684 232.844 280.684 232.844 281 236C282.155 238.537 283.31 241.074 284.5 243.688C285.227 245.047 285.954 246.407 286.703 247.809C287.461 249.192 288.219 250.575 289 252C289.717 253.373 290.433 254.746 291.172 256.16C291.858 257.51 292.543 258.859 293.25 260.25C295.106 264.086 295.106 264.086 297 268C297.784 270.145 298.567 272.29 299.375 274.5C299.911 276.315 300.448 278.13 301 280C301.99 283.96 301.99 283.96 303 288C303.149 290.378 303.149 290.378 303.301 292.805C303.305 294.478 303.309 296.151 303.312 297.875C303.289 299.633 303.266 301.392 303.242 303.203C303.162 304.786 303.082 306.369 303 308C302.649 309.856 302.299 311.713 301.938 313.625C301.298 315.069 300.659 316.512 300 318C298.989 319.732 297.979 321.465 296.938 323.25C295.638 324.817 294.339 326.385 293 328C291.268 329.217 289.535 330.434 287.75 331.688C286.183 332.451 284.615 333.214 283 334C281.515 333.505 281.515 333.505 280 333C280.495 331.515 280.495 331.515 281 330C281.186 327.587 281.186 327.587 281.375 325.125C281.251 323.434 281.128 321.743 281 320C279.35 318.35 277.7 316.7 276 315C274.35 314.34 272.7 313.68 271 313C269.211 312.898 267.422 312.796 265.578 312.691C263.49 312.649 261.402 312.606 259.25 312.562C257.172 312.523 255.094 312.483 252.953 312.441C250.989 312.296 249.024 312.15 247 312C245.344 311.55 243.687 311.1 241.98 310.637C240.01 309.827 240.01 309.827 238 309C236.051 307.639 236.051 307.639 234.062 306.25C232.722 304.848 231.381 303.445 230 302C228.329 299.587 226.659 297.174 224.938 294.688C224.096 293.384 223.254 292.081 222.387 290.738C221.599 289.505 220.811 288.271 220 287C218.763 285.144 217.525 283.287 216.25 281.375C215.178 279.931 214.105 278.488 213 277C211.02 275.35 209.04 273.7 207 272C206.34 271.67 205.68 271.34 205 271C203.329 270.876 201.659 270.752 199.938 270.625C197.978 270.749 196.019 270.873 194 271C192.35 271.763 190.7 272.526 189 273.312C187.68 274.199 186.36 275.086 185 276C184.01 276.99 183.02 277.98 182 279C181.34 279 180.68 279 180 279C180.371 277.515 180.743 276.03 181.125 274.5C181.744 272.685 182.362 270.87 183 269C184.392 266.865 184.392 266.865 185.812 264.688C186.864 263.471 187.916 262.254 189 261C190.98 259.35 192.96 257.7 195 256C196.567 255.113 198.135 254.226 199.75 253.312C201.483 252.549 203.215 251.786 205 251C206.392 250.62 207.784 250.239 209.219 249.848C211.127 249.568 213.034 249.288 215 249C219.169 248.973 219.169 248.973 223.422 248.945C225.702 248.982 225.702 248.982 228.027 249.02C230.365 249.072 230.365 249.072 232.75 249.125C234.324 249.168 235.898 249.21 237.52 249.254C239.792 249.287 239.792 249.287 242.109 249.32C244.713 249.215 247.317 249.109 250 249C251.98 247.68 253.96 246.36 256 245C256.33 244.67 256.66 244.34 257 244C257 241.03 257 238.06 257 235C255.907 232.917 254.814 230.834 253.688 228.688C252.471 226.811 251.254 224.934 250 223C249.01 221.68 248.02 220.36 247 219C247 216.36 247 213.72 247 211C247.66 210.34 248.32 209.68 249 209Z" fill="#DB0258"/>
<path d="M245 141C247.743 140.897 250.486 140.794 253.312 140.688C257.613 140.842 257.613 140.842 262 141C264.248 141.371 266.496 141.743 268.812 142.125C270.854 142.744 272.896 143.362 275 144C276.959 144.804 278.919 145.609 280.938 146.438C282.938 147.613 284.939 148.789 287 150C288.773 151.288 288.773 151.288 290.582 152.602C291.792 153.579 293.003 154.556 294.25 155.562C295.417 156.603 296.583 157.643 297.785 158.715C298.846 159.799 299.907 160.883 301 162C303.32 165.279 303.32 165.279 305.688 168.625C306.781 170.729 307.874 172.833 309 175C309.639 176.836 310.279 178.671 310.938 180.562C311.288 182.027 311.639 183.491 312 185C312.495 186.98 312.495 186.98 313 189C313.09 190.555 313.18 192.109 313.273 193.711C313.307 195.58 313.34 197.449 313.375 199.375C313.363 201.35 313.352 203.325 313.34 205.359C313.228 207.221 313.116 209.082 313 211C312.319 213.516 311.639 216.033 310.938 218.625C309.968 220.729 308.999 222.832 308 225C306.804 227.269 305.607 229.537 304.375 231.875C303.261 233.566 302.147 235.257 301 237C300.01 237 299.02 237 298 237C297.34 235.68 296.68 234.36 296 233C295.938 231.598 295.876 230.195 295.812 228.75C295.874 226.853 295.936 224.955 296 223C296.186 220.298 296.371 217.596 296.562 214.812C296.707 212.234 296.851 209.656 297 207C296.505 203.535 296.505 203.535 296 200C295.67 199.01 295.34 198.02 295 197C293.02 196.505 293.02 196.505 291 196C288.69 196 286.38 196 284 196C282.35 196.99 280.7 197.98 279 199C278.34 199 277.68 199 277 199C277.66 197.35 278.32 195.7 279 194C279.536 192.618 280.073 191.236 280.625 189.812C281.079 187.894 281.533 185.976 282 184C282.098 182.569 282.196 181.138 282.297 179.664C282.323 178.104 282.348 176.545 282.375 174.938C282.251 171.988 282.128 169.039 282 166C281.608 164.267 281.216 162.535 280.812 160.75C280.214 159.513 279.616 158.275 279 157C277.35 155.02 275.7 153.04 274 151C272.68 150.34 271.36 149.68 270 149C267.185 148.752 267.185 148.752 264.312 148.5C262.229 148.665 260.146 148.83 258 149C256.309 149.928 254.618 150.856 252.875 151.812C250.957 153.39 250.957 153.39 249 155C248.34 155.99 247.68 156.98 247 158C246.889 159.664 246.778 161.328 246.664 163.043C246.651 165.071 246.638 167.098 246.625 169.188C246.582 172.21 246.582 172.21 246.539 175.293C246.691 177.176 246.843 179.06 247 181C248.32 183.64 249.64 186.28 251 189C253.475 190.98 253.475 190.98 256 193C257.32 193.99 258.64 194.98 260 196C258.698 196.182 257.396 196.364 256.055 196.551C254.345 196.802 252.636 197.054 250.875 197.312C249.181 197.556 247.487 197.8 245.742 198.051C244.177 198.364 242.612 198.677 241 199C239.02 199.99 237.04 200.98 235 202C234.34 202.99 233.68 203.98 233 205C233 206.238 233 207.475 233 208.75C233.495 211.349 233.495 211.349 234 214C234.928 216.516 235.856 219.033 236.812 221.625C237.864 224.059 238.916 226.493 240 229C241.98 232.465 241.98 232.465 244 236C243.907 238.382 243.907 238.382 243.812 240.812C243.544 242.194 243.276 243.576 243 245C242.67 245.66 242.34 246.32 242 247C240.256 247.073 238.512 247.147 236.715 247.223C233.36 247.143 233.36 247.143 229.938 247.062C227.719 247.033 225.501 247.003 223.215 246.973C221.164 246.652 219.113 246.331 217 246C214.734 244.38 214.734 244.38 212.422 242.727C211.293 241.497 210.163 240.267 209 239C207.783 237.453 206.566 235.906 205.312 234.312C204.219 232.559 203.126 230.806 202 229C201.072 226.999 200.144 224.999 199.188 222.938C198.466 220.978 197.744 219.019 197 217C196.633 215.585 196.265 214.169 195.887 212.711C195.594 211.156 195.301 209.602 195 208C194.889 206.478 194.778 204.955 194.664 203.387C194.651 201.836 194.638 200.285 194.625 198.688C194.646 197.031 194.666 195.375 194.688 193.668C194.791 192.128 194.894 190.587 195 189C195.536 186.855 196.072 184.71 196.625 182.5C197.801 179.778 197.801 179.778 199 177C199.846 175.185 200.691 173.37 201.562 171.5C202.697 169.685 203.831 167.87 205 166C206.733 163.938 208.465 161.875 210.25 159.75C212.147 157.853 214.045 155.955 216 154C217.691 152.68 219.382 151.36 221.125 150C222.734 149.01 224.343 148.02 226 147C227.485 146.237 228.97 145.474 230.5 144.688C231.985 144.131 233.47 143.574 235 143C237.228 142.381 237.228 142.381 239.5 141.75C242.222 141.379 242.222 141.379 245 141Z" fill="#FDE457"/>
<path d="M259 151C260.712 150.856 262.424 150.711 264.188 150.562C266.106 150.707 268.024 150.851 270 151C271.32 151.825 272.64 152.65 274 153.5C274.99 154.655 275.98 155.81 277 157C277.99 159.64 278.98 162.28 280 165C280.144 167.888 280.289 170.775 280.438 173.75C280.41 175.316 280.383 176.882 280.355 178.496C280.238 179.982 280.121 181.469 280 183C279.423 185.248 278.845 187.496 278.25 189.812C277.507 191.524 276.765 193.236 276 195C274.02 197.475 274.02 197.475 272 200C270.68 200.66 269.36 201.32 268 202C266.515 201.505 266.515 201.505 265 201C266.423 199.453 266.423 199.453 267.875 197.875C268.906 196.596 269.938 195.318 271 194C271.66 192.02 272.32 190.04 273 188C273 185.36 273 182.72 273 180C272.051 181.444 271.103 182.888 270.125 184.375C269.094 185.901 268.062 187.428 267 189C266.34 189.66 265.68 190.32 265 191C262.36 191 259.72 191 257 191C255.35 189.35 253.7 187.7 252 186C251.01 184.02 250.02 182.04 249 180C248.897 178.247 248.794 176.494 248.688 174.688C248.791 173.141 248.894 171.594 249 170C249.66 169.67 250.32 169.34 251 169C251.289 171.042 251.577 173.084 251.875 175.188C252.246 177.436 252.618 179.684 253 182C253.66 183.65 254.32 185.3 255 187C257.135 187.619 257.135 187.619 259.312 188.25C260.859 188.167 262.406 188.085 264 188C265.65 185.69 267.3 183.38 269 181C269.33 178.36 269.66 175.72 270 173C269.01 171.68 268.02 170.36 267 169C267 168.34 267 167.68 267 167C266.01 167 265.02 167 264 167C265.32 168.65 266.64 170.3 268 172C267.67 172.66 267.34 173.32 267 174C265.35 172.68 263.7 171.36 262 170C260.494 169.691 258.989 169.381 257.438 169.062C255.241 168.537 255.241 168.537 253 168C251.68 166.35 250.36 164.7 249 163C249.33 161.35 249.66 159.7 250 158C251.134 156.927 252.269 155.855 253.438 154.75C254.613 153.842 255.789 152.935 257 152C257.66 151.67 258.32 151.34 259 151Z" fill="#0A0A0A"/>
<path d="M285 198C287.31 198.33 289.62 198.66 292 199C292.99 200.65 293.98 202.3 295 204C295.083 206.289 295.165 208.579 295.25 210.938C295.167 213.268 295.085 215.599 295 218C294.67 219.98 294.34 221.96 294 224C293.835 225.526 293.67 227.052 293.5 228.625C293.665 230.399 293.83 232.173 294 234C295.052 236.001 296.104 238.001 297.188 240.062C299.075 243.002 299.075 243.002 301 246C302.392 248.351 302.392 248.351 303.812 250.75C304.534 252.153 305.256 253.555 306 255C306.66 257.64 307.32 260.28 308 263C308 265.31 308 267.62 308 270C307.34 270 306.68 270 306 270C305.608 268.082 305.216 266.164 304.812 264.188C304.214 261.816 303.616 259.444 303 257C301.927 255.103 300.855 253.205 299.75 251.25C298.513 249.518 297.275 247.785 296 246C294.721 244.329 293.443 242.659 292.125 240.938C291.094 239.638 290.062 238.339 289 237C288.67 236.34 288.34 235.68 288 235C288.049 232.721 288.098 230.442 288.148 228.094C288.261 223.84 288.261 223.84 288.375 219.5C288.465 216.664 288.555 213.828 288.648 210.906C288.434 208.627 288.22 206.348 288 204C285.69 203.34 283.38 202.68 281 202C281 201.34 281 200.68 281 200C282.32 199.34 283.64 198.68 285 198Z" fill="#1A1A1A"/>
<path d="M264 197C264.99 197.33 265.98 197.66 267 198C265.577 198.763 264.154 199.526 262.688 200.312C260.811 201.199 258.934 202.086 257 203C254.123 203.773 254.123 203.773 251.188 204.562C249.476 205.037 247.764 205.511 246 206C244.35 207.32 242.7 208.64 241 210C241 212.64 241 215.28 241 218C241.33 220.31 241.66 222.62 242 225C241.01 223.68 240.02 222.36 239 221C238.01 218.69 237.02 216.38 236 214C236 211.03 236 208.06 236 205C237.98 203.68 239.96 202.36 242 201C246.238 200.443 246.238 200.443 250.562 199.875C253.347 199.586 256.131 199.298 259 199C260.65 198.34 262.3 197.68 264 197Z" fill="#101010"/>
<path d="M250 169C250.33 169 250.66 169 251 169C251.309 171.042 251.619 173.084 251.938 175.188C252.288 177.436 252.639 179.684 253 182C253.66 183.65 254.32 185.3 255 187C257.197 187.526 257.197 187.526 259.438 188.062C261.696 188.032 261.696 188.032 264 188C264.99 186.68 265.98 185.36 267 184C267.66 184 268.32 184 269 184C268.67 185.32 268.34 186.64 268 188C267.01 188.99 266.02 189.98 265 191C262.36 191 259.72 191 257 191C255.35 189.35 253.7 187.7 252 186C251.01 184.02 250.02 182.04 249 180C248.917 178.247 248.835 176.494 248.75 174.688C248.833 173.141 248.915 171.594 249 170C249.33 169.67 249.66 169.34 250 169Z" fill="#282828"/>
<path d="M247 225C247.66 225 248.32 225 249 225C249.99 226.98 250.98 228.96 252 231C252 233.64 252 236.28 252 239C249.525 242.465 249.525 242.465 247 246C246.67 245.34 246.34 244.68 246 244C246.99 240.535 246.99 240.535 248 237C248 234.36 248 231.72 248 229C247.67 227.68 247.34 226.36 247 225Z" fill="#242424"/>
</svg>

      </div>
        <!-- Search Bar -->
   <div class="mx-4 flex justify-center">
  <div class="relative">
    <input
      type="text"
      placeholder="Search for outfit inspirations......"
      v-model="localSearch"
      @keyup.enter="updateSearch"
      class="w-[1500px] rounded-full border border-gray-300 px-5 py-3 text-gray-900 focus:ring-2 focus:ring-[#c8a375] focus:outline-none"
    />
    <svg
      @click="toggleSearch"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.8"
      :stroke="searchQuery ? '#c8a375' : '#888'"
      class="w-5 h-5 absolute right-5 top-1/2 transform -translate-y-1/2 cursor-pointer transition-colors duration-200"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M21 21l-4.35-4.35M16.65 10.5A6.15 6.15 0 1 1 10.5 4.35a6.15 6.15 0 0 1 6.15 6.15z"
      />
    </svg>
  </div>
  
</div>

        <!-- Profile Icon -->
        <div class="flex items-center space-x-2 profile-icon" @click="toggleUserMenu">
          <svg
      xmlns="http://www.w3.org/2000/svg"
      width="36"
      height="36"
      viewBox="0 0 24 24"
      class="text-gray-700 cursor-pointer"
    >
      <rect width="24" height="24" fill="none" />
      <path
        fill="#636363"
        d="M16 10c0 2.21-1.79 4-4 4s-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4"
        stroke-width="0.1"
        stroke="#636363"
      />
      <path
        fill="#636363"
        fill-rule="evenodd"
        d="M12 24c6.63 0 12-5.37 12-12S18.63 0 12 0S0 5.37 0 12s5.37 12 12 12m6.27-2.96C21.13 19.05 23 15.75 23 12c0-6.08-4.92-11-11-11S1 5.92 1 12c0 3.75 1.87 7.05 4.73 9.04C6.435 19.72 8.71 16 12 16s5.56 3.72 6.27 5.04"
        clip-rule="evenodd"
        stroke-width="0.1"
        stroke="#636363"
      />
    </svg>
        </div>
      <UserMenu :isOpen="isUserMenuOpen" @close="closeUserMenu" />
      </header>

    </div>
  </div>
</template>

<script>
import { ref, inject } from 'vue';
import { useRouter } from 'vue-router';
import CreateMenu from './CreateMenu.vue';
import UserMenu from './UserMenu.vue';
import Messages from './Messages.vue';
import Updates from './Updates.vue';

export default {
  name: "HeaderLayout",
  components: {
    CreateMenu,
    UserMenu,
    Messages,
    Updates
  },
  setup() {
    const router = useRouter();
    const showCreatePost = inject('showCreatePost');
    const isCreateMenuOpen = ref(false);
    const searchQuery = inject('searchQuery', ref(''));
    const localSearch = ref('');

    const toggleCreateMenu = () => {
      isCreateMenuOpen.value = !isCreateMenuOpen.value;
    };

    const closeCreateMenu = () => {
      isCreateMenuOpen.value = false;
    };

    const handleCreatePost = () => {
      showCreatePost.value = true;
      closeCreateMenu();
    };

    const handleGoToCloset = () => {
      router.push('/closet');
      closeCreateMenu();
    };

    const isLoggedIn = inject('isLoggedIn');

    // New state for UserMenu toggle
    const isUserMenuOpen = ref(false);

    // Toggle function for UserMenu
    const toggleUserMenu = () => {
      isUserMenuOpen.value = !isUserMenuOpen.value;
    };

    // Close UserMenu
    const closeUserMenu = () => {
      isUserMenuOpen.value = false;
    };

    const isMessagesOpen = ref(false);

    const toggleMessages = () => {
      isMessagesOpen.value = !isMessagesOpen.value;
    };

    const closeMessages = () => {
      isMessagesOpen.value = false;
    };

    const isUpdatesOpen = ref(false);

    const toggleUpdates = () => {
      isUpdatesOpen.value = !isUpdatesOpen.value;
    };

    const closeUpdates = () => {
      isUpdatesOpen.value = false;
    };

    const updateSearch = () => {
      searchQuery.value = localSearch.value;
    };

    const toggleSearch = () => {
      if (searchQuery.value) {
        searchQuery.value = '';
        localSearch.value = '';
      } else {
        updateSearch();
      }
    };

    const goHome = () => {
      router.push('/home');
      searchQuery.value = '';
      localSearch.value = '';
    };

    const goToChallenges = () => {
      router.push('/challenges');
    };

    const goToTrends = () => {
      router.push('/trends');
    };

    return {
      isCreateMenuOpen,
      toggleCreateMenu,
      closeCreateMenu,
      handleCreatePost,
      handleGoToCloset,
      isLoggedIn,
      isUserMenuOpen,
      toggleUserMenu,
      closeUserMenu,
      isMessagesOpen,
      toggleMessages,
      closeMessages,
      isUpdatesOpen,
      toggleUpdates,
      closeUpdates,
      searchQuery,
      localSearch,
      toggleSearch,
      goHome,
      goToChallenges,
      goToTrends
    };
  }
};
</script>

