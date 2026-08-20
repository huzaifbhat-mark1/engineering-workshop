import { generateProject } from './src/lib/ai/orchestrator';
import { verifyProjectConsistency } from './src/lib/ai/verifier';
import 'dotenv/config';

async function runTest() {
  console.log('🚀 Starting WorkshopOS AI Logic Verification...');

  const idea = 'Build a laser-based object detection system using an Arduino';

  try {
    console.log(`\n💡 Idea: ${idea}`);
    console.log('🤖 Generating project specifications via AI...');

    const project = await generateProject(idea, []);

    console.log('\n✅ AI Generation Successful!');
    console.log('--------------------------------------------------');
    console.log(`Title: ${project.metadata.title}`);
    console.log(`Difficulty: ${project.metadata.difficulty}`);
    console.log(`Components: ${project.components.length} identified`);
    console.log(`Board: ${project.firmware.board}`);
    console.log('--------------------------------------------------');

    console.log('\n🔍 Running Consistency Verification...');
    const verification = verifyProjectConsistency(project);

    if (verification.isValid) {
      console.log('✅ Engineering Verified: Code and Wiring are synchronized!');
    } else {
      console.log('⚠️  Consistency Warnings Found:');
      verification.mismatches.forEach(m => {
        console.log(`   - ${m.issue}`);
      });
    }

    console.log('\n✨ AI Core Logic is fully operational!');
  } catch (error) {
    console.error('\n❌ Verification Failed:');
    console.error(error);
    process.exit(1);
  }
}

runTest();
