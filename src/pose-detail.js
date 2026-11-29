/* global window */
// 姿势细节增强表：上游标注只写了手/上半身，遗漏了腿部等下肢信息。
// 这里为看图核对过的条目补上完整的肢体描述（中英双语）。
// 结构：id -> { zh, en }，仅补充「缺失的肢体细节」，不改原标注语义。
// 用户在工作台里对该姿势的自定义补充优先级更高，会覆盖这里的文案。
window.POSE_DETAIL_FIX = {
  full_single_P003: {
    zh: '坐姿，双手在身后撑地，挺胸，双腿并拢向前伸直，脚背自然放松',
    en: 'sitting on the ground, hands propped on the floor behind, chest pushed out, legs together and extended straight forward, feet relaxed',
  },
  full_single_P007: {
    zh: '半躺坐姿，双肘在身后撑地，上身后仰，双腿并拢向前伸直',
    en: 'reclining on both elbows behind, upper body leaning back, legs together and extended straight forward',
  },
  full_single_P009: {
    zh: '坐姿，身体向右倾斜，左手肘撑地，右手扶腰，双腿并拢向前伸直微屈',
    en: 'sitting, torso leaning to the right, left elbow propped on the floor, right hand on the hip, legs together extended forward with a slight knee bend',
  },
  full_single_P011: {
    zh: '坐姿，双手抱于脑后，挺胸后仰，双腿屈膝向前伸出、膝盖并拢、双脚落地',
    en: 'sitting, both hands behind the head, chest arched and leaning back, knees bent together with feet planted forward on the ground',
  },
  full_single_P044: {
    zh: '鸭子坐（W 坐），双手在身后撑地，膝盖并拢向前、小腿向两侧摊开贴地',
    en: 'W-sitting on the floor, hands propped behind, knees together in front, shins splayed out to both sides flat on the ground',
  },
  full_single_P042: {
    zh: '鸭子坐（W 坐），双手在身前撑地，膝盖并拢向前、小腿向两侧摊开贴地',
    en: 'W-sitting on the floor, hands on the floor in front, knees together forward, shins splayed out to both sides flat on the ground',
  },
  full_single_P043: {
    zh: '鸭子坐（W 坐），双手抱于脑后，膝盖并拢向前、小腿向两侧摊开贴地',
    en: 'W-sitting on the floor, both hands behind the head, knees together forward, shins splayed out to both sides flat on the ground',
  },
  full_single_P048: {
    zh: '鸭子坐（W 坐），双手置于颈间，膝盖并拢向前、小腿向两侧摊开贴地',
    en: 'W-sitting on the floor, hands at the neck, knees together forward, shins splayed out to both sides flat on the ground',
  },
  full_single_P046: {
    zh: '侧坐于地面，双腿向一侧收拢叠放，一只手贴脸颊',
    en: 'sitting sideways on the floor with both legs folded to one side, one hand resting on the cheek',
  },
  full_single_P047: {
    zh: '侧坐于地面，双腿向一侧收拢叠放，一只手臂向上伸展',
    en: 'sitting sideways on the floor with both legs folded to one side, one arm stretched overhead',
  },
  full_sexy_P018: {
    zh: '坐姿，双腿 M 字形张开、膝盖向上，双手在身后撑地，上身直立',
    en: 'sitting with legs spread wide in an M shape, knees pointing up, hands propped on the floor behind, upper body upright',
  },
  full_sexy_P020: {
    zh: '坐姿，双腿大 V 字形张开伸直，双手在身后撑地，上身直立',
    en: 'sitting with legs spread wide in a V shape and extended straight, hands propped on the floor behind, upper body upright',
  },
  full_sexy_P028: {
    zh: '坐姿，一膝立起、另一腿向侧前方伸直，双手在身后撑地',
    en: 'sitting with one knee raised and the other leg extended to the side front, hands propped on the floor behind',
  },
  full_single_P074: {
    zh: '跪立姿势，双膝着地，双手在身后撑地，上身后仰挺胸、头部仰起',
    en: 'kneeling on both knees, hands propped on the floor behind, upper body arched back with chest out and head tilted up',
  },
  // 躺卧类：上游多写上半身，补下肢
  full_single_P049: {
    zh: '仰卧于地面，双腿自然伸直放松，双臂举过头顶',
    en: 'lying on the back on the floor, legs extended straight and relaxed, both arms raised overhead',
  },
  full_single_P050: {
    zh: '侧卧于地面，双腿并拢微屈叠放，一只手托腮',
    en: 'lying on the side on the floor, legs together with a slight bend stacked, one hand propping the cheek',
  },
  full_single_P054: {
    zh: '侧卧于地面，双腿并拢自然伸直，身体呈现腰臀曲线',
    en: 'lying on the side on the floor, legs together and naturally extended, body showing a waist-and-hip curve',
  },
  full_single_P057: {
    zh: '侧卧于地面，双腿并拢微屈叠放，一只手臂举过头顶',
    en: 'lying on the side on the floor, legs together with a slight bend stacked, one arm raised overhead',
  },
  full_single_P058: {
    zh: '俯卧于地面，双腿自然伸直放松，头枕在双臂上',
    en: 'lying prone on the floor, legs extended straight and relaxed, head resting on both arms',
  },
  full_single_P059: {
    zh: '仰卧于地面，双腿屈膝、双脚踩地，挺胸抬腰、头部后仰',
    en: 'lying on the back on the floor, knees bent with feet planted, chest and hips lifted, head tilted back',
  },
};
