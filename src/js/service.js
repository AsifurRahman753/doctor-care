const services = [
  {
    title: "Problemas digestivos",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
  {
    title: "Saúde Hormonal",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
  {
    title: "Bem-estar mental",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
  {
    title: "Cuidados Pediátricos",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
  {
    title: "Autoimune e Inflamação",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
  {
    title: "Saúde do Coração",
    description: `Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.`,
  },
];

function serviceContent(service){
    return `
        <div class="bg-brand-beige p-8 space-y-5 rounded-2xl shadow-2xl overflow-hidden transition-all hover:scale-105 cursor-pointer duration-400 ease-in-out">
            <img src="./images/service-icon.png">
            <h1 class="font-bold text-xl">${service.title}</h1>
            <p>${service.description}</p>
        </div>
    `
}

const serviceContainer = document.getElementById("service-container");

serviceContainer.innerHTML = services.map(service => serviceContent(service)).join('');