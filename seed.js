const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Seeding database...\n');

  // Create demo organization
  const org = await prisma.organization.create({
    data: {
      name: 'Acme Corporation',
      industry: 'Technology'
    }
  });
  console.log('✅ Created organization:', org.name);

  // Create admin user
  const passwordHash = await bcrypt.hash('Vishnu@0516', 12);
  const user = await prisma.user.create({
    data: {
      orgId: org.id,
      email: 'bodavishnuvardhan500@gmail.com',
      passwordHash,
      firstName: 'vishnu',
      lastName: 'vardhan',
      role: 'admin'
    }
  });
  console.log('✅ Created admin user:', user.email);

  // Create target group with sample employees
  const group = await prisma.targetGroup.create({
    data: {
      orgId: org.id,
      name: 'Engineering Department',
      description: 'All engineering team members'
    }
  });

  const targets = await prisma.target.createMany({
    data: [
      { groupId: group.id, firstName: 'Sarah', lastName: 'Chen', email: 'sarah.chen@acme.com', department: 'Engineering', position: 'Senior Developer' },
      { groupId: group.id, firstName: 'Mike', lastName: 'Rodriguez', email: 'mike.rodriguez@acme.com', department: 'Engineering', position: 'DevOps Engineer' },
      { groupId: group.id, firstName: 'Emily', lastName: 'Taylor', email: 'emily.taylor@acme.com', department: 'Engineering', position: 'QA Lead' },
      { groupId: group.id, firstName: 'James', lastName: 'Wilson', email: 'james.wilson@acme.com', department: 'Engineering', position: 'Frontend Developer' },
      { groupId: group.id, firstName: 'Lisa', lastName: 'Park', email: 'lisa.park@acme.com', department: 'Engineering', position: 'Backend Developer' },
    ]
  });
  console.log(`✅ Created target group "${group.name}" with ${targets.count} targets`);

  // Create second target group
  const group2 = await prisma.targetGroup.create({
    data: {
      orgId: org.id,
      name: 'Marketing Team',
      description: 'Marketing team members'
    }
  });

  await prisma.target.createMany({
    data: [
      { groupId: group2.id, firstName: 'Jennifer', lastName: 'Adams', email: 'jennifer.adams@acme.com', department: 'Marketing', position: 'Marketing Manager' },
      { groupId: group2.id, firstName: 'David', lastName: 'Kim', email: 'david.kim@acme.com', department: 'Marketing', position: 'Content Writer' },
      { groupId: group2.id, firstName: 'Rachel', lastName: 'Brown', email: 'rachel.brown@acme.com', department: 'Marketing', position: 'Social Media Lead' },
    ]
  });
  console.log(`✅ Created target group "${group2.name}"`);

  // Create default templates
  const templates = await prisma.template.createMany({
    data: [
      {
        orgId: org.id,
        name: 'Urgent: Password Expiry Notice',
        subject: 'Action Required: Your password expires in 24 hours',
        category: 'credential',
        difficulty: 'easy',
        isDefault: true,
        htmlBody: `<!DOCTYPE html><html><head><style>body{font-family:Arial,sans-serif;background:#f4f4f4;padding:20px}.container{max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden}.header{background:#0078d4;color:#fff;padding:20px 30px;font-size:18px}.body{padding:30px}.btn{display:inline-block;background:#0078d4;color:#fff;padding:12px 30px;text-decoration:none;border-radius:4px;margin:20px 0}.footer{padding:20px 30px;font-size:12px;color:#666;border-top:1px solid #eee}</style></head><body><div class="container"><div class="header">🔒 IT Security - Password Expiry Notice</div><div class="body"><p>Hi {{first_name}},</p><p>Our records indicate your corporate password will <strong>expire in 24 hours</strong>.</p><p>Update your password immediately to avoid losing access.</p><a href="{{phishing_link}}" class="btn">Update Password Now</a><p style="font-size:13px;color:#666;">If you do not update your password, your account will be temporarily locked.</p></div><div class="footer">IT Security - {{organization_name}}<br>© {{current_year}}</div></div></body></html>`
      },
      {
        orgId: org.id,
        name: 'Microsoft 365: Unusual Sign-in',
        subject: 'Microsoft alert: Unusual sign-in activity on your account',
        category: 'credential',
        difficulty: 'hard',
        isDefault: true,
        htmlBody: `<!DOCTYPE html><html><head><style>body{font-family:'Segoe UI',sans-serif;background:#f2f2f2;padding:20px}.container{max-width:600px;margin:0 auto;background:#fff;border-radius:4px}.header{padding:25px 30px;border-bottom:3px solid #0078d4}.body{padding:30px}.alert-box{background:#fff4e5;border-left:4px solid #ff8c00;padding:15px;margin:20px 0}.btn{display:inline-block;background:#0078d4;color:#fff;padding:10px 24px;text-decoration:none;border-radius:2px;margin:15px 0}.footer{padding:20px 30px;font-size:11px;color:#999;border-top:1px solid #eee}</style></head><body><div class="container"><div class="header"><strong style="font-size:20px;color:#333">Microsoft</strong></div><div class="body"><h2 style="font-size:20px;color:#333">Unusual sign-in activity</h2><p>Hi {{first_name}},</p><p>We detected something unusual about a recent sign-in to your account.</p><div class="alert-box"><strong>⚠️ Sign-in attempt from Russia</strong></div><p>IP Address: 185.220.101.xx<br>Browser: Chrome 119.0</p><a href="{{phishing_link}}" class="btn">Review Recent Activity</a></div><div class="footer">Microsoft Corporation, Redmond, WA 98052</div></div></body></html>`
      },
      {
        orgId: org.id,
        name: 'HR: New Benefits Policy',
        subject: 'Important: New Employee Benefits Package - Review Required',
        category: 'hr',
        difficulty: 'medium',
        isDefault: true,
        htmlBody: `<!DOCTYPE html><html><head><style>body{font-family:Calibri,sans-serif;background:#f9f9f9;padding:20px}.container{max-width:600px;margin:0 auto;background:#fff;border-radius:8px;border:1px solid #e0e0e0}.header{background:#2e7d32;color:#fff;padding:20px 30px}.body{padding:30px}.btn{display:inline-block;background:#2e7d32;color:#fff;padding:12px 30px;text-decoration:none;border-radius:4px;margin:20px 0}.footer{padding:20px 30px;font-size:12px;color:#666;border-top:1px solid #eee}</style></head><body><div class="container"><div class="header">📋 Human Resources</div><div class="body"><p>Dear {{first_name}} {{last_name}},</p><p>Our <strong>Employee Benefits Package</strong> has been updated. Key changes include enhanced health coverage, new mental health programs, and additional PTO days.</p><a href="{{phishing_link}}" class="btn">Review Benefits Package</a><p style="font-size:13px;color:#888;">Complete your selection within 5 business days.</p></div><div class="footer">HR - {{organization_name}}</div></div></body></html>`
      },
      {
        orgId: org.id,
        name: 'FedEx: Delivery Failed',
        subject: 'FedEx: Your package delivery failed - Action needed',
        category: 'delivery',
        difficulty: 'easy',
        isDefault: true,
        htmlBody: `<!DOCTYPE html><html><head><style>body{font-family:Arial,sans-serif;background:#f4f4f4;padding:20px}.container{max-width:600px;margin:0 auto;background:#fff;border-radius:8px}.header{background:#4d148c;color:#fff;padding:20px 30px;font-size:20px;font-weight:bold}.body{padding:30px}.tracking{background:#f0f0f0;padding:15px;border-radius:4px;margin:15px 0;font-family:monospace}.btn{display:inline-block;background:#ff6200;color:#fff;padding:12px 30px;text-decoration:none;border-radius:4px;margin:20px 0;font-weight:bold}.footer{padding:20px 30px;font-size:11px;color:#999;border-top:1px solid #eee}</style></head><body><div class="container"><div class="header">FedEx</div><div class="body"><p>Hello {{first_name}},</p><p>We attempted to deliver your package but no one was available to sign.</p><div class="tracking">Tracking #: 7829-4521-8834<br>Status: <strong style="color:red">Delivery Failed</strong><br>Date: {{current_date}}</div><a href="{{phishing_link}}" class="btn">Reschedule Delivery</a><p style="font-size:12px;color:#999;">Package will be returned in 48 hours if not claimed.</p></div><div class="footer">© {{current_year}} FedEx</div></div></body></html>`
      },
      {
        orgId: org.id,
        name: 'Google Drive: Shared Document',
        subject: '{{first_name}}, someone shared a document with you',
        category: 'document',
        difficulty: 'medium',
        isDefault: true,
        htmlBody: `<!DOCTYPE html><html><head><style>body{font-family:'Segoe UI',sans-serif;background:#f5f5f5;padding:20px}.container{max-width:600px;margin:0 auto;background:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,0.1)}.header{padding:20px 30px;border-bottom:1px solid #eee}.body{padding:30px;text-align:center}.btn{display:inline-block;background:#1a73e8;color:#fff;padding:12px 32px;text-decoration:none;border-radius:4px;margin:20px 0}.footer{padding:20px 30px;font-size:11px;color:#999;text-align:center;border-top:1px solid #eee}</style></head><body><div class="container"><div class="header"><strong style="font-size:22px;color:#4285f4">Google Drive</strong></div><div class="body"><div style="font-size:48px;margin:20px 0">📄</div><div style="font-size:18px;font-weight:600;color:#185abc">Q4_Financial_Report.xlsx</div><p>Shared by <strong>cfo@{{organization_name}}</strong></p><p style="color:#888;">"Hi {{first_name}}, please review before tomorrow's meeting."</p><a href="{{phishing_link}}" class="btn">Open Document</a></div><div class="footer">Google LLC, Mountain View, CA 94043</div></div></body></html>`
      }
    ]
  });
  console.log(`✅ Created ${templates.count} email templates`);

  console.log('\n🎉 Seeding complete!');
  console.log('\n📧 Login credentials:');
  console.log('   Email: admin@acme.com');
  console.log('   Password: admin123\n');
}

seed()
  .catch(e => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
