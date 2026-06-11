const fs = require('fs');
const path = require('path');
const { faker } = require('@faker-js/faker');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const DEPARTMENTS = ['Sales', 'Marketing', 'Support', 'Engineering', 'HR', 'Finance', 'Operations'];
const ROLES = ['ADMIN', 'MANAGER', 'SALES_REP', 'SUPPORT', 'VIEWER'];
const USER_STATUSES = ['ACTIVE', 'INACTIVE', 'SUSPENDED', 'LOCKED'];
const CUSTOMER_STATUSES = ['ACTIVE', 'INACTIVE', 'LEAD', 'VIP', 'BLOCKED'];
const LEAD_STATUSES = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST', 'DISQUALIFIED'];
const LEAD_SOURCES = ['WEBSITE', 'REFERRAL', 'CAMPAIGN', 'SOCIAL_MEDIA', 'COLD_CALL', 'EVENT', 'PARTNER', 'OTHER'];
const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED', 'REFUNDED'];
const INVOICE_STATUSES = ['DRAFT', 'SENT', 'PAID', 'PARTIALLY_PAID', 'OVERDUE', 'CANCELLED', 'REFUNDED', 'WRITTEN_OFF'];
const PAYMENT_MODES = ['UPI', 'CARD', 'CASH', 'BANK_TRANSFER', 'CHEQUE', 'CRYPTO'];
const PAYMENT_STATUSES = ['SUCCESS', 'FAILED', 'PENDING', 'REFUNDED', 'PARTIALLY_REFUNDED'];
const TICKET_STATUSES = ['OPEN', 'IN_PROGRESS', 'WAITING_ON_CUSTOMER', 'RESOLVED', 'CLOSED', 'ESCALATED'];
const TICKET_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const TICKET_CATEGORIES = ['BUG', 'FEATURE_REQUEST', 'ACCOUNT', 'BILLING', 'TECHNICAL', 'GENERAL'];
const TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'CANCELLED'];
const TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
const ACTIVITY_TYPES = ['CALL', 'EMAIL', 'MEETING', 'VISIT', 'WHATSAPP'];
const INDUSTRIES = ['Technology', 'Healthcare', 'Finance', 'Education', 'Manufacturing', 'Retail', 'Real Estate', 'Energy', 'Media', 'Transportation'];
const CUSTOMER_SOURCES = ['WEBSITE', 'REFERRAL', 'CAMPAIGN', 'SOCIAL_MEDIA', 'DIRECT', 'PARTNER', 'OTHER'];
const PRODUCT_CATEGORIES = ['Electronics', 'Software', 'Services', 'Hardware', 'Consulting', 'Training', 'Support', 'License'];
const OPPORTUNITY_STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const CAMPAIGN_TYPES = ['EMAIL', 'SOCIAL', 'PAID', 'EVENT', 'WEBINAR', 'DIRECT_MAIL', 'TELECALLING'];

function generateId() { return uuidv4(); }
function randomDate(start, end) { return faker.date.between({ from: start, to: end }).toISOString(); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickRandomN(arr, min, max) {
  const n = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

function generateUsers(count) {
  const users = [];
  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    users.push({
      id: generateId(),
      username: faker.internet.userName({ firstName, lastName }).toLowerCase(),
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      password: bcrypt.hashSync('password123', 10),
      firstName,
      lastName,
      phone: faker.phone.number(),
      role: i === 0 ? 'ADMIN' : pickRandom(ROLES),
      department: pickRandom(DEPARTMENTS),
      status: pickRandom(USER_STATUSES),
      avatar: faker.image.avatar(),
      timezone: pickRandom(['UTC', 'EST', 'PST', 'IST', 'GMT', 'CET']),
      language: pickRandom(['en', 'es', 'fr', 'de', 'ja', 'zh']),
      emailVerified: faker.datatype.boolean(0.9),
      lastLogin: randomDate('2023-01-01', '2024-12-31'),
      createdBy: 'system',
      modifiedBy: 'system',
      createdDate: randomDate('2022-01-01', '2023-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return users;
}

function generateCustomers(count, users) {
  const customers = [];
  for (let i = 0; i < count; i++) {
    const owner = pickRandom(users);
    customers.push({
      id: generateId(),
      name: faker.company.name(),
      email: faker.internet.email().toLowerCase(),
      phone: faker.phone.number(),
      company: faker.company.name(),
      industry: pickRandom(INDUSTRIES),
      website: faker.internet.url(),
      status: pickRandom(CUSTOMER_STATUSES),
      source: pickRandom(CUSTOMER_SOURCES),
      annualRevenue: parseFloat(faker.finance.amount({ min: 100000, max: 10000000, dec: 2 })),
      employeeCount: faker.number.int({ min: 10, max: 10000 }),
      description: faker.lorem.paragraph(),
      tags: pickRandomN(['vip', 'enterprise', 'startup', 'government', 'education', 'healthcare', 'finance', 'tech'], 1, 4),
      socialMedia: {
        linkedin: `https://linkedin.com/company/${faker.company.name().toLowerCase().replace(/\s/g, '')}`,
        twitter: `https://twitter.com/${faker.company.name().toLowerCase().replace(/\s/g, '')}`,
        facebook: `https://facebook.com/${faker.company.name().toLowerCase().replace(/\s/g, '')}`
      },
      ownerId: owner.id,
      createdBy: owner.id,
      modifiedBy: owner.id,
      createdDate: randomDate('2022-01-01', '2023-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return customers;
}

function generateContacts(count, customers, users) {
  const contacts = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    contacts.push({
      id: generateId(),
      customerId: customer.id,
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      phone: faker.phone.number(),
      mobile: faker.phone.number(),
      jobTitle: faker.person.jobTitle(),
      department: pickRandom(DEPARTMENTS),
      isPrimary: faker.datatype.boolean(0.3),
      isDecisionMaker: faker.datatype.boolean(0.4),
      notes: faker.lorem.sentence(),
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2022-01-01', '2023-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return contacts;
}

function generateAddresses(customers) {
  const addresses = [];
  for (const customer of customers) {
    const addrCount = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < addrCount; i++) {
      addresses.push({
        id: generateId(),
        customerId: customer.id,
        type: i === 0 ? 'BILLING' : i === 1 ? 'SHIPPING' : 'OTHER',
        addressLine1: faker.location.streetAddress(),
        addressLine2: faker.datatype.boolean(0.5) ? faker.location.secondaryAddress() : '',
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country(),
        isDefault: i === 0,
        createdDate: randomDate('2022-01-01', '2024-12-31'),
        modifiedDate: randomDate('2024-01-01', '2024-12-31'),
        version: 1
      });
    }
  }
  return addresses;
}

function generateLeads(count, users) {
  const leads = [];
  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const owner = pickRandom(users);
    leads.push({
      id: generateId(),
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      phone: faker.phone.number(),
      company: faker.company.name(),
      jobTitle: faker.person.jobTitle(),
      source: pickRandom(LEAD_SOURCES),
      status: pickRandom(LEAD_STATUSES),
      owner: owner.id,
      expectedRevenue: parseFloat(faker.finance.amount({ min: 5000, max: 500000, dec: 2 })),
      campaign: faker.datatype.boolean(0.4) ? faker.company.catchPhrase() : null,
      score: faker.number.int({ min: 0, max: 100 }),
      industry: pickRandom(INDUSTRIES),
      budget: parseFloat(faker.finance.amount({ min: 10000, max: 1000000, dec: 2 })),
      timeline: pickRandom(['immediate', '1-3 months', '3-6 months', '6-12 months', 'not sure']),
      decisionMaker: faker.datatype.boolean(0.6),
      notes: faker.lorem.paragraph(),
      convertedToCustomerId: null,
      convertedDate: null,
      createdBy: owner.id,
      modifiedBy: owner.id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return leads;
}

function generateProducts(count) {
  const products = [];
  for (let i = 0; i < count; i++) {
    const hasVariants = faker.datatype.boolean(0.3);
    const variants = hasVariants ? Array.from({ length: Math.floor(Math.random() * 4) + 2 }, () => ({
      id: generateId(),
      name: pickRandom(['Small', 'Medium', 'Large', 'XL', 'Standard', 'Premium', 'Basic']),
      sku: faker.string.alphanumeric(8).toUpperCase(),
      price: parseFloat(faker.finance.amount({ min: 10, max: 5000, dec: 2 })),
      stock: faker.number.int({ min: 0, max: 1000 }),
      attributes: { color: pickRandom(['Red', 'Blue', 'Green', 'Black', 'White']), size: pickRandom(['S', 'M', 'L', 'XL']) }
    })) : [];
    products.push({
      id: generateId(),
      name: faker.commerce.productName(),
      sku: faker.string.alphanumeric(10).toUpperCase(),
      description: faker.commerce.productDescription(),
      category: pickRandom(PRODUCT_CATEGORIES),
      price: parseFloat(faker.finance.amount({ min: 9.99, max: 9999.99, dec: 2 })),
      costPrice: parseFloat(faker.finance.amount({ min: 5, max: 5000, dec: 2 })),
      discount: parseFloat(faker.finance.amount({ min: 0, max: 50, dec: 2 })),
      taxRate: pickRandom([0, 5, 12, 18, 28]),
      unit: pickRandom(['piece', 'kg', 'meter', 'hour', 'license', 'subscription']),
      stock: faker.number.int({ min: 0, max: 10000 }),
      minStock: faker.number.int({ min: 10, max: 100 }),
      status: pickRandom(['ACTIVE', 'INACTIVE', 'DISCONTINUED']),
      images: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, () => faker.image.url()),
      variants,
      tags: pickRandomN(['new', 'popular', 'sale', 'featured', 'bestseller'], 1, 3),
      createdDate: randomDate('2023-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return products;
}

function generateOrders(count, customers, products, users) {
  const orders = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const itemCount = Math.floor(Math.random() * 5) + 1;
    const items = Array.from({ length: itemCount }, () => {
      const product = pickRandom(products);
      const qty = faker.number.int({ min: 1, max: 10 });
      const unitPrice = product.price;
      const discount = parseFloat((unitPrice * qty * (Math.random() * 0.2)).toFixed(2));
      const tax = parseFloat(((unitPrice * qty - discount) * (product.taxRate / 100)).toFixed(2));
      return {
        id: generateId(),
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: qty,
        unitPrice,
        discount,
        taxRate: product.taxRate,
        tax,
        totalPrice: parseFloat((unitPrice * qty - discount + tax).toFixed(2))
      };
    });
    const subtotal = parseFloat(items.reduce((s, item) => s + item.unitPrice * item.quantity, 0).toFixed(2));
    const orderDiscount = parseFloat((subtotal * (Math.random() * 0.15)).toFixed(2));
    const orderTax = parseFloat(((subtotal - orderDiscount) * 0.18).toFixed(2));
    const shippingCost = parseFloat(faker.finance.amount({ min: 0, max: 50, dec: 2 }));
    const total = parseFloat((subtotal - orderDiscount + orderTax + shippingCost).toFixed(2));
    orders.push({
      id: generateId(),
      orderNumber: `ORD-${String(i + 1).padStart(6, '0')}`,
      customerId: customer.id,
      status: pickRandom(ORDER_STATUSES),
      items,
      shippingAddress: {
        addressLine1: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      },
      billingAddress: {
        addressLine1: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      },
      paymentMethod: pickRandom(['Credit Card', 'Debit Card', 'UPI', 'Bank Transfer', 'Cash', 'Cheque']),
      paymentStatus: pickRandom(['PENDING', 'PAID', 'FAILED', 'REFUNDED']),
      subtotal,
      discount: orderDiscount,
      tax: orderTax,
      shippingCost,
      total,
      currency: 'USD',
      notes: faker.datatype.boolean(0.3) ? faker.lorem.sentence() : null,
      trackingNumber: faker.datatype.boolean(0.7) ? faker.string.alphanumeric(12).toUpperCase() : null,
      shippedDate: faker.datatype.boolean(0.6) ? randomDate('2024-01-01', '2024-12-31') : null,
      deliveredDate: faker.datatype.boolean(0.4) ? randomDate('2024-01-01', '2024-12-31') : null,
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return orders;
}

function generateInvoices(count, customers, orders, users) {
  const invoices = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const order = pickRandom(orders);
    const total = parseFloat(faker.finance.amount({ min: 100, max: 50000, dec: 2 }));
    const tax = parseFloat((total * 0.18).toFixed(2));
    const gst = parseFloat((total * 0.09).toFixed(2));
    const amountPaid = pickRandom([0, total, total * 0.5, total * 0.75]);
    invoices.push({
      id: generateId(),
      invoiceNumber: `INV-${String(i + 1).padStart(6, '0')}`,
      customerId: customer.id,
      orderId: order.id,
      status: pickRandom(INVOICE_STATUSES),
      items: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, () => ({
        description: faker.commerce.productName(),
        quantity: faker.number.int({ min: 1, max: 10 }),
        unitPrice: parseFloat(faker.finance.amount({ min: 10, max: 2000, dec: 2 })),
        discount: parseFloat(faker.finance.amount({ min: 0, max: 100, dec: 2 })),
        tax: parseFloat(faker.finance.amount({ min: 0, max: 500, dec: 2 })),
        total: parseFloat(faker.finance.amount({ min: 10, max: 5000, dec: 2 }))
      })),
      subtotal: total,
      discount: parseFloat(faker.finance.amount({ min: 0, max: total * 0.2, dec: 2 })),
      tax,
      gst,
      cgst: gst,
      sgst: gst,
      igst: 0,
      total,
      amountPaid,
      amountDue: total - amountPaid,
      currency: 'USD',
      issueDate: faker.date.recent({ days: 90 }).toISOString().split('T')[0],
      dueDate: faker.date.future({ years: 1 }).toISOString().split('T')[0],
      paidDate: amountPaid > 0 ? randomDate('2024-01-01', '2024-12-31') : null,
      notes: faker.datatype.boolean(0.3) ? faker.lorem.sentence() : null,
      terms: 'Payment due within 30 days',
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return invoices;
}

function generatePayments(count, customers, invoices, users) {
  const payments = [];
  for (let i = 0; i < count; i++) {
    const invoice = pickRandom(invoices);
    const amount = parseFloat(faker.finance.amount({ min: 10, max: invoice.total, dec: 2 }));
    payments.push({
      id: generateId(),
      paymentNumber: `PAY-${String(i + 1).padStart(6, '0')}`,
      customerId: invoice.customerId,
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      amount,
      mode: pickRandom(PAYMENT_MODES),
      status: pickRandom(PAYMENT_STATUSES),
      transactionId: faker.string.alphanumeric(16).toUpperCase(),
      bankName: pickRandom(['HDFC', 'ICICI', 'SBI', 'AXIS', 'Kotak', 'Yes Bank']),
      chequeNumber: faker.datatype.boolean(0.3) ? faker.string.alphanumeric(6).toUpperCase() : null,
      upiId: faker.datatype.boolean(0.4) ? `${faker.internet.email().split('@')[0]}@upi` : null,
      cardLastFour: faker.finance.creditCardNumber().slice(-4),
      notes: faker.datatype.boolean(0.3) ? faker.lorem.sentence() : null,
      paymentDate: randomDate('2024-01-01', '2024-12-31'),
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return payments;
}

function generateTasks(count, users) {
  const tasks = [];
  for (let i = 0; i < count; i++) {
    const assignee = pickRandom(users);
    const assigner = pickRandom(users);
    tasks.push({
      id: generateId(),
      title: faker.hacker.phrase(),
      description: faker.lorem.paragraph(),
      status: pickRandom(TASK_STATUSES),
      priority: pickRandom(TASK_PRIORITIES),
      assignee: assignee.id,
      assigneeName: `${assignee.firstName} ${assignee.lastName}`,
      assignedBy: assigner.id,
      assignedByName: `${assigner.firstName} ${assigner.lastName}`,
      dueDate: faker.datatype.boolean(0.7) ? randomDate('2024-06-01', '2025-06-01') : null,
      completedDate: faker.datatype.boolean(0.3) ? randomDate('2024-01-01', '2024-12-31') : null,
      reminder: faker.datatype.boolean(0.4) ? randomDate('2024-01-01', '2024-12-31') : null,
      recurrence: pickRandom(['NONE', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']),
      category: pickRandom(['Call', 'Email', 'Follow-up', 'Meeting', 'Review', 'Documentation']),
      relatedTo: { type: pickRandom(['customer', 'lead', 'order', 'ticket']), id: generateId() },
      comments: [],
      createdBy: assigner.id,
      modifiedBy: assigner.id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return tasks;
}

function generateTickets(count, customers, users) {
  const tickets = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const assignee = pickRandom(users);
    tickets.push({
      id: generateId(),
      ticketNumber: `TKT-${String(i + 1).padStart(6, '0')}`,
      subject: faker.hacker.phrase(),
      description: faker.lorem.paragraphs(2),
      status: pickRandom(TICKET_STATUSES),
      priority: pickRandom(TICKET_PRIORITIES),
      category: pickRandom(TICKET_CATEGORIES),
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      assignee: assignee.id,
      assigneeName: `${assignee.firstName} ${assignee.lastName}`,
      source: pickRandom(['EMAIL', 'PHONE', 'CHAT', 'PORTAL', 'SOCIAL_MEDIA']),
      escalationLevel: faker.number.int({ min: 0, max: 3 }),
      escalatedAt: null,
      resolvedAt: null,
      closedAt: null,
      resolution: null,
      satisfaction: faker.datatype.boolean(0.5) ? faker.number.int({ min: 1, max: 5 }) : null,
      comments: [],
      attachments: [],
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return tickets;
}

function generateActivities(count, customers, users) {
  const activities = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const user = pickRandom(users);
    activities.push({
      id: generateId(),
      type: pickRandom(ACTIVITY_TYPES),
      subject: faker.hacker.phrase(),
      description: faker.lorem.paragraph(),
      customerId: customer.id,
      customerName: customer.name,
      performedBy: user.id,
      performedByName: `${user.firstName} ${user.lastName}`,
      status: pickRandom(['PLANNED', 'COMPLETED', 'CANCELLED']),
      startDate: randomDate('2024-01-01', '2024-12-31'),
      endDate: randomDate('2024-01-01', '2024-12-31'),
      duration: faker.number.int({ min: 15, max: 120 }),
      outcome: pickRandom(['Successful', 'Follow-up Required', 'Not Interested', 'Rescheduled']),
      notes: faker.lorem.sentence(),
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return activities;
}

function generateNotes(count, customers, users) {
  const notes = [];
  for (let i = 0; i < count; i++) {
    notes.push({
      id: generateId(),
      customerId: pickRandom(customers).id,
      title: faker.lorem.sentence(),
      content: faker.lorem.paragraphs(2),
      type: pickRandom(['GENERAL', 'CALL', 'MEETING', 'FOLLOW_UP', 'COMPLAINT', 'FEEDBACK']),
      pinned: faker.datatype.boolean(0.1),
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return notes;
}

function generateOpportunities(count, customers, users) {
  const opportunities = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const owner = pickRandom(users);
    opportunities.push({
      id: generateId(),
      name: `${customer.name} - ${faker.company.catchPhrase()}`,
      customerId: customer.id,
      customerName: customer.name,
      stage: pickRandom(OPPORTUNITY_STAGES),
      amount: parseFloat(faker.finance.amount({ min: 10000, max: 500000, dec: 2 })),
      probability: pickRandom([10, 20, 30, 40, 50, 60, 70, 80, 90]),
      owner: owner.id,
      ownerName: `${owner.firstName} ${owner.lastName}`,
      expectedCloseDate: randomDate('2024-06-01', '2025-06-01'),
      competitor: faker.datatype.boolean(0.5) ? faker.company.name() : null,
      products: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => ({
        productId: generateId(),
        name: faker.commerce.productName(),
        quantity: faker.number.int({ min: 1, max: 100 }),
        price: parseFloat(faker.finance.amount({ min: 100, max: 10000, dec: 2 }))
      })),
      stageHistory: OPPORTUNITY_STAGES.slice(0, OPPORTUNITY_STAGES.indexOf(pickRandom(OPPORTUNITY_STAGES)) + 1).map(s => ({
        stage: s,
        changedAt: randomDate('2024-01-01', '2024-12-31'),
        changedBy: pickRandom(users).id
      })),
      forecastCategory: pickRandom(['COMMITTED', 'BEST_CASE', 'PIPELINE', 'UPSIDE']),
      notes: faker.datatype.boolean(0.4) ? faker.lorem.paragraph() : null,
      createdBy: owner.id,
      modifiedBy: owner.id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return opportunities;
}

function generateCampaigns(count, users) {
  const campaigns = [];
  for (let i = 0; i < count; i++) {
    campaigns.push({
      id: generateId(),
      name: faker.company.catchPhrase(),
      description: faker.lorem.paragraph(),
      type: pickRandom(CAMPAIGN_TYPES),
      status: pickRandom(['PLANNING', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED']),
      startDate: randomDate('2024-01-01', '2024-12-31'),
      endDate: randomDate('2024-06-01', '2025-06-01'),
      budget: parseFloat(faker.finance.amount({ min: 1000, max: 100000, dec: 2 })),
      spent: parseFloat(faker.finance.amount({ min: 0, max: 100000, dec: 2 })),
      expectedRevenue: parseFloat(faker.finance.amount({ min: 5000, max: 500000, dec: 2 })),
      leadsGenerated: faker.number.int({ min: 0, max: 500 }),
      conversions: faker.number.int({ min: 0, max: 50 }),
      targetAudience: pickRandom(['Enterprise', 'SMB', 'Startup', 'All']),
      channels: pickRandomN(['Email', 'Social Media', 'Google Ads', 'LinkedIn', 'Facebook', 'Twitter', 'Direct Mail'], 1, 4),
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return campaigns;
}

function generateEmailTemplates(count, users) {
  const templates = [];
  for (let i = 0; i < count; i++) {
    templates.push({
      id: generateId(),
      name: pickRandom(['Welcome Email', 'Follow Up', 'Newsletter', 'Promotional', 'Invoice Reminder', 'Meeting Confirmation', 'Thank You', 'Re-engagement']),
      subject: faker.lorem.sentence(),
      body: faker.lorem.paragraphs(3),
      category: pickRandom(['Transactional', 'Marketing', 'Sales', 'Support']),
      variables: ['{{firstName}}', '{{lastName}}', '{{company}}', '{{email}}'],
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return templates;
}

function generateNotifications(count, users) {
  const notifications = [];
  for (let i = 0; i < count; i++) {
    const user = pickRandom(users);
    notifications.push({
      id: generateId(),
      userId: user.id,
      title: faker.hacker.phrase(),
      message: faker.lorem.sentence(),
      type: pickRandom(['INFO', 'WARNING', 'SUCCESS', 'ERROR', 'REMINDER']),
      category: pickRandom(['TASK', 'LEAD', 'TICKET', 'ORDER', 'INVOICE', 'SYSTEM']),
      referenceId: generateId(),
      referenceType: pickRandom(['task', 'lead', 'ticket', 'order', 'invoice']),
      read: faker.datatype.boolean(0.6),
      readAt: null,
      createdDate: randomDate('2024-01-01', '2024-12-31')
    });
  }
  return notifications;
}

function generateQuotes(count, customers, users) {
  const quotes = [];
  for (let i = 0; i < count; i++) {
    const customer = pickRandom(customers);
    const itemCount = Math.floor(Math.random() * 5) + 1;
    const items = Array.from({ length: itemCount }, () => ({
      id: generateId(),
      productId: generateId(),
      productName: faker.commerce.productName(),
      description: faker.lorem.sentence(),
      quantity: faker.number.int({ min: 1, max: 50 }),
      unitPrice: parseFloat(faker.finance.amount({ min: 10, max: 5000, dec: 2 })),
      discount: parseFloat(faker.finance.amount({ min: 0, max: 500, dec: 2 })),
      tax: parseFloat(faker.finance.amount({ min: 0, max: 500, dec: 2 })),
      total: parseFloat(faker.finance.amount({ min: 10, max: 10000, dec: 2 }))
    }));
    const subtotal = items.reduce((s, item) => s + item.total, 0);
    const discount = parseFloat((subtotal * 0.1).toFixed(2));
    const tax = parseFloat(((subtotal - discount) * 0.18).toFixed(2));
    quotes.push({
      id: generateId(),
      quoteNumber: `QTE-${String(i + 1).padStart(6, '0')}`,
      customerId: customer.id,
      customerName: customer.name,
      items,
      subtotal: parseFloat(subtotal.toFixed(2)),
      discount,
      tax,
      total: parseFloat((subtotal - discount + tax).toFixed(2)),
      status: pickRandom(['DRAFT', 'SENT', 'APPROVED', 'REJECTED', 'EXPIRED']),
      validUntil: randomDate('2024-06-01', '2025-06-01'),
      notes: faker.datatype.boolean(0.3) ? faker.lorem.sentence() : null,
      terms: 'Valid for 30 days',
      approvalStatus: pickRandom(['PENDING', 'APPROVED', 'REJECTED']),
      approvedBy: null,
      approvedAt: null,
      createdBy: pickRandom(users).id,
      modifiedBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return quotes;
}

function generateAuditLogs(count, users) {
  const logs = [];
  const actions = ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'ASSIGN', 'APPROVE', 'REJECT', 'CONVERT', 'MERGE'];
  const resources = ['User', 'Customer', 'Lead', 'Contact', 'Order', 'Invoice', 'Payment', 'Product', 'Task', 'Ticket', 'Opportunity', 'Campaign', 'Quote'];
  for (let i = 0; i < count; i++) {
    const user = pickRandom(users);
    logs.push({
      id: generateId(),
      timestamp: randomDate('2024-01-01', '2024-12-31'),
      action: pickRandom(actions),
      resourceType: pickRandom(resources),
      resourceId: generateId(),
      performedBy: user.id,
      performedByEmail: user.email,
      performedByName: `${user.firstName} ${user.lastName}`,
      ip: faker.internet.ip(),
      userAgent: faker.internet.userAgent(),
      method: pickRandom(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      path: `/${pickRandom(resources).toLowerCase()}/${generateId()}`,
      statusCode: pickRandom([200, 201, 204, 400, 401, 403, 404, 500]),
      details: {
        summary: faker.lorem.sentence(),
        changes: faker.datatype.boolean(0.5) ? { field: pickRandom(['status', 'name', 'email', 'owner']), from: faker.lorem.word(), to: faker.lorem.word() } : null
      }
    });
  }
  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

function generateLoginHistory(count, users) {
  const history = [];
  for (let i = 0; i < count; i++) {
    const user = pickRandom(users);
    history.push({
      id: generateId(),
      userId: user.id,
      email: user.email,
      ip: faker.internet.ip(),
      userAgent: faker.internet.userAgent(),
      browser: pickRandom(['Chrome', 'Firefox', 'Safari', 'Edge']),
      os: pickRandom(['Windows', 'MacOS', 'Linux', 'iOS', 'Android']),
      location: `${faker.location.city()}, ${faker.location.country()}`,
      status: pickRandom(['SUCCESS', 'FAILED', 'LOCKED']),
      loginTime: randomDate('2024-01-01', '2024-12-31'),
      logoutTime: faker.datatype.boolean(0.5) ? randomDate('2024-01-01', '2024-12-31') : null
    });
  }
  return history;
}

function generateShipments(count, orders, users) {
  const shipments = [];
  for (let i = 0; i < count; i++) {
    const order = pickRandom(orders);
    shipments.push({
      id: generateId(),
      shipmentNumber: `SHP-${String(i + 1).padStart(6, '0')}`,
      orderId: order.id,
      orderNumber: order.orderNumber,
      customerId: order.customerId,
      status: pickRandom(['PENDING', 'PICKED', 'PACKED', 'SHIPPED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED', 'RETURNED']),
      carrier: pickRandom(['FedEx', 'UPS', 'DHL', 'USPS', 'Blue Dart', 'Delhivery']),
      trackingNumber: faker.string.alphanumeric(15).toUpperCase(),
      estimatedDelivery: randomDate('2024-06-01', '2024-12-31'),
      actualDelivery: faker.datatype.boolean(0.5) ? randomDate('2024-06-01', '2024-12-31') : null,
      origin: `${faker.location.city()}, ${faker.location.country()}`,
      destination: `${faker.location.city()}, ${faker.location.country()}`,
      weight: parseFloat(faker.finance.amount({ min: 0.5, max: 100, dec: 2 })),
      items: order.items ? order.items.slice(0, Math.floor(Math.random() * order.items.length) + 1).map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: Math.min(item.quantity, Math.floor(Math.random() * item.quantity) + 1)
      })) : [],
      notes: faker.datatype.boolean(0.3) ? faker.lorem.sentence() : null,
      createdBy: pickRandom(users).id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return shipments;
}

function generateMeetings(count, users) {
  const meetings = [];
  for (let i = 0; i < count; i++) {
    const organizer = pickRandom(users);
    const attendeeCount = Math.floor(Math.random() * 5) + 1;
    const attendees = Array.from({ length: attendeeCount }, () => ({
      userId: pickRandom(users).id,
      name: `${faker.person.firstName()} ${faker.person.lastName()}`,
      email: faker.internet.email(),
      status: pickRandom(['PENDING', 'ACCEPTED', 'DECLINED', 'TENTATIVE']),
      rsvpAt: randomDate('2024-01-01', '2024-12-31')
    }));
    meetings.push({
      id: generateId(),
      title: faker.hacker.phrase(),
      description: faker.lorem.paragraph(),
      type: pickRandom(['INTERNAL', 'CLIENT', 'PROSPECT', 'REVIEW', 'STANDUP']),
      startTime: randomDate('2024-06-01', '2024-12-31'),
      endTime: randomDate('2024-06-01', '2024-12-31'),
      duration: pickRandom([15, 30, 45, 60, 90, 120]),
      status: pickRandom(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'RESCHEDULED']),
      organizer: organizer.id,
      organizerName: `${organizer.firstName} ${organizer.lastName}`,
      attendees,
      location: pickRandom(['Conference Room A', 'Conference Room B', 'Virtual', faker.location.streetAddress()]),
      meetingLink: 'https://meet.google.com/' + faker.string.alphanumeric(12),
      minutes: faker.datatype.boolean(0.4) ? faker.lorem.paragraphs(2) : null,
      attachments: [],
      notes: faker.datatype.boolean(0.3) ? faker.lorem.paragraph() : null,
      createdBy: organizer.id,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return meetings;
}

function generateCalendarEvents(count, users) {
  const events = [];
  for (let i = 0; i < count; i++) {
    const user = pickRandom(users);
    events.push({
      id: generateId(),
      userId: user.id,
      title: faker.hacker.phrase(),
      description: faker.lorem.sentence(),
      startDate: randomDate('2024-06-01', '2025-06-01'),
      endDate: randomDate('2024-06-01', '2025-06-01'),
      allDay: faker.datatype.boolean(0.2),
      type: pickRandom(['TASK', 'MEETING', 'REMINDER', 'DEADLINE', 'EVENT']),
      color: pickRandom(['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FF33F3', '#33FFF3']),
      referenceId: generateId(),
      referenceType: pickRandom(['task', 'meeting', 'lead', 'ticket']),
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return events;
}

function generateComments(count, users) {
  const comments = [];
  const parentTypes = ['task', 'ticket', 'lead', 'customer', 'order'];
  for (let i = 0; i < count; i++) {
    const user = pickRandom(users);
    const parentId = generateId();
    const parentType = pickRandom(parentTypes);
    comments.push({
      id: generateId(),
      parentId,
      parentType,
      content: faker.lorem.paragraphs(Math.floor(Math.random() * 2) + 1),
      authorId: user.id,
      authorName: `${user.firstName} ${user.lastName}`,
      authorEmail: user.email,
      mentions: faker.datatype.boolean(0.3) ? Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => pickRandom(users).id) : [],
      attachments: [],
      isEdited: faker.datatype.boolean(0.1),
      editedAt: null,
      createdDate: randomDate('2024-01-01', '2024-12-31'),
      modifiedDate: randomDate('2024-01-01', '2024-12-31'),
      version: 1
    });
  }
  return comments;
}

async function main() {
  console.log('🌱 Generating seed data...\n');

  console.log('👤 Generating users...');
  const users = generateUsers(500);
  console.log(`   ✓ ${users.length} users generated`);

  console.log('🏢 Generating customers...');
  const customers = generateCustomers(1000, users);
  console.log(`   ✓ ${customers.length} customers generated`);

  console.log('📇 Generating contacts...');
  const contacts = generateContacts(3000, customers, users);
  console.log(`   ✓ ${contacts.length} contacts generated`);

  console.log('📍 Generating addresses...');
  const addresses = generateAddresses(customers);
  console.log(`   ✓ ${addresses.length} addresses generated`);

  console.log('🎯 Generating leads...');
  const leads = generateLeads(2000, users);
  console.log(`   ✓ ${leads.length} leads generated`);

  console.log('📦 Generating products...');
  const products = generateProducts(500);
  console.log(`   ✓ ${products.length} products generated`);

  console.log('📋 Generating orders...');
  const orders = generateOrders(2000, customers, products, users);
  console.log(`   ✓ ${orders.length} orders generated`);

  console.log('🧾 Generating invoices...');
  const invoices = generateInvoices(2000, customers, orders, users);
  console.log(`   ✓ ${invoices.length} invoices generated`);

  console.log('💳 Generating payments...');
  const payments = generatePayments(3000, customers, invoices, users);
  console.log(`   ✓ ${payments.length} payments generated`);

  console.log('✅ Generating tasks...');
  const tasks = generateTasks(5000, users);
  console.log(`   ✓ ${tasks.length} tasks generated`);

  console.log('🎫 Generating tickets...');
  const tickets = generateTickets(1000, customers, users);
  console.log(`   ✓ ${tickets.length} tickets generated`);

  console.log('📊 Generating opportunities...');
  const opportunities = generateOpportunities(1000, customers, users);
  console.log(`   ✓ ${opportunities.length} opportunities generated`);

  console.log('📢 Generating campaigns...');
  const campaigns = generateCampaigns(100, users);
  console.log(`   ✓ ${campaigns.length} campaigns generated`);

  console.log('📧 Generating email templates...');
  const emailTemplates = generateEmailTemplates(50, users);
  console.log(`   ✓ ${emailTemplates.length} email templates generated`);

  console.log('🔔 Generating notifications...');
  const notifications = generateNotifications(2000, users);
  console.log(`   ✓ ${notifications.length} notifications generated`);

  console.log('📄 Generating quotes...');
  const quotes = generateQuotes(1000, customers, users);
  console.log(`   ✓ ${quotes.length} quotes generated`);

  console.log('📝 Generating activities...');
  const activities = generateActivities(3000, customers, users);
  console.log(`   ✓ ${activities.length} activities generated`);

  console.log('📓 Generating notes...');
  const notes = generateNotes(2000, customers, users);
  console.log(`   ✓ ${notes.length} notes generated`);

  console.log('📦 Generating shipments...');
  const shipments = generateShipments(1500, orders, users);
  console.log(`   ✓ ${shipments.length} shipments generated`);

  console.log('🤝 Generating meetings...');
  const meetings = generateMeetings(500, users);
  console.log(`   ✓ ${meetings.length} meetings generated`);

  console.log('📅 Generating calendar events...');
  const calendarEvents = generateCalendarEvents(1000, users);
  console.log(`   ✓ ${calendarEvents.length} calendar events generated`);

  console.log('💬 Generating comments...');
  const comments = generateComments(3000, users);
  console.log(`   ✓ ${comments.length} comments generated`);

  console.log('📋 Generating audit logs...');
  const auditLogs = generateAuditLogs(50000, users);
  console.log(`   ✓ ${auditLogs.length} audit logs generated`);

  console.log('🔐 Generating login history...');
  const loginHistory = generateLoginHistory(5000, users);
  console.log(`   ✓ ${loginHistory.length} login history entries generated`);

  console.log('📂 Generating roles...');
  const roles = [
    { id: generateId(), name: 'ADMIN', description: 'Full system access', permissions: ['ALL'], createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'MANAGER', description: 'Manager level access', permissions: ['READ', 'WRITE', 'DELETE', 'MANAGE_USERS'], createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'SALES_REP', description: 'Sales representative access', permissions: ['READ', 'WRITE', 'CONVERT_LEADS'], createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'SUPPORT', description: 'Support team access', permissions: ['READ', 'WRITE', 'MANAGE_TICKETS'], createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'VIEWER', description: 'Read-only access', permissions: ['READ'], createdDate: '2024-01-01T00:00:00.000Z', version: 1 }
  ];
  console.log('   ✓ 5 roles generated');

  console.log('🔑 Generating permissions...');
  const permissions = [
    { id: generateId(), name: 'READ', description: 'Read resources', resource: '*', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'WRITE', description: 'Create and update resources', resource: '*', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'DELETE', description: 'Delete resources', resource: '*', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'MANAGE_USERS', description: 'Manage user accounts', resource: 'users', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'CONVERT_LEADS', description: 'Convert leads to customers', resource: 'leads', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'MANAGE_TICKETS', description: 'Manage support tickets', resource: 'tickets', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'MANAGE_ROLES', description: 'Manage roles and permissions', resource: 'roles', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'VIEW_REPORTS', description: 'View reports and dashboards', resource: 'reports', createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'MANAGE_BILLING', description: 'Manage billing and invoices', resource: 'billing', createdDate: '2024-01-01T00:00:00.000Z', version: 1 }
  ];
  console.log('   ✓ 9 permissions generated');

  console.log('🏢 Generating departments...');
  const departments = [
    { id: generateId(), name: 'Sales', code: 'SALES', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Marketing', code: 'MKTG', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Support', code: 'SUPP', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Engineering', code: 'ENGG', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Human Resources', code: 'HR', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Finance', code: 'FIN', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Operations', code: 'OPS', headCount: 0, createdDate: '2024-01-01T00:00:00.000Z', version: 1 }
  ];
  console.log('   ✓ 7 departments generated');

  console.log('👥 Generating teams...');
  const teams = [
    { id: generateId(), name: 'Enterprise Sales', department: 'Sales', leadId: users[0].id, members: users.slice(0, 10).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'SMB Sales', department: 'Sales', leadId: users[10].id, members: users.slice(10, 25).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Customer Success', department: 'Support', leadId: users[25].id, members: users.slice(25, 40).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Product Engineering', department: 'Engineering', leadId: users[40].id, members: users.slice(40, 60).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Digital Marketing', department: 'Marketing', leadId: users[60].id, members: users.slice(60, 75).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 },
    { id: generateId(), name: 'Finance & Accounting', department: 'Finance', leadId: users[75].id, members: users.slice(75, 85).map(u => u.id), createdDate: '2024-01-01T00:00:00.000Z', version: 1 }
  ];
  console.log('   ✓ 6 teams generated');

  const db = {
    users,
    customers,
    contacts,
    addresses,
    leads,
    products,
    orders,
    invoices,
    payments,
    tasks,
    tickets,
    opportunities,
    campaigns,
    emailTemplates,
    notifications,
    quotes,
    activities,
    notes,
    shipments,
    meetings,
    calendarEvents,
    comments,
    auditLogs,
    loginHistory,
    roles,
    permissions,
    departments,
    teams
  };

  const dbPath = path.join(__dirname, '..', 'db.json');
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  
  const totalRecords = Object.values(db).reduce((sum, arr) => sum + arr.length, 0);
  console.log(`\n✅ Seed data generated successfully!`);
  console.log(`📁 Database saved to: ${dbPath}`);
  console.log(`📊 Total records: ${totalRecords.toLocaleString()}`);
  console.log(`\nResources:`);
  Object.entries(db).forEach(([key, arr]) => {
    console.log(`   ${key}: ${arr.length.toLocaleString()}`);
  });
}

main().catch(console.error);
