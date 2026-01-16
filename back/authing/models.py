from django.db import models
from django.conf import settings


class Rating(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL,
                             on_delete=models.CASCADE)
    name1 = models.CharField(
        max_length=150, null=False, blank=False)
    name2 = models.CharField(
        max_length=150, null=False, blank=False)
    name3 = models.CharField(
        max_length=150, null=False, blank=False)
    name4 = models.CharField(
        max_length=150, null=False, blank=False)
    name5 = models.CharField(
        max_length=150, null=False, blank=False)
    mother1 = models.CharField(
        max_length=150, null=False, blank=False)
    mother2 = models.CharField(
        max_length=150, null=False, blank=False)
    mother3 = models.CharField(
        max_length=150, null=False, blank=False)
    idno = models.CharField(max_length=150, null=False,
                            blank=False)
    idindex = models.CharField(
        max_length=150, null=False, blank=False)
    idpage = models.CharField(
        max_length=150, null=False, blank=False)
    idday = models.CharField(
        max_length=150, null=False, blank=False)
    idmonth = models.CharField(
        max_length=150, null=False, blank=False)
    idyear = models.CharField(
        max_length=150, null=False, blank=False)
    section = models.CharField(
        max_length=150, null=False, blank=False)
    degree = models.CharField(
        max_length=150, null=False, blank=False)
    degreeno = models.CharField(
        max_length=150, null=False, blank=False)
    degreemonth = models.CharField(
        max_length=150, null=False, blank=False)
    degreeday = models.CharField(
        max_length=150, null=False, blank=False)
    degreecontry = models.CharField(
        max_length=150, null=False, blank=False)
    university = models.CharField(
        max_length=150, null=False, blank=False)
    collage = models.CharField(
        max_length=150, null=False, blank=False)
    universitysection = models.CharField(
        max_length=150, null=False, blank=False)
    generalspecialization = models.CharField(
        max_length=150, null=False, blank=False)
    specialization = models.CharField(
        max_length=150, null=False, blank=False)
    academictitle = models.CharField(
        max_length=150, null=False, blank=False)
    titleprovider = models.CharField(
        max_length=150, null=False, blank=False)
    titleyear = models.CharField(
        max_length=150, null=False, blank=False)
    titlemonth = models.CharField(
        max_length=150, null=False, blank=False)
    titleday = models.CharField(
        max_length=150, null=False, blank=False)
    phonenumber = models.CharField(
        max_length=150, null=False, blank=False)
    email = models.CharField(
        max_length=150, null=False, blank=False)
    t11 = models.FileField(null=True, blank=True)
    t13 = models.FileField(null=True, blank=True)
    t14 = models.FileField(null=True, blank=True)
    t15 = models.FileField(null=True, blank=True)
    t21 = models.FileField(null=True, blank=True)
    t22 = models.FileField(null=True, blank=True)
    t23 = models.FileField(null=True, blank=True)
    t24 = models.FileField(null=True, blank=True)
    t25 = models.FileField(null=True, blank=True)
    t26 = models.FileField(null=True, blank=True)
    t31 = models.FileField(null=True, blank=True)
    t34 = models.FileField(null=True, blank=True)
    t35 = models.FileField(null=True, blank=True)
    t41 = models.FileField(null=True, blank=True)
    t42 = models.FileField(null=True, blank=True)
    t43 = models.FileField(null=True, blank=True)
    t44 = models.FileField(null=True, blank=True)
    t45 = models.FileField(null=True, blank=True)
    t46 = models.FileField(null=True, blank=True)
    t47 = models.FileField(null=True, blank=True)
    t48 = models.FileField(null=True, blank=True)
    t49 = models.FileField(null=True, blank=True)
    t51 = models.FileField(null=True, blank=True)
    t52 = models.FileField(null=True, blank=True)
    t53 = models.FileField(null=True, blank=True)
    t54 = models.FileField(null=True, blank=True)
    t55 = models.FileField(null=True, blank=True)
    t56 = models.FileField(null=True, blank=True)

    def __str__(self):
        return self.name1 + " " + self.name2 + " " + self.name3

    class Meta:
        db_table = 'teachers_ratings'
