// Rolagem suave para as seções ao clicar nos links da navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Adicionar animação sutil ao rolar
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.benefit, .steps li, .testimonial, .features-list li, .pricing-plan');
hiddenElements.forEach((el) => observer.observe(el));

// Lógica para alternar entre planos Básico e Premium
document.querySelectorAll('.upgrade-button').forEach(button => {
    button.addEventListener('click', function () {
        const course = this.getAttribute('data-course');
        const parentPlan = this.closest('.pricing-plan');
        const basicPlan = parentPlan.querySelector(`.plan-option.basic[data-course="${course}"]`);
        const premiumPlan = parentPlan.querySelector(`.plan-option.premium[data-course="${course}"]`);
        if (basicPlan && premiumPlan) {
            basicPlan.classList.add('hidden');
            premiumPlan.classList.remove('hidden');
        }
    });
});

document.querySelectorAll('.back-button').forEach(button => {
    button.addEventListener('click', function () {
        const course = this.getAttribute('data-course');
        const parentPlan = this.closest('.pricing-plan');
        const basicPlan = parentPlan.querySelector(`.plan-option.basic[data-course="${course}"]`);
        const premiumPlan = parentPlan.querySelector(`.plan-option.premium[data-course="${course}"]`);
        if (basicPlan && premiumPlan) {
            premiumPlan.classList.add('hidden');
            basicPlan.classList.remove('hidden');
        }
    });
});

// Lógica para os modais
const courseSelectionModal = document.getElementById('course-selection-modal');
const cartModal = document.getElementById('cart-modal');
const confirmationModal = document.getElementById('confirmation-modal');
const loginModal = document.getElementById('login-modal');
const reviewsModal = document.getElementById('reviews-modal');
const aboutModal = document.getElementById('about-modal');
const courseSelect = document.getElementById('course-select');
const planSelect = document.getElementById('plan-select');
const leadForm = document.querySelector('.lead-form');
const cartContent = document.getElementById('cart-content');
const finalizePurchaseButton = document.getElementById('finalize-purchase');
const confirmationMessage = document.getElementById('confirmation-message');
const firstNameInput = document.getElementById('first-name');
const lastNameInput = document.getElementById('last-name');
const emailInput = document.getElementById('email');

function openModal(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('show');
}

function closeModal(modal) {
    modal.classList.remove('show');
    modal.classList.add('hidden');
}

// Fechar todos os modais
function closeAllModals() {
    [courseSelectionModal, cartModal, confirmationModal, loginModal, reviewsModal, aboutModal].forEach(modal => {
        closeModal(modal);
    });
}

// Fechar modais ao clicar no botão de fechar
document.querySelectorAll('.close-button').forEach(button => {
    button.addEventListener('click', function () {
        closeModal(this.closest('.modal'));
    });
});

// Abrir modais do menu rápido
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const modalId = this.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        closeAllModals();
        openModal(modal);
    });
});

// Abrir modal de seleção de curso ao enviar o formulário
leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    if (firstName && lastName && email) {
        closeAllModals();
        openModal(courseSelectionModal);
    } else {
        alert('Por favor, preencha todos os campos: Nome, Sobrenome e E-mail.');
        if (!firstName) firstNameInput.focus();
        else if (!lastName) lastNameInput.focus();
        else emailInput.focus();
    }
});

// Abrir modal de seleção com curso e plano pré-selecionados, mas exigir nome, sobrenome e e-mail
document.querySelectorAll('.cta-button[data-course]').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        if (!firstName || !lastName || !email) {
            alert('Por favor, preencha todos os campos: Nome, Sobrenome e E-mail antes de escolher um plano.');
            if (!firstName) firstNameInput.focus();
            else if (!lastName) lastNameInput.focus();
            else emailInput.focus();
            document.querySelector('#call-to-action').scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const course = this.getAttribute('data-course');
        const plan = this.getAttribute('data-plan');
        courseSelect.value = course;
        planSelect.value = plan;
        closeAllModals();
        openModal(courseSelectionModal);
        document.querySelector('#call-to-action').scrollIntoView({ behavior: 'smooth' });
    });
});

// Mostrar carrinho ao selecionar curso e plano
document.getElementById('course-selection-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const course = courseSelect.value;
    const plan = planSelect.value;
    const courseName = courseSelect.options[courseSelect.selectedIndex].text;
    const planName = planSelect.options[planSelect.selectedIndex].text;
    const price = plan === 'basico' ? 'R$99/mês' : 'R$149/mês';

    cartContent.innerHTML = `
        <p><strong>Curso:</strong> ${courseName}</p>
        <p><strong>Plano:</strong> ${planName}</p>
        <p><strong>Preço:</strong> ${price}</p>
    `;
    closeAllModals();
    openModal(cartModal);
});

// Finalizar compra e mostrar mensagem de confirmação
finalizePurchaseButton.addEventListener('click', function () {
    const courseName = courseSelect.options[courseSelect.selectedIndex].text;
    const planName = planSelect.options[planSelect.selectedIndex].text;
    confirmationMessage.textContent = `Bem-vindo, você assinou ${courseName} ${planName}!`;
    closeAllModals();
    openModal(confirmationModal);
});

// Fechar modal de confirmação
document.querySelector('.close-confirmation').addEventListener('click', function () {
    closeModal(confirmationModal);
});

document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    if (email && password) {
        alert('Login realizado com sucesso!');
        closeAllModals();
    } else {
        alert('Por favor, preencha todos os campos.');
    }
});