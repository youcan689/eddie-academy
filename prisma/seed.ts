import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('開始播種資料...')

  // 清空現有資料
  await prisma.enrollment.deleteMany()
  await prisma.trialBooking.deleteMany()
  await prisma.student.deleteMany()
  await prisma.parent.deleteMany()
  await prisma.testimonial.deleteMany()
  await prisma.contactMessage.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()
  await prisma.setting.deleteMany()

  // 建立管理員帳號
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.create({
    data: {
      email: 'admin@eddie-academy.com',
      password: adminPassword,
      name: 'Eddie',
      phone: '0912-345-678',
      role: 'ADMIN'
    }
  })
  console.log('管理員帳號已建立:', admin.email)

  // 建立教師帳號
  const teacherPassword = await bcrypt.hash('teacher123', 10)
  const teacher1 = await prisma.user.create({
    data: {
      email: 'teacher@eddie-academy.com',
      password: teacherPassword,
      name: 'Eddie 老師',
      phone: '0912-345-679',
      role: 'TEACHER'
    }
  })
  console.log('教師帳號已建立:', teacher1.email)

  // 建立課程
  const scratchCourse = await prisma.course.create({
    data: {
      name: 'Scratch 程式設計',
      slug: 'scratch',
      description: '透過視覺化積木程式，培養邏輯思維與創造力。從遊戲製作開始，讓孩子愛上程式設計！',
      features: JSON.stringify([
        '遊戲化學習體驗',
        '培養運算思維',
        '創作專屬作品集',
        '銜接Python進階'
      ]),
      originalPrice: 6000,
      currentPrice: 4800,
      sessions: 8,
      badge: '熱門',
      isFeatured: false,
      icon: 'fa-cat',
      order: 1,
      teacherId: teacher1.id
    }
  })

  const brainCourse = await prisma.course.create({
    data: {
      name: '快速記憶大腦開發',
      slug: 'brain',
      description: '獨家記憶術與全腦開發技巧，讓孩子記憶力提升300%，學習事半功倍！',
      features: JSON.stringify([
        '圖像記憶法',
        '聯想記憶訓練',
        '專注力提升',
        '考試技巧傳授'
      ]),
      originalPrice: 8000,
      currentPrice: 6400,
      sessions: 10,
      badge: '限額',
      isFeatured: true,
      icon: 'fa-brain',
      order: 2,
      teacherId: teacher1.id
    }
  })

  const mathCourse = await prisma.course.create({
    data: {
      name: '數學思維訓練',
      slug: 'math',
      description: '跳脫傳統教學，用生活情境理解數學。培養解題策略，讓數學成為孩子的強項！',
      features: JSON.stringify([
        '概念圖解教學',
        '解題策略訓練',
        '生活數學應用',
        '個人化學習計畫'
      ]),
      originalPrice: 5000,
      currentPrice: 4000,
      sessions: 8,
      badge: '新課',
      isFeatured: false,
      icon: 'fa-square-root-alt',
      order: 3,
      teacherId: teacher1.id
    }
  })
  console.log('課程已建立: Scratch, 大腦開發, 數學')

  // 建立家長和學生
  const parents = [
    {
      name: '王先生',
      email: 'wang@example.com',
      phone: '0912-111-111',
      address: '台北市信義區信義路100號',
      students: [
        { name: '王小明', age: '10-11', grade: '小四', school: '信義國小' }
      ]
    },
    {
      name: '林媽媽',
      email: 'lin@example.com',
      phone: '0912-222-222',
      address: '台北市大安區和平東路200號',
      students: [
        { name: '林小美', age: '8-9', grade: '小三', school: '和平國小' }
      ]
    },
    {
      name: '陳爸爸',
      email: 'chen@example.com',
      phone: '0912-333-333',
      address: '台北市中山區中山北路300號',
      students: [
        { name: '陳小華', age: '10-11', grade: '小五', school: '中山國小' },
        { name: '陳小安', age: '8-9', grade: '小三', school: '中山國小' }
      ]
    },
    {
      name: '張媽媽',
      email: 'zhang@example.com',
      phone: '0912-444-444',
      address: '台北市松山區民生東路400號',
      students: [
        { name: '張小強', age: '12+', grade: '國一', school: '民生國中' }
      ]
    },
    {
      name: '李先生',
      email: 'li@example.com',
      phone: '0912-555-555',
      address: '台北市內湖區內湖路500號',
      students: [
        { name: '李小芳', age: '6-7', grade: '小一', school: '內湖國小' }
      ]
    },
    {
      name: '黃媽媽',
      email: 'huang@example.com',
      phone: '0912-666-666',
      address: '新北市板橋區文化路100號',
      students: [
        { name: '黃小龍', age: '10-11', grade: '小四', school: '文化國小' }
      ]
    },
    {
      name: '劉先生',
      email: 'liu@example.com',
      phone: '0912-777-777',
      address: '新北市新店區北新路200號',
      students: [
        { name: '劉小雯', age: '8-9', grade: '小二', school: '北新國小' }
      ]
    },
    {
      name: '蔡媽媽',
      email: 'tsai@example.com',
      phone: '0912-888-888',
      address: '台北市文山區木新路300號',
      students: [
        { name: '蔡小傑', age: '10-11', grade: '小五', school: '木新國小' }
      ]
    }
  ]

  const createdStudents: { id: string; name: string }[] = []

  for (const parentData of parents) {
    const parent = await prisma.parent.create({
      data: {
        name: parentData.name,
        email: parentData.email,
        phone: parentData.phone,
        address: parentData.address
      }
    })

    for (const studentData of parentData.students) {
      const student = await prisma.student.create({
        data: {
          name: studentData.name,
          age: studentData.age,
          grade: studentData.grade,
          school: studentData.school,
          parentId: parent.id
        }
      })
      createdStudents.push({ id: student.id, name: student.name })
    }
  }
  console.log(`家長和學生已建立: ${parents.length} 位家長, ${createdStudents.length} 位學生`)

  // 建立報名記錄
  const enrollmentData = [
    { studentName: '王小明', courses: [scratchCourse, brainCourse], status: 'ACTIVE' },
    { studentName: '林小美', courses: [scratchCourse], status: 'ACTIVE' },
    { studentName: '陳小華', courses: [brainCourse, mathCourse], status: 'ACTIVE' },
    { studentName: '陳小安', courses: [scratchCourse], status: 'ACTIVE' },
    { studentName: '張小強', courses: [mathCourse], status: 'ACTIVE' },
    { studentName: '李小芳', courses: [scratchCourse], status: 'PENDING' },
    { studentName: '黃小龍', courses: [brainCourse], status: 'COMPLETED' },
    { studentName: '劉小雯', courses: [scratchCourse], status: 'ACTIVE' },
    { studentName: '蔡小傑', courses: [scratchCourse, mathCourse], status: 'ACTIVE' }
  ]

  for (const enrollment of enrollmentData) {
    const student = createdStudents.find(s => s.name === enrollment.studentName)
    if (student) {
      for (const course of enrollment.courses) {
        await prisma.enrollment.create({
          data: {
            studentId: student.id,
            courseId: course.id,
            status: enrollment.status as any,
            paymentMethod: 'CREDIT_CARD',
            paymentStatus: 'PAID',
            paidAmount: course.currentPrice
          }
        })
      }
    }
  }
  console.log('報名記錄已建立')

  // 建立學員心得
  const testimonials = [
    {
      parentName: '王媽媽',
      parentRole: '小四學生家長',
      content: '兒子原本對數學很排斥，上了Eddie老師的課後，現在居然會主動要求做數學題目！老師真的很有一套！',
      rating: 5,
      isApproved: true,
      isDisplayed: true,
      order: 1
    },
    {
      parentName: '林爸爸',
      parentRole: '小三學生家長',
      content: '女兒學了Scratch之後，自己做了一個小遊戲送給我當生日禮物，真的超感動！謝謝Eddie老師啟發她的創造力！',
      rating: 5,
      isApproved: true,
      isDisplayed: true,
      order: 2
    },
    {
      parentName: '陳媽媽',
      parentRole: '小五學生家長',
      content: '記憶課程太神奇了！孩子現在背單字、背課文都快很多，考試成績也明顯進步了，物超所值！',
      rating: 5,
      isApproved: true,
      isDisplayed: true,
      order: 3
    },
    {
      parentName: '張先生',
      parentRole: '國一學生家長',
      content: '原本擔心國中數學會跟不上，上了思維訓練課程後，孩子對解題更有信心了，也學會了很多實用的解題技巧。',
      rating: 5,
      isApproved: true,
      isDisplayed: true,
      order: 4
    },
    {
      parentName: '李媽媽',
      parentRole: '小一學生家長',
      content: '小班教學真的很棒！老師能照顧到每個孩子，女兒每次上完課都很開心，迫不及待想去上下一堂課。',
      rating: 5,
      isApproved: true,
      isDisplayed: true,
      order: 5
    },
    {
      parentName: '黃爸爸',
      parentRole: '小四學生家長',
      content: '記憶力課程讓兒子背九九乘法表變得很輕鬆，連帶學校的成績也進步了，非常推薦！',
      rating: 5,
      isApproved: true,
      isDisplayed: false,
      order: 6
    }
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial
    })
  }
  console.log(`學員心得已建立: ${testimonials.length} 則`)

  // 建立試聽預約
  const trialBookings = [
    {
      parentName: '周媽媽',
      parentPhone: '0912-999-999',
      parentEmail: 'zhou@example.com',
      studentName: '周小明',
      studentAge: '8-9',
      message: '想了解Scratch課程的詳細內容',
      status: 'PENDING'
    },
    {
      parentName: '吳先生',
      parentPhone: '0912-888-000',
      parentEmail: 'wu@example.com',
      studentName: '吳小美',
      studentAge: '10-11',
      message: '孩子數學比較弱，想試聽數學課程',
      status: 'CONTACTED'
    },
    {
      parentName: '鄭媽媽',
      parentPhone: '0912-777-111',
      parentEmail: 'zheng@example.com',
      studentName: '鄭小華',
      studentAge: '6-7',
      status: 'SCHEDULED',
      scheduledDate: new Date('2024-12-25T14:00:00')
    }
  ]

  for (const booking of trialBookings) {
    await prisma.trialBooking.create({
      data: {
        parentName: booking.parentName,
        parentPhone: booking.parentPhone,
        parentEmail: booking.parentEmail,
        studentName: booking.studentName,
        studentAge: booking.studentAge,
        message: booking.message,
        status: booking.status as any,
        scheduledDate: booking.scheduledDate,
        courses: {
          connect: [{ id: scratchCourse.id }]
        }
      }
    })
  }
  console.log(`試聽預約已建立: ${trialBookings.length} 筆`)

  // 建立聯絡訊息
  const contactMessages = [
    {
      name: '趙先生',
      email: 'zhao@example.com',
      phone: '0912-666-111',
      subject: '課程詢問',
      message: '請問暑假有開設夏令營課程嗎？',
      status: 'UNREAD'
    },
    {
      name: '孫媽媽',
      email: 'sun@example.com',
      phone: '0912-555-222',
      subject: '報名諮詢',
      message: '想詢問組合課程的優惠詳情',
      status: 'READ'
    }
  ]

  for (const message of contactMessages) {
    await prisma.contactMessage.create({
      data: message as any
    })
  }
  console.log(`聯絡訊息已建立: ${contactMessages.length} 則`)

  // 建立網站設定
  const settings = [
    { key: 'site_name', value: 'Eddie Academy', description: '網站名稱' },
    { key: 'site_email', value: 'youcan689@gmail.com', description: '聯絡信箱' },
    { key: 'site_phone', value: '', description: '聯絡電話' },
    { key: 'site_address', value: '台北市信義區', description: '地址' },
    { key: 'facebook_url', value: 'https://www.facebook.com/profile.php?id=100064000715053', description: 'Facebook 連結' },
    { key: 'instagram_url', value: '', description: 'Instagram 連結' },
    { key: 'line_id', value: '', description: 'LINE ID' },
    { key: 'discount_second_course', value: '0.85', description: '第二門課折扣' },
    { key: 'first_month_discount', value: '0.8', description: '首月課程折扣' }
  ]

  for (const setting of settings) {
    await prisma.setting.create({
      data: setting
    })
  }
  console.log(`網站設定已建立: ${settings.length} 項`)

  console.log('資料播種完成！')
  console.log('\n=== 登入資訊 ===')
  console.log('管理員帳號: admin@eddie-academy.com')
  console.log('管理員密碼: admin123')
  console.log('教師帳號: teacher@eddie-academy.com')
  console.log('教師密碼: teacher123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
