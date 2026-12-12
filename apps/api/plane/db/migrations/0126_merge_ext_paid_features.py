# StackBlaze fork: joins the fork's 0123_ext_paid_features (first shipped on
# v1.4.3, where it followed 0122) with upstream's 0123-0125 from v1.5.x.
# Keeping the fork migration's name and dependency lets instances that already
# applied it on v1.4.3 upgrade in place; fresh instances apply both branches.

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ("db", "0123_ext_paid_features"),
        ("db", "0125_reset_project_deploy_board_identity"),
    ]

    operations = []
